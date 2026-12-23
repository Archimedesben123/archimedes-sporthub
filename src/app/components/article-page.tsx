import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock3 } from "lucide-react";
import { SiteFooter, SiteHeader } from "./site-chrome";
import { articleImage, articles, type Article } from "./article-data";
import { ShareControls } from "./share-controls";

function StoryLink({ article, compact = false }: { article: Article; compact?: boolean }) {
  return <Link href={`/news/${article.slug}`} className={compact ? "article-related" : "article-latest-card"}><div className="related-image"><Image src={articleImage(article.image, 600)} alt={article.imageAlt} fill sizes="(max-width: 700px) 100vw, 25vw" /></div><span className="eyebrow">{article.category}</span><strong>{article.title}</strong>{!compact && <small>{article.readTime}</small>}</Link>;
}

export function ArticlePage({ article }: { article: Article }) {
  const related = articles.filter((item) => item.slug !== article.slug).slice(0, 2);
  const index = articles.findIndex((item) => item.slug === article.slug);
  const previous = articles[(index + articles.length - 1) % articles.length];
  const next = articles[(index + 1) % articles.length];
  const latest = [...articles].sort((a, b) => b.published.localeCompare(a.published));

  return <main className="article-site"><SiteHeader active="News" /><div className="article-surface"><div className="article-container">
    <nav className="article-breadcrumb" aria-label="Breadcrumb"><Link href="/news">News</Link><span>/</span><Link href="/leagues">{article.competition}</Link><span>/</span><span>{article.category}</span></nav>
    <div className="article-layout"><article className="article-main"><header className="article-heading"><span className="article-category">{article.category}</span><h1>{article.title}</h1><p className="article-summary">{article.summary}</p><div className="article-byline"><div className="author-avatar">{article.author.split(" ").map((part) => part[0]).join("")}</div><div className="author-copy"><b>By {article.author}</b><span>{article.published} <i>·</i> Archimedes SportHub</span></div><span className="article-readtime"><Clock3 size={14} /> {article.readTime}</span></div></header>
      <figure className="article-featured"><div className="article-featured-image"><Image src={articleImage(article.image, 1800)} alt={article.imageAlt} fill priority sizes="(max-width: 900px) 100vw, 850px" /></div><figcaption>{article.imageAlt}. <span>Image: Unsplash</span></figcaption></figure>
      <div className="article-body"><p className="article-lede">{article.sections[0].paragraphs[0]}</p>{article.sections.map((section, sectionIndex) => <section key={`${article.slug}-section-${sectionIndex}`}>{section.heading && <h2>{section.heading}</h2>}{section.paragraphs.slice(sectionIndex === 0 ? 1 : 0).map((paragraph, paragraphIndex) => <p key={`${sectionIndex}-${paragraphIndex}`}>{paragraph}</p>)}</section>)}<p className="article-sample-note">This is an original sample article created for the Archimedes SportHub interface.</p></div>
      <ShareControls title={article.title} />
      <nav className="article-pager" aria-label="More articles"><Link href={`/news/${previous.slug}`}><span><ArrowLeft size={14} /> PREVIOUS STORY</span><b>{previous.title}</b></Link><Link href={`/news/${next.slug}`} className="article-pager-next"><span>NEXT STORY <ArrowRight size={14} /></span><b>{next.title}</b></Link></nav>
    </article><aside className="article-sidebar"><div className="sidebar-sticky"><span className="eyebrow">MORE TO EXPLORE</span><h2>Related stories</h2>{related.map((item) => <StoryLink article={item} compact key={item.slug} />)}<Link href="/news" className="all-news-link">All football news <ArrowRight size={15} /></Link></div></aside></div>
    <section className="article-latest"><div className="article-latest-heading"><div><span className="eyebrow">THE NEWSROOM</span><h2>Latest from SportHub</h2></div><Link href="/news">Visit the news desk <ArrowRight size={15} /></Link></div><div className="article-latest-grid">{latest.map((item) => <StoryLink article={item} key={item.slug} />)}</div></section>
    <Link className="article-back" href="/news"><ArrowLeft size={15} /> Back to all news</Link>
  </div></div><SiteFooter /></main>;
}
