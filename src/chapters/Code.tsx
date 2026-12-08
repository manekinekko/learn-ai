import { ArrowLeft, ExternalLink } from 'lucide-react'
import { useState } from 'react'
import { goTo } from '../App'
import { Term } from '../components/Term'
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

type FileId = 'model' | 'tokenizer' | 'autograd' | 'generate' | 'training' | 'labs'

const FILES: { id: FileId; filename: string; source: string }[] = [
  { id: 'model', filename: 'model.ts', source: modelSrc },
  { id: 'tokenizer', filename: 'tokenizer.ts', source: tokenizerSrc },
  { id: 'autograd', filename: 'autograd.ts', source: autogradSrc },
  { id: 'generate', filename: 'generate.ts', source: generateSrc },
  { id: 'training', filename: 'training.ts', source: trainingSrc },
  { id: 'labs', filename: 'labs.ts', source: labsSrc },
]

export function CodeChapter() {
  const { lang, t } = useI18n()
  const tc = t.codePage
  const [fileId, setFileId] = useState<FileId>('model')
  const file = FILES.find((f) => f.id === fileId)!
  const lines = file.source.replace(/\n$/, '').split('\n')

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
            <span className="arch-shape num">RMSNorm → RoPE(Q,K) → MHA + res</span>
          </li>
          <li className="arch-step phase-think">
            <span className="arch-band" />
            <h3>{tc.steps.ffn.title}</h3>
            <p className="small">{tc.steps.ffn.desc(CFG.dModel, CFG.hidden)}</p>
            <span className="arch-shape num">
              RMSNorm → SwiGLU [{CFG.dModel}→{CFG.hidden}→{CFG.dModel}] + res
            </span>
          </li>
          <li className="arch-step phase-choose">
            <span className="arch-band" />
            <h3>{tc.steps.out.title}</h3>
            <p className="small">{tc.steps.out.desc(CFG.vocab)}</p>
            <span className="arch-shape num">
              lm_head [{CFG.dModel} × {CFG.vocab}] → softmax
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
            <p className="muted small">{tc.files[file.id]}</p>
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
                  <span className="code-txt">{line || ' '}</span>
                </span>
              ))}
            </code>
          </pre>
        </div>
      </section>
    </div>
  )
}
