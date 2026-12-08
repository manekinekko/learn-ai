// A tiny automatic-differentiation engine, the same idea PyTorch / JAX use to
// train real LLMs: every operation remembers how to pass gradients backwards.
// Tensors here are always 2-D matrices [rows × cols] to keep things readable.

export class Tensor {
  data: Float64Array
  grad: Float64Array
  rows: number
  cols: number
  parents: Tensor[]
  backwardFn: (() => void) | null = null

  constructor(rows: number, cols: number, data?: ArrayLike<number>, parents: Tensor[] = []) {
    this.rows = rows
    this.cols = cols
    this.data = data ? Float64Array.from(data) : new Float64Array(rows * cols)
    this.grad = new Float64Array(rows * cols)
    this.parents = parents
  }

  static from2d(m: number[][]): Tensor {
    return new Tensor(m.length, m[0].length, m.flat())
  }

  get(i: number, j: number) {
    return this.data[i * this.cols + j]
  }

  row(i: number): number[] {
    return Array.from(this.data.subarray(i * this.cols, (i + 1) * this.cols))
  }

  to2d(): number[][] {
    return Array.from({ length: this.rows }, (_, i) => this.row(i))
  }

  /**
   * Reverse-mode autodiff (backpropagation): topologically sort the compute
   * graph, seed d(loss)/d(loss) = 1, then walk backwards applying the chain rule.
   */
  backward() {
    const order: Tensor[] = []
    const seen = new Set<Tensor>()
    const visit = (t: Tensor) => {
      if (seen.has(t)) return
      seen.add(t)
      t.parents.forEach(visit)
      order.push(t)
    }
    visit(this)
    this.grad.fill(1)
    for (let i = order.length - 1; i >= 0; i--) order[i].backwardFn?.()
  }
}

// ---------- differentiable tensor operations ----------

/** Matrix multiply: [n × k] · [k × m] → [n × m]. Backward: dA = dOut·B^T, dB = A^T·dOut. */
export function matmul(a: Tensor, b: Tensor): Tensor {
  const { rows: n, cols: k } = a
  const m = b.cols
  const out = new Tensor(n, m, undefined, [a, b])
  for (let i = 0; i < n; i++)
    for (let p = 0; p < k; p++) {
      const av = a.data[i * k + p]
      if (av === 0) continue
      for (let j = 0; j < m; j++) out.data[i * m + j] += av * b.data[p * m + j]
    }
  out.backwardFn = () => {
    for (let i = 0; i < n; i++)
      for (let p = 0; p < k; p++) {
        let ga = 0
        const av = a.data[i * k + p]
        for (let j = 0; j < m; j++) {
          const go = out.grad[i * m + j]
          ga += go * b.data[p * m + j]
          b.grad[p * m + j] += av * go
        }
        a.grad[i * k + p] += ga
      }
  }
  return out
}

export function transpose(a: Tensor): Tensor {
  const out = new Tensor(a.cols, a.rows, undefined, [a])
  for (let i = 0; i < a.rows; i++) for (let j = 0; j < a.cols; j++) out.data[j * a.rows + i] = a.data[i * a.cols + j]
  out.backwardFn = () => {
    for (let i = 0; i < a.rows; i++)
      for (let j = 0; j < a.cols; j++) a.grad[i * a.cols + j] += out.grad[j * a.rows + i]
  }
  return out
}

export function add(a: Tensor, b: Tensor): Tensor {
  const out = new Tensor(a.rows, a.cols, undefined, [a, b])
  for (let i = 0; i < a.data.length; i++) out.data[i] = a.data[i] + b.data[i]
  out.backwardFn = () => {
    for (let i = 0; i < a.data.length; i++) {
      a.grad[i] += out.grad[i]
      b.grad[i] += out.grad[i]
    }
  }
  return out
}

export function mul(a: Tensor, b: Tensor): Tensor {
  const out = new Tensor(a.rows, a.cols, undefined, [a, b])
  for (let i = 0; i < a.data.length; i++) out.data[i] = a.data[i] * b.data[i]
  out.backwardFn = () => {
    for (let i = 0; i < a.data.length; i++) {
      a.grad[i] += out.grad[i] * b.data[i]
      b.grad[i] += out.grad[i] * a.data[i]
    }
  }
  return out
}

export function scale(a: Tensor, s: number): Tensor {
  const out = new Tensor(a.rows, a.cols, undefined, [a])
  for (let i = 0; i < a.data.length; i++) out.data[i] = a.data[i] * s
  out.backwardFn = () => {
    for (let i = 0; i < a.data.length; i++) a.grad[i] += out.grad[i] * s
  }
  return out
}

/** SiLU / "swish": x · sigmoid(x). Used inside SwiGLU (Llama, Gemma, Mistral…). */
export function silu(a: Tensor): Tensor {
  const out = new Tensor(a.rows, a.cols, undefined, [a])
  const sig = new Float64Array(a.data.length)
  for (let i = 0; i < a.data.length; i++) {
    sig[i] = 1 / (1 + Math.exp(-a.data[i]))
    out.data[i] = a.data[i] * sig[i]
  }
  out.backwardFn = () => {
    for (let i = 0; i < a.data.length; i++) {
      const x = a.data[i]
      a.grad[i] += out.grad[i] * (sig[i] * (1 + x * (1 - sig[i])))
    }
  }
  return out
}

/** RMSNorm: rescale each row to a steady size, then multiply by learned gains. */
export function rmsnorm(x: Tensor, gain: Tensor, eps = 1e-5): Tensor {
  const { rows, cols } = x
  const out = new Tensor(rows, cols, undefined, [x, gain])
  const inv = new Float64Array(rows)
  for (let i = 0; i < rows; i++) {
    let ss = 0
    for (let j = 0; j < cols; j++) ss += x.data[i * cols + j] ** 2
    inv[i] = 1 / Math.sqrt(ss / cols + eps)
    for (let j = 0; j < cols; j++) out.data[i * cols + j] = x.data[i * cols + j] * inv[i] * gain.data[j]
  }
  out.backwardFn = () => {
    for (let i = 0; i < rows; i++) {
      let dot = 0
      for (let j = 0; j < cols; j++) {
        const go = out.grad[i * cols + j]
        gain.grad[j] += go * x.data[i * cols + j] * inv[i]
        dot += go * gain.data[j] * x.data[i * cols + j]
      }
      for (let j = 0; j < cols; j++) {
        const go = out.grad[i * cols + j]
        x.grad[i * cols + j] +=
          inv[i] * go * gain.data[j] - (inv[i] ** 3 * x.data[i * cols + j] * dot) / cols
      }
    }
  }
  return out
}

/**
 * Rotary position embedding (RoPE), used by Llama, Gemma, Mistral, Qwen…
 * Each pair of numbers is rotated by an angle that grows with the position,
 * so "how far apart are two words" shows up in their dot product.
 */
export function ropeAngles(pos: number, dim: number): number[] {
  return Array.from({ length: dim / 2 }, (_, i) => pos / 10000 ** ((2 * i) / dim))
}

export function rope(x: Tensor, headDim: number, startPos = 0): Tensor {
  const { rows, cols } = x
  const out = new Tensor(rows, cols, undefined, [x])
  const cs: [number, number][][] = []
  for (let r = 0; r < rows; r++) {
    const ang = ropeAngles(startPos + r, headDim).map((a) => [Math.cos(a), Math.sin(a)] as [number, number])
    cs.push(ang)
    for (let c = 0; c < cols; c += 2) {
      const [cos, sin] = ang[(c % headDim) / 2]
      const a = x.data[r * cols + c]
      const b = x.data[r * cols + c + 1]
      out.data[r * cols + c] = a * cos - b * sin
      out.data[r * cols + c + 1] = a * sin + b * cos
    }
  }
  out.backwardFn = () => {
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c += 2) {
        const [cos, sin] = cs[r][(c % headDim) / 2]
        const ga = out.grad[r * cols + c]
        const gb = out.grad[r * cols + c + 1]
        x.grad[r * cols + c] += ga * cos + gb * sin
        x.grad[r * cols + c + 1] += -ga * sin + gb * cos
      }
  }
  return out
}

/** Softmax over each row, hiding "future" columns (causal mask). */
export function causalSoftmax(s: Tensor, offset = 0): Tensor {
  const { rows, cols } = s
  const out = new Tensor(rows, cols, undefined, [s])
  for (let i = 0; i < rows; i++) {
    const limit = i + offset // last column this row may see
    let max = -Infinity
    for (let j = 0; j <= limit && j < cols; j++) max = Math.max(max, s.data[i * cols + j])
    let sum = 0
    for (let j = 0; j <= limit && j < cols; j++) {
      const e = Math.exp(s.data[i * cols + j] - max)
      out.data[i * cols + j] = e
      sum += e
    }
    for (let j = 0; j <= limit && j < cols; j++) out.data[i * cols + j] /= sum
  }
  out.backwardFn = () => {
    for (let i = 0; i < rows; i++) {
      let dot = 0
      for (let j = 0; j < cols; j++) dot += out.grad[i * cols + j] * out.data[i * cols + j]
      for (let j = 0; j < cols; j++)
        s.grad[i * cols + j] += out.data[i * cols + j] * (out.grad[i * cols + j] - dot)
    }
  }
  return out
}

export function sliceCols(x: Tensor, start: number, len: number): Tensor {
  const out = new Tensor(x.rows, len, undefined, [x])
  for (let i = 0; i < x.rows; i++)
    for (let j = 0; j < len; j++) out.data[i * len + j] = x.data[i * x.cols + start + j]
  out.backwardFn = () => {
    for (let i = 0; i < x.rows; i++)
      for (let j = 0; j < len; j++) x.grad[i * x.cols + start + j] += out.grad[i * len + j]
  }
  return out
}

export function concatCols(parts: Tensor[]): Tensor {
  const rows = parts[0].rows
  const cols = parts.reduce((s, p) => s + p.cols, 0)
  const out = new Tensor(rows, cols, undefined, parts)
  let off = 0
  const offs = parts.map((p) => {
    const o = off
    off += p.cols
    return o
  })
  parts.forEach((p, k) => {
    for (let i = 0; i < rows; i++)
      for (let j = 0; j < p.cols; j++) out.data[i * cols + offs[k] + j] = p.data[i * p.cols + j]
  })
  out.backwardFn = () =>
    parts.forEach((p, k) => {
      for (let i = 0; i < rows; i++)
        for (let j = 0; j < p.cols; j++) p.grad[i * p.cols + j] += out.grad[i * cols + offs[k] + j]
    })
  return out
}

/** Look up one row of the embedding table per token ID. */
export function embedding(table: Tensor, ids: number[]): Tensor {
  const d = table.cols
  const out = new Tensor(ids.length, d, undefined, [table])
  ids.forEach((id, i) => {
    for (let j = 0; j < d; j++) out.data[i * d + j] = table.data[id * d + j]
  })
  out.backwardFn = () =>
    ids.forEach((id, i) => {
      for (let j = 0; j < d; j++) table.grad[id * d + j] += out.grad[i * d + j]
    })
  return out
}

/**
 * Log-probability the model gives to each target token (one per row).
 * Training minimises −mean(logprob): the "cross-entropy loss".
 * `weights` lets us ignore some positions (e.g. the user's turn in chat tuning).
 */
export function targetLogProbs(logits: Tensor, targets: number[]): Tensor {
  const { rows, cols } = logits
  const out = new Tensor(rows, 1, undefined, [logits])
  const probs = new Float64Array(rows * cols)
  for (let i = 0; i < rows; i++) {
    let max = -Infinity
    for (let j = 0; j < cols; j++) max = Math.max(max, logits.data[i * cols + j])
    let sum = 0
    for (let j = 0; j < cols; j++) sum += probs[i * cols + j] = Math.exp(logits.data[i * cols + j] - max)
    for (let j = 0; j < cols; j++) probs[i * cols + j] /= sum
    out.data[i] = Math.log(probs[i * cols + targets[i]] + 1e-12)
  }
  out.backwardFn = () => {
    for (let i = 0; i < rows; i++)
      for (let j = 0; j < cols; j++)
        logits.grad[i * cols + j] += out.grad[i] * ((j === targets[i] ? 1 : 0) - probs[i * cols + j])
  }
  return out
}

/** Weighted sum of a column vector → scalar. */
export function weightedSum(x: Tensor, w: number[]): Tensor {
  const out = new Tensor(1, 1, undefined, [x])
  for (let i = 0; i < x.data.length; i++) out.data[0] += x.data[i] * w[i]
  out.backwardFn = () => {
    for (let i = 0; i < x.data.length; i++) x.grad[i] += out.grad[0] * w[i]
  }
  return out
}

export function sumScalars(xs: Tensor[], s = 1): Tensor {
  const out = new Tensor(1, 1, undefined, xs)
  out.data[0] = xs.reduce((a, t) => a + t.data[0], 0) * s
  out.backwardFn = () => xs.forEach((t) => (t.grad[0] += out.grad[0] * s))
  return out
}

/** log(sigmoid(x)) for a scalar, used by preference tuning (DPO). */
export function logSigmoid(x: Tensor): Tensor {
  const out = new Tensor(1, 1, undefined, [x])
  const v = x.data[0]
  out.data[0] = -Math.log1p(Math.exp(-v))
  out.backwardFn = () => (x.grad[0] += out.grad[0] * (1 - 1 / (1 + Math.exp(-v))))
  return out
}
