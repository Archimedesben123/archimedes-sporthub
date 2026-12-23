import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3, Newspaper } from "lucide-react";
import { SiteFrame } from "../components/site-chrome";
import { supabase } from "../lib/supabase";

export const metadata = { title: "Football news & insight | Archimedes SportHub", description: "Original football reporting, analysis and stories from Archimedes SportHub." };

type NewsRow = Record<string, unknown>;
type NewsArticle = { slug: string; title: string; summary: string; category: string; image: string | null; publishedAt: string };

function textValue(value: unknown, fallback: string) {
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

function toArticle(row: NewsRow, index: number): NewsArticle {
  const title = textValue(row.title, "Untitled story");
  const rawSlug = typeof row.slug === "string" && row.slug.trim()
    ? row.slug.trim()
    : typeof row.id === "string" || typeof row.id === "number"
      ? String(row.id)
      : title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || `story-${index + 1}`;
  const rawImage = row.image_url ?? row.image ?? row.cover_image;
  const publishedAt = textValue(row.published_at, "");
  const parsedDate = publishedAt ? new Date(publishedAt) : null;

  return {
    slug: rawSlug,
    title,
    summary: textValue(row.summary, "Read the latest football story from Archimedes SportHub."),
    category: textValue(row.category, "FOOTBALL NEWS"),
    image: typeof rawImage === "string" && rawImage.trim() ? rawImage.trim() : null,
    publishedAt: parsedDate && !Number.isNaN(parsedDate.getTime())
      ? new Intl.DateTimeFormat("en", { day: "numeric", month: "long", year: "numeric" }).format(parsedDate)
      : "Date unavailable",
  };
}

function NewsCard({ article, lead = false }: { article: NewsArticle; lead?: boolean }) {
  const content = <>{article.image ? <Image src={article.image} alt={article.title} fill unoptimized sizes={lead ? "(max-width: 760px) 100vw, 62vw" : "(max-width: 700px) 100vw, 33vw"} /> : <span className="news-image-fallback"><Newspaper size={25} /></span>}{lead && <span>EDITOR’S PICK <ArrowRight size={14} /></span>}</>;
  return lead
    ? <Link href={`/news/${article.slug}`} className="news-lead-image">{content}</Link>
    : <div className="related-image news-db-image">{content}</div>;
}

function NewsNotice({ title, description }: { title: string; description: string }) {
  return <div className="news-db-notice" role="status"><Newspaper size={20} /><div><b>{title}</b><p>{description}</p></div></div>;
}

export default async function NewsPage() {
  const { data, error } = await supabase.from("news").select("*").order("published_at", { ascending: false });
  const articles = (data as unknown as NewsRow[] | null)?.map(toArticle) ?? [];
  const [lead, ...more] = articles;

  return <SiteFrame active="News"><section className="news-desk-intro"><div><span className="eyebrow">THE GLOBAL GAME, IN FOCUS</span><h1>Football news<br />&amp; insight.</h1><p>Reporting, analysis and stories that look beyond the ninety minutes. A considered view of the people, ideas and moments moving football forward.</p></div><div className="news-desk-note"><span>THE ARCHIMEDES<br />FOOTBALL EDITION</span><b>Perspective<br />over noise.</b></div></section>
    {error ? <NewsNotice title="News is temporarily unavailable" description="We couldn’t load stories just now. Please try again shortly." /> : !lead ? <NewsNotice title="No stories published yet" description="When articles are published, they’ll appear here in the latest-first order." /> : <>
      <section className="news-lead"><NewsCard article={lead} lead /><div className="news-lead-copy"><span className="eyebrow">{lead.category} <i>·</i> ARCHIMEDES SPORTHUB</span><Link href={`/news/${lead.slug}`}><h2>{lead.title}</h2></Link><p>{lead.summary}</p><div className="news-meta"><span>{lead.publishedAt}</span></div><Link className="news-read-link" href={`/news/${lead.slug}`}>Read the story <ArrowRight size={15} /></Link></div></section>
      <section className="news-desk-latest"><div className="article-latest-heading"><div><span className="eyebrow">MORE FROM THE DESK</span><h2>Stories worth your time</h2></div><span className="news-issue"><Clock3 size={14} /> Ordered by publication date</span></div>{more.length ? <div className="article-latest-grid">{more.map((article) => <Link href={`/news/${article.slug}`} className="article-latest-card" key={article.slug}><NewsCard article={article} /><span className="eyebrow">{article.category}</span><strong>{article.title}</strong><p>{article.summary}</p><small>{article.publishedAt}</small><span className="latest-read">Read story <ArrowRight size={14} /></span></Link>)}</div> : <NewsNotice title="You’re all caught up" description="There are no more published stories yet." />}</section>
    </>}
    <section className="news-briefing"><div><span className="eyebrow">BEYOND THE HEADLINES</span><h2>Good stories make<br />the game bigger.</h2></div><p>From the tactical details to the decisions behind a transfer, the best football coverage gives you a reason to look again.</p><Link href="/statistics" className="outline-button">Explore the numbers <ArrowRight size={15} /></Link></section>
  </SiteFrame>;
}
