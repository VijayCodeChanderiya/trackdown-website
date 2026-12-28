import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found | Trackdown" description="This page does not exist." path="/404" noindex />
      <main>
        <PageHero title="No signal on this road" sub="This page does not exist, or it has moved.">
          <Link to="/" className="btn btn-dark">Go to the home page</Link>
        </PageHero>
      </main>
    </>
  )
}
