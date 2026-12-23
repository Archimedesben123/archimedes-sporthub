import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";
import { SiteFrame } from "../components/site-chrome";
import { articleImage, articles } from "../components/article-data";

export const metadata = { title: "Football news & insight | Archimedes SportHub", description: "Original football reporting, analysis and stories from Archimedes SportHub." };

export default function NewsPage() {
  const [lead, ...more] = articles;
  return <SiteFrame active="News"><section className="news-desk-intro"><div><span className="eyebrow">THE GLOBAL GAME, IN FOCUS</span><h1>Football news<br />&amp; insight.</h1><p>Reporting, analysis and stories that look beyond the ninety minutes. A considered view of the people, ideas and moments moving football forward.</p></div><div className="news-desk-note"><span>THE ARCHIMEDES<br />FOOTBALL EDITION</span><b>Perspective<br />over noise.</b></div></section>
    <section className="news-lead"><Link href={`/news/${lead.slug}`} className="news-lead-image"><Image src={articleImage(lead.image, 1400)} alt={lead.imageAlt} fill priority sizes="(max-width: 760px) 100vw, 62vw" /><span>EDITOR’S PICK <ArrowRight size={14} /></span></Link><div className="news-lead-copy"><span className="eyebrow">{lead.category} <i>·</i> {lead.competition}</span><Link href={`/news/${lead.slug}`}><h2>{lead.title}</h2></Link><p>{lead.summary}</p><div className="news-meta"><span>By {lead.author}</span><span>{lead.published}</span></div><Link className="news-read-link" href={`/news/${lead.slug}`}>Read the story <ArrowRight size={15} /></Link></div></section>
    <section className="news-desk-latest"><div className="article-latest-heading"><div><span className="eyebrow">MORE FROM THE DESK</span><h2>Stories worth your time</h2></div><span className="news-issue"><Clock3 size={14} /> A fresh perspective, every day</span></div><div className="article-latest-grid">{more.map((article) => <Link href={`/news/${article.slug}`} className="article-latest-card" key={article.slug}><div className="related-image"><Image src={articleImage(article.image, 700)} alt={article.imageAlt} fill sizes="(max-width: 700px) 100vw, 33vw" /></div><span className="eyebrow">{article.category}</span><strong>{article.title}</strong><p>{article.summary}</p><small>{article.readTime} <span>·</span> {article.author}</small><span className="latest-read">Read story <ArrowRight size={14} /></span></Link>)}</div></section>
    <section className="news-briefing"><div><span className="eyebrow">BEYOND THE HEADLINES</span><h2>Good stories make<br />the game bigger.</h2></div><p>From the tactical details to the decisions behind a transfer, the best football coverage gives you a reason to look again.</p><Link href="/statistics" className="outline-button">Explore the numbers <ArrowRight size={15} /></Link></section>
  </SiteFrame>;
}
