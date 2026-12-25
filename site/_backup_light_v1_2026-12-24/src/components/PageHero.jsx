import '../components/home/Home.css'

export default function PageHero({ label, title, sub }) {
  return (
    <section className="page-hero on-dark">
      <div className="container">
        <span className="label">{label}</span>
        <h1>{title}</h1>
        <p>{sub}</p>
      </div>
    </section>
  )
}
