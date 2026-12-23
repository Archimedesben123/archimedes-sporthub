import { SiteFrame } from "../components/site-chrome";

export default function NewsLoading() {
  return <SiteFrame active="News"><section className="news-desk-intro"><div><span className="eyebrow">THE GLOBAL GAME, IN FOCUS</span><h1>Football news<br />&amp; insight.</h1><p>Loading the latest stories from SportHub…</p></div></section><div className="news-loading-lead" aria-label="Loading news" /><div className="news-loading-cards"><span /><span /><span /></div></SiteFrame>;
}
