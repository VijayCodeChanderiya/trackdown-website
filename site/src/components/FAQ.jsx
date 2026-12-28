import Icon from './Icon'

/** Questions and answers. Children sit under the heading. The same list goes into the FAQ schema. */
export default function FAQ({ faqs, title = 'Questions people ask', children }) {
  return (
    <section className="section" id="faq">
      <div className="container faq">
        <div>
          <h2 className="title">{title}</h2>
          {children}
        </div>
        <div>
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0}><summary>{f.q}<Icon name="down" size={20} /></summary><p>{f.a}</p></details>
          ))}
        </div>
      </div>
    </section>
  )
}
