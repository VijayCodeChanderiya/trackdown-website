import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import { blogPosts } from '../../data/blogPosts'
import './Blog.css'

const categoryEmojis = {
  'GPS Tracking': '📍',
  'Temperature Monitoring': '🌡️',
  'OBD Tracker': '🔌',
  'Fuel Monitoring': '⛽',
}

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'Trackdown Fleet Management Blog',
  description: 'Expert insights on GPS vehicle tracking, cold chain monitoring, fuel management, and fleet telematics for Indian businesses.',
  url: 'https://trackdown.in/blog',
  publisher: {
    '@type': 'Organization',
    name: 'Trackdown',
    logo: 'https://trackdown.in/favicon.svg',
  },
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
        title="Fleet Management Blog | GPS Tracking Insights for Indian Businesses | Trackdown"
        description="Expert articles on GPS vehicle tracking, cold chain compliance, fuel theft prevention, and fleet management best practices for Indian businesses."
        path="/blog"
        schemas={[SCHEMA]}
      />
      <main className="blog-page">
        <section className="blog-hero">
          <div className="container">
            <div className="section-label">Blog</div>
            <h1>Fleet Management Insights</h1>
            <p>Practical guides on GPS tracking, cold chain, fuel monitoring, and fleet operations for Indian businesses.</p>
          </div>
        </section>

        <section className="blog-grid-section">
          <div className="container">
            <div className="blog-grid">
              {blogPosts.map(post => (
                <article key={post.slug} className="blog-card">
                  <div className="blog-card__thumb">
                    {categoryEmojis[post.category] || '📋'}
                  </div>
                  <div className="blog-card__body">
                    <div className="blog-card__meta">
                      <span className="blog-card__cat">{post.category}</span>
                      <span className="blog-card__read">{post.readTime} read</span>
                    </div>
                    <h2>{post.title}</h2>
                    <p>{post.excerpt}</p>
                    <Link to={`/blog/${post.slug}`} className="blog-card__link">
                      Read article →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="article-cta-band">
          <div className="container">
            <h2>Ready to Transform Your Fleet?</h2>
            <p>Book a free demo and see Trackdown in action — no commitment needed.</p>
            <Link to="/#demo" className="btn btn-primary btn-lg">Book Free Demo</Link>
          </div>
        </section>
      </main>
    </>
  )
}
