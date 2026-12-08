type Mat = number[][]

/** Project high-dimensional vectors to 2-D (principal components) for plotting. */
export function pca2(rows: Mat): [number, number][] {
  const n = rows.length
  const d = rows[0].length
  const mean = Array.from({ length: d }, (_, j) => rows.reduce((s, r) => s + r[j], 0) / n)
  const X = rows.map((r) => r.map((v, j) => v - mean[j]))
  const cov = Array.from({ length: d }, (_, a) =>
    Array.from({ length: d }, (_, b) => X.reduce((s, r) => s + r[a] * r[b], 0) / n),
  )
  const comps: number[][] = []
  for (let c = 0; c < 2; c++) {
    let v = Array.from({ length: d }, (_, i) => Math.sin(i + 1 + c * 3))
    for (let it = 0; it < 200; it++) {
      let w = cov.map((row) => row.reduce((s, x, j) => s + x * v[j], 0))
      for (const prev of comps) {
        const dot = w.reduce((s, x, j) => s + x * prev[j], 0)
        w = w.map((x, j) => x - dot * prev[j])
      }
      const norm = Math.hypot(...w) || 1
      v = w.map((x) => x / norm)
    }
    comps.push(v)
  }
  return X.map((r) => [0, 1].map((c) => r.reduce((s, x, j) => s + x * comps[c][j], 0)) as [number, number])
}
