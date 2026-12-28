import { Link, useParams } from 'react-router-dom'
import SEO from '../../components/SEO'
import PageHero from '../../components/PageHero'
import { blogPosts, getBlogPost } from '../../data/blogPosts'
import { featured, solutions } from '../../data/site'
import { breadcrumb, ORG } from '../../lib/schema'
import NotFound from '../NotFound'
import './Blog.css'

const fmtDate = d => new Date(d).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })

export default function BlogPost() {
  const { slug } = useParams()
  const post = getBlogPost(slug)
  if (!post) return <NotFound />

  const solution = [...featured, ...solutions].find(s => s.key === post.solution)
  const others = blogPosts.filter(p => p.slug !== slug)
  const more = [...others.filter(p => p.category === post.category), ...others.filter(p => p.category !== post.category)].slice(0, 3)
  const url = `https://trackdown.in/blog/${post.slug}`

  const article = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: `https://trackdown.in/media/${post.photo}-1280.webp`,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    author: { '@type': 'Organization', name: 'Trackdown', url: 'https://trackdown.in' },
    publisher: ORG,
    url,
    keywords: post.tags.join(', '),
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  }

  return (
    <>
      <SEO
        title={`${post.title} | Trackdown`}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        type="article"
        schemas={[article, breadcrumb(['Blog', '/blog'], [post.title, `/blog/${post.slug}`])]}
      />
      <main>
        <PageHero title={post.title} crumbs={[['Blog', '/blog'], [post.category]]}
          note={<>{post.author}, <time dateTime={post.updated || post.date}>{post.updated ? 'updated ' : ''}{fmtDate(post.updated || post.date)}</time>. {post.readTime} read.</>} />
        <div className="container article">
          <article className="article__text" dangerouslySetInnerHTML={{ __html: post.content }} />
          <aside>
            <div className="article__box on-dark">
              <h2>{solution.name}</h2>
              <p>{solution.desc}</p>
              <Link to={`${solution.path}#demo`} className="btn btn-dark">Get a demo</Link>
              <Link to={solution.path} className="link">See how it works</Link>
            </div>
            <h2>More guides</h2>
            <ul>{more.map(p => <li key={p.slug}><Link to={`/blog/${p.slug}`}>{p.title}</Link></li>)}</ul>
          </aside>
        </div>
      </main>
    </>
  )
}
