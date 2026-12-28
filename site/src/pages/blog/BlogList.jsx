import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import PageHero from '../../components/PageHero'
import Photo from '../../components/Photo'
import DemoForm from '../../components/DemoForm'
import { blogPosts } from '../../data/blogPosts'
import { ORG } from '../../lib/schema'
import './Blog.css'

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'Trackdown blog',
  description: 'Plain guides on GPS vehicle tracking, garbage vehicles, school buses, diesel and cold chain for Indian fleets.',
  url: 'https://trackdown.in/blog',
  publisher: ORG,
  blogPost: blogPosts.map(p => ({
    '@type': 'BlogPosting',
    headline: p.title,
    url: `https://trackdown.in/blog/${p.slug}`,
    datePublished: p.date,
    author: { '@type': 'Organization', name: 'Trackdown' },
  })),
}

export default function BlogList() {
  return (
    <>
      <SEO
        title="Fleet Tracking Blog: Rules, Costs and Guides | Trackdown"
        description="Plain guides on garbage vehicle GPS rules, school bus safety, fuel theft, cold chain and vehicle tracking for Indian fleets."
        path="/blog"
        schemas={[SCHEMA]}
      />
      <main>
        <PageHero title="Guides for fleet owners" sub="Rules, costs and what to check before you buy. In plain words." />
        <section className="section">
          <div className="container posts">
            {blogPosts.map((post, i) => (
              <article key={post.slug} className="post">
                <Photo name={post.photo} alt="" eager={i < 2} sizes="(max-width: 640px) 100vw, 600px" />
                <h2><Link to={`/blog/${post.slug}`}>{post.title}</Link></h2>
                <p>{post.excerpt}</p>
                <small>{post.category}, {post.readTime} read</small>
              </article>
            ))}
          </div>
        </section>
        <DemoForm />
      </main>
    </>
  )
}
