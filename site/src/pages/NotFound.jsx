import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found | Trackdown" description="This page does not exist." path="/404" noindex />
      <main>
        <PageHero label="404" title="Page Not Found" sub="The page you were looking for doesn't exist." />
        <div style={{ textAlign: 'center', padding: '56px 0' }}>
          <Link to="/" className="btn btn-blue">Back to Home</Link>
        </div>
      </main>
    </>
  )
}
