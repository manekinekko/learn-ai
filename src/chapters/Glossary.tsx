import { useMemo, useState } from 'react'
import type { Term } from '../glossary'
import { useI18n } from '../i18n'

export function Glossary() {
  const { lang, t: msg } = useI18n()
  const [q, setQ] = useState('')
  const terms = useMemo(
    () =>
      (Object.entries(msg.glossary) as [string, Term][])
        .filter(([, t]) => `${t.plain} ${t.tech} ${t.short}`.toLocaleLowerCase(lang).includes(q.toLocaleLowerCase(lang)))
        .sort((a, b) => a[1].plain.localeCompare(b[1].plain, lang)),
    [q, msg, lang],
  )
  return (
    <div className="page glossary">
      <h1 className="page-title">{msg.glossaryPage.title}</h1>
      <p className="lede">{msg.glossaryPage.lede}</p>
      <label className="glossary-search">
        <span className="label">{msg.glossaryPage.find}</span>
        <input type="text" value={q} onChange={(e) => setQ(e.target.value)} placeholder={msg.glossaryPage.placeholder} />
      </label>
      {terms.length === 0 && <p className="muted">{msg.glossaryPage.none(q)}</p>}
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
                  <b>{msg.common.thinkOfIt}</b> {t.analogy}
                </p>
              )}
              {t.real && (
                <p className="g-extra">
                  <b>{msg.common.inRealLLMs}</b> {t.real}
                </p>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
