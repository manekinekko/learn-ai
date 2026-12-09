import { ArrowLeft, ExternalLink } from 'lucide-react'
import { useState } from 'react'
import { goTo } from '../App'
import { MathLink, Term } from '../components/Term'
import { fmtNum, useI18n } from '../i18n'
import { CFG, PARAM_COUNT } from '../store'
import autogradSrc from '../model/autograd.ts?raw'
import generateSrc from '../model/generate.ts?raw'
import labsSrc from '../model/labs.ts?raw'
import modelSrc from '../model/model.ts?raw'
import tokenizerSrc from '../model/tokenizer.ts?raw'
import trainingSrc from '../model/training.ts?raw'
import './code.css'

const REPO_BLOB = 'https://github.com/manekinekko/learn-ai/blob/main/src/model'

// Primary sources for the real-world figures quoted across the app (paper titles stay in English).
const SOURCES: { title: string; url: string }[] = [
  { title: 'Attention Is All You Need (Transformer, 2017)', url: 'https://arxiv.org/abs/1706.03762' },
  {
    title: 'Language Models are Unsupervised Multitask Learners (GPT-2, 2019)',
    url: 'https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf',
  },
  { title: 'Language Models are Few-Shot Learners (GPT-3, 2020)', url: 'https://arxiv.org/abs/2005.14165' },
  { title: 'GPT-4 Technical Report (2023)', url: 'https://arxiv.org/abs/2303.08774' },
  { title: 'The Llama 3 Herd of Models (2024)', url: 'https://arxiv.org/abs/2407.21783' },
  { title: 'Gemma: Open Models Based on Gemini Research and Technology (2024)', url: 'https://arxiv.org/abs/2403.08295' },
  { title: 'Mixtral of Experts (2024)', url: 'https://arxiv.org/abs/2401.04088' },
  { title: 'Qwen3 Technical Report (2025)', url: 'https://arxiv.org/abs/2505.09388' },
  { title: 'DeepSeek-V4: Towards Highly Efficient Million-Token Context Intelligence (2026)', url: 'https://arxiv.org/abs/2606.19348' },
  { title: 'DeepSeek-V4-Pro model configuration (layers, width, heads, vocabulary, context)', url: 'https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro/blob/main/config.json' },
  { title: 'RoFormer: Rotary Position Embedding (RoPE, 2021)', url: 'https://arxiv.org/abs/2104.09864' },
  { title: 'Training language models to follow instructions with human feedback (InstructGPT, 2022)', url: 'https://arxiv.org/abs/2203.02155' },
  { title: 'Direct Preference Optimization (DPO, 2023)', url: 'https://arxiv.org/abs/2305.18290' },
  { title: 'Retrieval-Augmented Generation (RAG, 2020)', url: 'https://arxiv.org/abs/2005.11401' },
  { title: 'OpenAI: What are tokens and how to count them', url: 'https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them' },
  { title: 'Anthropic: How tool use works', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works' },
  { title: 'Hugging Face: Quantization concepts', url: 'https://huggingface.co/docs/transformers/v5.0.0/quantization/concept_guide' },
]

type FileId = 'model' | 'tokenizer' | 'autograd' | 'generate' | 'training' | 'labs'

const FILES: { id: FileId; filename: string; source: string }[] = [
  { id: 'model', filename: 'model.ts', source: modelSrc },
  { id: 'tokenizer', filename: 'tokenizer.ts', source: tokenizerSrc },
  { id: 'autograd', filename: 'autograd.ts', source: autogradSrc },
  { id: 'generate', filename: 'generate.ts', source: generateSrc },
  { id: 'training', filename: 'training.ts', source: trainingSrc },
  { id: 'labs', filename: 'labs.ts', source: labsSrc },
]

const KEYWORDS = new Set([
  'import', 'export', 'from', 'const', 'let', 'var', 'function', 'return',
  'if', 'else', 'for', 'of', 'in', 'while', 'new', 'class', 'interface',
  'type', 'readonly', 'private', 'public', 'static', 'get', 'as', 'typeof',
  'keyof', 'void', 'continue', 'break', 'try', 'catch', 'throw', 'this',
  'satisfies', 'extends', 'null', 'undefined', 'true', 'false',
])

const TYPES = new Set([
  'number', 'string', 'boolean', 'unknown', 'never', 'any',
  'Tensor', 'Params', 'Config', 'KVCache', 'Trace', 'LayerTrace', 'LayerKey',
  'Tokenizer', 'Merge', 'Token', 'SampleSettings', 'Example', 'Stage',
  'TrainerOptions', 'AdamW', 'Trainer', 'PreferenceTrainer', 'Generator',
  'Precision', 'Rng', 'Float64Array', 'ArrayLike', 'Record', 'Map', 'Set',
  'Array', 'Math', 'Object', 'Number', 'Infinity',
])

type TokKind = 'plain' | 'cm' | 'str' | 'kw' | 'ty' | 'num' | 'fn'

/** Lightweight TypeScript highlighter: splits source into per-line colored spans. */
function highlightTS(source: string): { kind: TokKind; text: string }[][] {
  const re =
    /(\/\*[\s\S]*?\*\/|\/\/[^\n]*|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b|\b[A-Za-z_$][\w$]*\b)/g
  const lines: { kind: TokKind; text: string }[][] = [[]]
  const push = (kind: TokKind, text: string) => {
    const parts = text.split('\n')
    parts.forEach((p, idx) => {
      if (idx > 0) lines.push([])
      if (p) lines[lines.length - 1].push({ kind, text: p })
    })
  }
  let last = 0
  for (const m of source.matchAll(re)) {
    const i = m.index ?? 0
    if (i > last) push('plain', source.slice(last, i))
    const tok = m[0]
    let kind: TokKind = 'plain'
    if (tok.startsWith('//') || tok.startsWith('/*')) kind = 'cm'
    else if (tok[0] === "'" || tok[0] === '"' || tok[0] === '`') kind = 'str'
    else if (/^\d/.test(tok)) kind = 'num'
    else if (KEYWORDS.has(tok)) kind = 'kw'
    else if (TYPES.has(tok)) kind = 'ty'
    else if (source[i + tok.length] === '(') kind = 'fn'
    push(kind, tok)
    last = i + tok.length
  }
  if (last < source.length) push('plain', source.slice(last))
  return lines
}

export function CodeChapter() {
  const { lang, t } = useI18n()
  const tc = t.codePage
  const [fileId, setFileId] = useState<FileId>('model')
  const file = FILES.find((f) => f.id === fileId)!
  const lines = highlightTS(file.source.replace(/\n$/, ''))

  return (
    <div className="page code-page">
      <div className="code-back">
        <button className="btn small" onClick={() => goTo('basics')}>
          <ArrowLeft /> {tc.back}
        </button>
      </div>

      <section className="code-hero">
        <h1>{tc.title}</h1>
        <p className="lede">{tc.lede(fmtNum(PARAM_COUNT, lang))}</p>
      </section>

      <section className="code-arch card">
        <h2>{tc.archTitle}</h2>
        <p className="muted">{tc.archIntro()}</p>

        <ol className="arch-flow">
          <li className="arch-step phase-read">
            <span className="arch-band" />
            <h3>{tc.steps.tok.title}</h3>
            <p className="small">{tc.steps.tok.desc(CFG.vocab, CFG.context)}</p>
            <span className="arch-shape num">text → ids [T]</span>
          </li>
          <li className="arch-step phase-read">
            <span className="arch-band" />
            <h3>{tc.steps.emb.title}</h3>
            <p className="small">{tc.steps.emb.desc(CFG.dModel)}</p>
            <span className="arch-shape num">
              tok_emb [{CFG.vocab} × {CFG.dModel}]
            </span>
          </li>
          <li className="arch-step phase-attend">
            <span className="arch-band" />
            <h3>{tc.steps.attn.title(CFG.layers)}</h3>
            <p className="small">{tc.steps.attn.desc(CFG.heads, CFG.dModel / CFG.heads)}</p>
            <span className="arch-shape num">
              <MathLink fn="rmsnorm">RMSNorm</MathLink> → <MathLink fn="rope">RoPE</MathLink>(Q,K) →{' '}
              <MathLink fn="attention">MHA</MathLink> + res
            </span>
          </li>
          <li className="arch-step phase-think">
            <span className="arch-band" />
            <h3>{tc.steps.ffn.title}</h3>
            <p className="small">{tc.steps.ffn.desc(CFG.dModel, CFG.hidden)}</p>
            <span className="arch-shape num">
              <MathLink fn="rmsnorm">RMSNorm</MathLink> → <MathLink fn="silu">SwiGLU</MathLink> [{CFG.dModel}→{CFG.hidden}→
              {CFG.dModel}] + res
            </span>
          </li>
          <li className="arch-step phase-choose">
            <span className="arch-band" />
            <h3>{tc.steps.out.title}</h3>
            <p className="small">{tc.steps.out.desc(CFG.vocab)}</p>
            <span className="arch-shape num">
              <MathLink fn="matmul">lm_head</MathLink> [{CFG.dModel} × {CFG.vocab}] → <MathLink fn="softmax">softmax</MathLink>
            </span>
          </li>
        </ol>

        <dl className="arch-specs">
          <div>
            <dt>
              <Term id="parameter">{tc.specParams}</Term>
            </dt>
            <dd className="num">{fmtNum(PARAM_COUNT, lang)}</dd>
          </div>
          <div>
            <dt>
              <Term id="vocabulary">{tc.specVocab}</Term>
            </dt>
            <dd className="num">{CFG.vocab}</dd>
          </div>
          <div>
            <dt>
              <Term id="layer">{tc.specLayers}</Term>
            </dt>
            <dd className="num">
              {CFG.layers} × {CFG.heads}
            </dd>
          </div>
          <div>
            <dt>
              <Term id="embedding">{tc.specDim}</Term>
            </dt>
            <dd className="num">
              {CFG.dModel} / {CFG.hidden}
            </dd>
          </div>
          <div>
            <dt>
              <Term id="context">{tc.specCtx}</Term>
            </dt>
            <dd className="num">{CFG.context}</dd>
          </div>
        </dl>
      </section>

      <section className="code-viewer card">
        <div className="code-viewer-head">
          <div>
            <h2>{tc.sourceTitle}</h2>
            <p className="muted small">{tc.files[file.id]()}</p>
          </div>
          <a
            className="btn small"
            href={`${REPO_BLOB}/${file.filename}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {tc.openGithub} <ExternalLink />
          </a>
        </div>

        <div className="segmented code-tabs" role="tablist" aria-label={tc.filesAria}>
          {FILES.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={fileId === f.id}
              aria-pressed={fileId === f.id}
              onClick={() => setFileId(f.id)}
            >
              {f.filename}
            </button>
          ))}
        </div>

        <div className="code-scroll" role="tabpanel">
          <pre className="code-pre">
            <code>
              {lines.map((line, idx) => (
                <span key={idx} className="code-line">
                  <span className="code-ln num" aria-hidden>
                    {idx + 1}
                  </span>
                  <span className="code-txt">
                    {line.length === 0
                      ? ' '
                      : line.map((seg, j) =>
                          seg.kind === 'plain' ? (
                            seg.text
                          ) : (
                            <span key={j} className={`tok-${seg.kind}`}>
                              {seg.text}
                            </span>
                          ),
                        )}
                  </span>
                </span>
              ))}
            </code>
          </pre>
        </div>
      </section>

      <section className="code-limits card">
        <div>
          <h2>{tc.limitsTitle}</h2>
          <ul className="code-limits-list">
            {tc.limits.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>{tc.sourcesTitle}</h3>
          <ul className="code-sources small">
            {SOURCES.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
