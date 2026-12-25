import Photo from './Photo'
import '../components/home/Home.css'

export default function PageHero({ label, title, sub, photo }) {
  return (
    <section className={`page-hero on-dark${photo ? ' page-hero--photo' : ''}`}>
      {photo && <Photo name={photo} eager className="page-hero__photo" />}
      <div className="container">
        <span className="label">{label}</span>
        <h1>{title}</h1>
        <p>{sub}</p>
      </div>
    </section>
  )
}
