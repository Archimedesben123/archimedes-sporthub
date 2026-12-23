import Link from "next/link";
import { ArrowLeft, Newspaper } from "lucide-react";
import { SiteFooter, SiteHeader } from "../../components/site-chrome";

export default function ArticleNotFound() {
  return <main><SiteHeader active="News" /><div className="article-surface"><section className="article-not-found"><span className="not-found-icon"><Newspaper size={23} /></span><span className="eyebrow">THE NEWSROOM</span><h1>We can’t find that story.</h1><p>The article may have moved, or the address may not be right. Head back to the News desk to keep reading.</p><Link href="/news" className="outline-button"><ArrowLeft size={15} /> Back to all news</Link></section></div><SiteFooter /></main>;
}
