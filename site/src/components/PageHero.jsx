import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import Scene from './Scene'

/** Top of every inner page. `crumbs` is a list of [label, path]; children are the buttons. */
export default function PageHero({ title, sub, photo, alt, crumbs, note, children }) {
  return (
    <section className={`phero on-dark${photo ? '' : ' phero--plain'}`}>
      {photo && <Scene name={photo} alt={alt} eager className="phero__scene" sizes="(max-width: 1024px) 100vw, 66vw" />}
      <div className="container phero__inner">
        <div className="phero__copy">
          {crumbs && (
            <nav className="crumbs" aria-label="Breadcrumb">
              {crumbs.map(([label, to]) => <Fragment key={label}>{to ? <Link to={to}>{label}</Link> : label}{to && ' / '}</Fragment>)}
            </nav>
          )}
          <h1>{title}</h1>
          {sub && <p className="phero__sub">{sub}</p>}
          {children && <div className="btn-row">{children}</div>}
          {note && <p className="phero__note">{note}</p>}
        </div>
      </div>
    </section>
  )
}
