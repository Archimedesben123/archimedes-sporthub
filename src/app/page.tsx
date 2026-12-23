import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Clock3, Globe2, Menu, Search, TrendingUp, Trophy, Zap } from "lucide-react";
import { articles } from "./components/article-data";
import { ThemeToggle } from "./components/theme-toggle";

const nav = ["Home", "Live Scores", "Fixtures", "Results", "Leagues", "News", "Transfers", "Statistics"];
const scores = [
  { league: "PREMIER LEAGUE", time: "FT", home: "Manchester City", away: "Arsenal", h: "2", a: "2", color: "#6c9de5", badge: "MCI" },
  { league: "LA LIGA", time: "FT", home: "Real Madrid", away: "Barcelona", h: "1", a: "3", color: "#e9ba4b", badge: "RMA" },
  { league: "SERIE A", time: "FT", home: "Inter Milan", away: "AC Milan", h: "2", a: "1", color: "#4389c7", badge: "INT" },
];
const fixtures = [
  { time: "17:30", league: "Premier League", home: "Liverpool", away: "Newcastle", badge: "LIV", color: "#d4454d" },
  { time: "20:00", league: "La Liga", home: "Atlético Madrid", away: "Sevilla", badge: "ATM", color: "#ef6255" },
  { time: "20:45", league: "Serie A", home: "Juventus", away: "Napoli", badge: "JUV", color: "#d8dce7" },
];
const news = [
  { category: "TACTICAL NOTEBOOK", title: "The press is changing. Here is why.", image: "photo-1522778119026-d647f0596c20", time: "6 min read" },
  { category: "THE LONG READ", title: "The people behind football’s next generation", image: "photo-1574629810360-7efbbe195018", time: "8 min read" },
  { category: "THE TRANSFER DESK", title: "A window of opportunity: planning beyond the next signing", image: "photo-1518604666860-9ed391f76460", time: "5 min read" },
];
const leagues = [
  ["Premier League", "England", "#7f3f98"], ["La Liga", "Spain", "#ef8c3b"], ["Bundesliga", "Germany", "#dc3e40"], ["Serie A", "Italy", "#2787c8"], ["Ligue 1", "France", "#e9b748"], ["Champions League", "Europe", "#526de0"],
];
const img = (id: string, width = 1000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

function SectionTitle({ kicker, title, href = "/news" }: { kicker: string; title: string; href?: string }) {
  return <div className="section-heading"><div><span className="eyebrow">{kicker}</span><h2>{title}</h2></div><Link href={href} className="text-link">View all <ArrowRight size={15} /></Link></div>;
}

function Brand() {
  return <Link href="/" className="brand" aria-label="Archimedes SportHub home"><span className="brand-mark"><span /></span><span className="brand-name">ARCHIMEDES<span>SPORTHUB</span></span></Link>;
}

export default function Home() {
  return <main className="page-theme page-theme-home">
    <div className="sample-banner"><span className="sample-dot" /> SAMPLE EDITION <span className="banner-divider">/</span> LIVE DATA UNAVAILABLE · Scores, fixtures and stats are illustrative sample data <span className="banner-date">MONDAY, 23 DECEMBER</span></div>
    <header className="site-header"><div className="header-inner"><Brand /><nav className="main-nav" aria-label="Main navigation">{nav.map((item, i) => <Link className={i === 0 ? "active" : ""} key={item} href={i === 0 ? "/" : `/${item.toLowerCase().replaceAll(" ", "-")}`}>{item}</Link>)}</nav><div className="header-actions"><Link href="/news" aria-label="Search stories"><Search size={19} /></Link><Link href="/leagues" className="world-button"><Globe2 size={17} /><span>World</span></Link><ThemeToggle /><Link href="/live-scores" className="mobile-menu" aria-label="Live scores"><Menu size={21} /></Link></div></div></header><div className="breaking-ticker"><b>ON THE TOUCHLINE</b><span>THE LATEST</span><Link href="/news/the-press-is-changing">The press is changing across Europe’s top sides</Link><ArrowRight size={14} /><span className="ticker-label">EDITORIAL SAMPLE</span></div>

    <div className="page-shell">
      <section className="hero-grid">
        <Link href={"/news/" + articles[0].slug} className="hero-main"><Image src={img("photo-1522778119026-d647f0596c20", 1600)} alt="Footballers competing beneath the stadium lights" fill priority sizes="(max-width: 800px) 100vw, 66vw" /><div className="hero-shade" /><div className="hero-copy"><span className="story-tag"><span /> THE BIG STORY</span><h1>The beautiful game,<br />seen differently.</h1><p>Stories, numbers and ideas that bring the world of football into focus.</p><span className="hero-cta">Explore the latest <ArrowRight size={16} /></span></div><span className="hero-index">01 <i /> 04</span></Link>
        <div className="hero-side"><Link href={"/news/" + articles[1].slug} className="side-story"><Image src={img("photo-1517466787929-bc90951d0974", 850)} alt="Football match from the stands" fill sizes="(max-width: 800px) 100vw, 33vw" /><div className="side-shade" /><span className="side-story-copy"><span className="eyebrow">THE WORLD GAME</span><strong>Football at the crossroads: the questions shaping a new season</strong><span className="read-more">Read the story <ArrowRight size={14} /></span></span></Link><Link href={"/news/" + articles[0].slug} className="side-story"><Image src={img("photo-1518604666860-9ed391f76460", 850)} alt="Football player in action on a pitch" fill sizes="(max-width: 800px) 100vw, 33vw" /><div className="side-shade" /><span className="side-story-copy"><span className="eyebrow">TACTICAL ANALYSIS</span><strong>The midfield revolution — and the players leading it</strong><span className="read-more">Read the analysis <ArrowRight size={14} /></span></span></Link></div>
      </section>

      <section className="score-section"><div className="score-top"><div className="score-title"><span className="live-pulse" /><span className="eyebrow">THE SCOREBOARD</span><span className="sample-label">SAMPLE DATA</span></div><div className="score-tabs"><Link href="/live-scores" className="selected">Recent</Link><Link href="/fixtures">Upcoming</Link><Link href="/results">Results</Link></div><Link href="/live-scores" className="score-all">All scores <ArrowRight size={15} /></Link></div><div className="score-grid">{scores.map((m) => <Link className="score-card" href="/results" key={m.league}><div className="score-meta"><span>{m.league}</span><span>{m.time}</span></div><div className="score-match"><span className="team-badge" style={{ "--badge": m.color } as React.CSSProperties}>{m.badge}</span><span className="team-name">{m.home}</span><b>{m.h}</b></div><div className="score-match"><span className="team-badge away-badge">{m.away.slice(0, 3).toUpperCase()}</span><span className="team-name">{m.away}</span><b>{m.a}</b></div></Link>)}</div><p className="data-note"><i /> Illustrative sample scores — not live match data.</p></section>

      <div className="content-layout"><div className="main-column">
        <section className="fixtures-section"><SectionTitle kicker="MARK YOUR CALENDAR" title="Today’s fixtures" href="/fixtures" /><div className="date-row"><span className="date-current">MON, 23 DEC</span><span>TUE, 24 DEC</span><span>WED, 25 DEC</span><span>THU, 26 DEC</span><ChevronRight size={16} /></div><div className="fixture-list">{fixtures.map((m) => <Link href="/fixtures" className="fixture-row" key={m.time}><span className="fixture-time"><Clock3 size={14} />{m.time}</span><span className="fixture-league">{m.league}</span><span className="fixture-teams"><span className="mini-badge" style={{ "--badge": m.color } as React.CSSProperties}>{m.badge}</span><b>{m.home}</b><span className="versus">vs</span><b>{m.away}</b></span><span className="fixture-arrow"><ChevronRight size={17} /></span></Link>)}</div><div className="fixtures-foot"><span>All times shown in your local timezone</span><Link href="/fixtures">Full fixture list <ArrowRight size={14} /></Link></div></section>

        <section className="news-section"><SectionTitle kicker="THE LATEST" title="Stories worth your time" /><div className="news-grid">{news.map((n, index) => <Link href={"/news/" + articles[index].slug} className="news-card" key={n.title}><div className="news-image"><Image src={img(n.image, 720)} alt="Football story illustration" fill sizes="(max-width: 650px) 100vw, 33vw" /></div><span className="eyebrow">{n.category}</span><h3>{n.title}</h3><span className="story-time">{n.time} <span>·</span> Archimedes desk</span></Link>)}</div></section>

        <section className="analysis-feature"><div className="analysis-image"><Image src={img("photo-1508098682722-e99c43a406b2", 1200)} alt="Stadium pitch prepared for a football match" fill sizes="(max-width: 700px) 100vw, 58vw" /></div><div className="analysis-copy"><span className="eyebrow">THE TOUCHLINE · ANALYSIS</span><h2>Space, speed<br />and the shape<br />of modern football.</h2><p>Our writers unpack the ideas changing how the game is played — and what comes next.</p><Link href="/news" className="outline-button">Explore analysis <ArrowRight size={15} /></Link></div></section>
      </div>

      <aside className="side-column"><section className="league-section"><SectionTitle kicker="AROUND THE WORLD" title="Leagues" href="/leagues" />{leagues.map(([name, country, color], i) => <Link href="/leagues" className="league-row" key={name}><span className="league-emblem" style={{ "--league": color } as React.CSSProperties}>{i === 5 ? <Trophy size={16} /> : name.split(" ").map((part) => part[0]).join("").slice(0, 2)}</span><span className="league-label"><b>{name}</b><small>{country}</small></span><ChevronRight size={16} /></Link>)}</section>
        <section className="transfer-card"><div className="transfer-head"><span className="eyebrow"><TrendingUp size={14} /> TRANSFER DESK</span><Link href="/transfers" aria-label="All transfer news"><ArrowRight size={16} /></Link></div><h3>Moves that could<br />change the season.</h3><p>Rumours, reporting and the people behind the deals.</p><div className="transfer-item"><span className="transfer-status">RUMOUR</span><b>Striker watch: three clubs tracking a breakout season</b><small>Transfer desk · 2h ago</small></div><div className="transfer-item"><span className="transfer-status confirmed">IN FOCUS</span><b>What the winter window means for Europe’s contenders</b><small>Analysis · 5h ago</small></div><Link href="/transfers" className="transfer-link">Inside the transfer window <ArrowRight size={15} /></Link></section>
        <section className="stat-card"><span className="eyebrow"><Zap size={14} /> NUMBERS GAME <span className="sample-label">SAMPLE</span></span><h3>Player spotlight</h3><div className="player-line"><div className="player-avatar">KM</div><div><b>Kylian Mbappé</b><small>Forward · Real Madrid</small></div><span className="player-rating">9.2 <small>RATING</small></span></div><div className="stat-metrics"><div><b>18</b><span>GOALS</span></div><div><b>6</b><span>ASSISTS</span></div><div><b>1,420</b><span>MINUTES</span></div></div><p className="stat-caption">Illustrative season statistics · Sample data</p><Link href="/statistics" className="stat-more">Explore player stats <ArrowRight size={14} /></Link></section>
        <Link href="/news" className="quote-card"><span className="quote-mark">“</span><p>Every match has a story. Every story has another side.</p><span className="eyebrow">THE ARCHIMEDES VIEW</span></Link>
      </aside></div>

      <section className="bottom-promo"><div><span className="eyebrow">A GLOBAL GAME, UP CLOSE</span><h2>Follow every angle.</h2><p>Football insight and perspective from every corner of the world.</p></div><Link href="/news" className="promo-button">Discover SportHub <ArrowRight size={16} /></Link><div className="promo-orbit orbit-one" /><div className="promo-orbit orbit-two" /></section>
    </div>
    <footer className="site-footer"><div className="footer-inner"><div className="footer-brand"><Brand /><p>Football, in every dimension.</p></div><div className="footer-links"><div><b>EXPLORE</b><Link href="/live-scores">Live scores</Link><Link href="/fixtures">Fixtures & results</Link><Link href="/leagues">Leagues</Link></div><div><b>THE HUB</b><Link href="/news">News & analysis</Link><Link href="/transfers">Transfer desk</Link><Link href="/statistics">Statistics</Link></div><div><b>FOLLOW</b><Link href="/news">Instagram</Link><Link href="/news">X / Twitter</Link><Link href="/news">YouTube</Link></div></div></div><div className="footer-bottom"><span>© 2025 ARCHIMEDES SPORTHUB</span><span>Independent perspective. The world’s game.</span><Link href="/news">About us <ArrowRight size={13} /></Link></div></footer>
  </main>;
}
