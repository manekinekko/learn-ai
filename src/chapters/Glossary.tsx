import { useMemo, useState } from 'react'
import { GLOSSARY, type Term } from '../glossary'

export function Glossary() {
  const [q, setQ] = useState('')
  const terms = useMemo(
    () =>
      (Object.entries(GLOSSARY) as [string, Term][])
        .filter(([, t]) => `${t.plain} ${t.tech} ${t.short}`.toLowerCase().includes(q.toLowerCase()))
        .sort((a, b) => a[1].plain.localeCompare(b[1].plain)),
    [q],
  )
  return (
    <div className="page glossary">
      <h1 className="page-title">Glossary</h1>
      <p className="lede">
        Every word used in this app, in plain language first, with the term engineers use beside it. You will meet these
        exact terms in articles about GPT, Claude, Gemini or Llama.
      </p>
      <label className="glossary-search">
        <span className="label">Find a word</span>
        <input type="text" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. attention, token, temperature" />
      </label>
      {terms.length === 0 && <p className="muted">No word matches “{q}”. Try a shorter search.</p>}
      <dl className="glossary-list">
        {terms.map(([id, t]) => (
          <div key={id} className="g-item card" id={`g-${id}`}>
            <dt>
              <span className="g-plain">{t.plain}</span>
              <span className="term-tech">{t.tech}</span>
            </dt>
            <dd>
              <p>{t.short}</p>
              {t.analogy && (
                <p className="g-extra">
                  <b>Think of it as:</b> {t.analogy}
                </p>
              )}
              {t.real && (
                <p className="g-extra">
                  <b>In real LLMs:</b> {t.real}
                </p>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
