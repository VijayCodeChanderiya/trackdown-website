import { Link, useParams } from 'react-router-dom'
import SEO from '../../components/SEO'
import { blogPosts, getBlogPost } from '../../data/blogPosts'
import { featured, solutions } from '../../data/site'
import './Blog.css'

function NotFound() {
  return (
    <div style={{ padding: '120px 0', textAlign: 'center' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 36, marginBottom: 16 }}>Article Not Found</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: 32 }}>This article doesn't exist or may have been moved.</p>
      <Link to="/blog" className="btn btn-primary">Back to Blog</Link>
    </div>
  )
}

export default function BlogPost() {
  const { slug } = useParams()
  const post = getBlogPost(slug)

  if (!post) return (
    <>
      <SEO title="Article Not Found | Trackdown" description="This blog article was not found." path={`/blog/${slug}`} noindex />
      <main className="blog-article-page"><div className="container"><NotFound /></div></main>
    </>
  )

  const solution = [...featured, ...solutions].find(s => s.key === post.solution)
  const related = blogPosts.filter(p => p.slug !== slug && p.category === post.category).slice(0, 3)
  const otherPosts = related.length < 2 ? [...related, ...blogPosts.filter(p => p.slug !== slug && p.category !== post.category)].slice(0, 3) : related

  const SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    author: { '@type': 'Organization', name: 'Trackdown', url: 'https://trackdown.in' },
    publisher: { '@type': 'Organization', name: 'Trackdown', logo: { '@type': 'ImageObject', url: 'https://trackdown.in/favicon.svg' } },
    url: `https://trackdown.in/blog/${post.slug}`,
    keywords: post.tags?.join(', '),
    mainEntityOfPage: { '@type': 'WebPage', '@id': `https://trackdown.in/blog/${post.slug}` },
  }

  const BREADCRUMB = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://trackdown.in/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://trackdown.in/blog' },
      { '@type': 'ListItem', position: 3, name: post.title, item: `https://trackdown.in/blog/${post.slug}` },
    ],
  }

  const fmtDate = d => new Date(d).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })

  return (
    <>
      <SEO
        title={`${post.title} | Trackdown`}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        type="article"
        schemas={[SCHEMA, BREADCRUMB]}
      />
      <main className="blog-article-page">
        <section className="article-hero">
          <div className="container">
            <nav className="article-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <Link to="/blog">Blog</Link>
              <span>/</span>
              <span style={{ color: 'var(--text-muted)' }}>{post.category}</span>
            </nav>
            <span className="article-cat">{post.category}</span>
            <h1>{post.title}</h1>
            <div className="article-byline">
              <span>By <strong>{post.author}</strong></span>
              <span>·</span>
              <time dateTime={post.updated || post.date}>{post.updated ? 'Updated ' : ''}{fmtDate(post.updated || post.date)}</time>
              <span>·</span>
              <span>{post.readTime} read</span>
            </div>
          </div>
        </section>

        <div className="container">
          <div className="article-layout">
            <article className="article-body">
              <div
                className="article-content"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {post.tags && (
                <div style={{ marginTop: 48, paddingTop: 24, borderTop: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {post.tags.map(t => (
                      <span key={t} style={{
                        fontSize: 12, background: 'var(--bg-3)', border: '1px solid var(--border)',
                        padding: '4px 12px', borderRadius: 999, color: 'var(--text-dim)',
                      }}>{t}</span>
                    ))}
                  </div>
                </div>
              )}
            </article>

            <aside className="article-sidebar">
              <div className="sidebar-cta">
                <h3>{solution.name}</h3>
                <p>{solution.desc}</p>
                <Link to={`${solution.path}#demo`} className="btn btn-primary">Book Free Demo</Link>
                <Link to={solution.path} className="sidebar-cta__more">See how it works</Link>
              </div>

              {otherPosts.length > 0 && (
                <div className="related-posts">
                  <h4>More Articles</h4>
                  {otherPosts.map(p => (
                    <Link key={p.slug} to={`/blog/${p.slug}`} className="related-post">
                      {p.title}
                    </Link>
                  ))}
                </div>
              )}
            </aside>
          </div>
        </div>

        <section className="article-cta-band">
          <div className="container">
            <h2>See Trackdown in Action</h2>
            <p>Tell us your vehicle count and what you want to control.</p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to={`${solution.path}#demo`} className="btn btn-primary btn-lg">Book Free Demo</Link>
              <Link to="/blog" className="btn btn-ghost">More Articles →</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
