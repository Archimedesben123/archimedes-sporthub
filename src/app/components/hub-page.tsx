import Link from "next/link";
import { ArrowRight, CalendarDays, Trophy, TrendingUp, BarChart3, Newspaper, ChevronRight } from "lucide-react";
import { SiteFrame } from "./site-chrome";

type Card = { eyebrow: string; title: string; detail: string; href: string; tone?: string };
type Match = { league: string; time?: string; home: string; away: string; score?: string; date?: string };
type HubPageProps = {
  active: string;
  theme?: string;
  kicker: string;
  title: string;
  intro: string;
  cards: Card[];
  matches?: Match[];
  stat?: { label: string; value: string; note: string }[];
  table?: { heading: string; rows: string[][] };
};

export function HubPage({ active, theme, kicker, title, intro, cards, matches, stat, table }: HubPageProps) {
  const Icon = active === "Leagues" ? Trophy : active === "Transfers" ? TrendingUp : active === "Statistics" ? BarChart3 : active === "News" ? Newspaper : CalendarDays;
  return <SiteFrame active={active} theme={theme ?? active.toLowerCase().replaceAll(" ", "-")}>
    <section className="hub-hero"><div className="hub-hero-copy"><div className="hub-kicker"><Icon size={15} /> {kicker}</div><h1>{title}</h1><p>{intro}</p></div><div className="hub-edition"><span className="edition-mark">A</span><span>THE ARCHIMEDES<br />FOOTBALL EDITION</span></div></section>
    {stat && <section className="hub-stats" aria-label="Sample summary statistics">{stat.map((item) => <div className="hub-stat" key={item.label}><span>{item.label}</span><b>{item.value}</b><small>{item.note}</small></div>)}</section>}
    {matches && <section className="hub-block"><div className="hub-section-title"><div><span className="eyebrow">THE MATCH CENTRE</span><h2>{active === "Live Scores" ? "Scoreboard" : active === "Results" ? "Recent results" : "Coming up"}</h2></div><span className="sample-label">ILLUSTRATIVE SAMPLE DATA</span></div><div className="hub-match-list">{matches.map((match) => <article className="hub-match" key={`${match.league}-${match.home}`}><div className="hub-match-league"><span>{match.league}</span><small>{match.date ?? "MON · 23 DEC"}</small></div><div className="hub-match-teams"><b>{match.home}</b><span>{match.score ?? match.time}</span><b>{match.away}</b></div><span className="hub-match-status">{match.score ? "FULL TIME" : "KICK-OFF"}</span></article>)}</div><p className="hub-disclaimer">Sample match information for layout demonstration only. No live feed is connected.</p></section>}
    {table && <section className="hub-block"><div className="hub-section-title"><div><span className="eyebrow">DATA ROOM</span><h2>{table.heading}</h2></div><span className="sample-label">SAMPLE DATA</span></div><div className="hub-table-wrap"><table className="hub-table"><thead><tr>{table.rows[0].map((cell) => <th key={cell}>{cell}</th>)}</tr></thead><tbody>{table.rows.slice(1).map((row) => <tr key={row[0]}>{row.map((cell, index) => <td key={`${row[0]}-${index}`}>{cell}</td>)}</tr>)}</tbody></table></div><p className="hub-disclaimer">Illustrative figures only; this page is not connected to a live data provider.</p></section>}
    <section className="hub-block"><div className="hub-section-title"><div><span className="eyebrow">{active === "News" ? "FROM THE DESK" : "MORE FROM SPORTHUB"}</span><h2>{active === "Leagues" ? "Follow the competitions" : active === "Transfers" ? "The window, in context" : active === "Statistics" ? "Explore the numbers" : "Keep exploring"}</h2></div></div><div className="hub-cards">{cards.map((card) => <Link className="hub-card" href={card.href} key={card.title}><div className={`hub-card-art ${card.tone ?? ""}`}><span>{card.eyebrow.slice(0, 2)}</span><ArrowRight size={18} /></div><span className="eyebrow">{card.eyebrow}</span><h3>{card.title}</h3><p>{card.detail}</p><span className="hub-card-link">Explore <ChevronRight size={14} /></span></Link>)}</div></section>
    <section className="hub-callout"><div><span className="eyebrow">THE GLOBAL GAME</span><h2>Follow every angle.</h2><p>Football insight and perspective from every corner of the world.</p></div><Link className="outline-button" href={active === "News" ? "/transfers" : "/news"}>{active === "News" ? "Visit the transfer desk" : "Read the latest stories"}<ArrowRight size={15} /></Link></section>
  </SiteFrame>;
}

export const sampleScores: Match[] = [
  { league: "Premier League", home: "Manchester City", away: "Arsenal", score: "2 – 2" },
  { league: "La Liga", home: "Real Madrid", away: "Barcelona", score: "1 – 3" },
  { league: "Serie A", home: "Inter Milan", away: "AC Milan", score: "2 – 1" },
  { league: "Bundesliga", home: "Bayern Munich", away: "Borussia Dortmund", score: "3 – 1" },
];
export const sampleFixtures: Match[] = [
  { league: "Premier League", home: "Liverpool", away: "Newcastle United", time: "17:30" },
  { league: "La Liga", home: "Atlético Madrid", away: "Sevilla", time: "20:00" },
  { league: "Serie A", home: "Juventus", away: "Napoli", time: "20:45" },
  { league: "Ligue 1", home: "Marseille", away: "Monaco", time: "21:00" },
];

export const sectionCards: Record<string, Card[]> = {
  "Live Scores": [
    { eyebrow: "MATCH CENTRE", title: "The stories behind the scoreline", detail: "Key moments and match context from across the weekend.", href: "/results", tone: "blue" },
    { eyebrow: "FIXTURES", title: "What’s next on the calendar", detail: "Plan your next matchday across Europe’s major competitions.", href: "/fixtures", tone: "gold" },
    { eyebrow: "STATISTICS", title: "A closer look at the numbers", detail: "Explore illustrative player and team performance snapshots.", href: "/statistics", tone: "slate" },
  ],
  Fixtures: [
    { eyebrow: "MATCHDAY GUIDE", title: "Four games worth setting an alarm for", detail: "A quick editorial guide to the day’s standout fixtures.", href: "/news", tone: "blue" },
    { eyebrow: "LEAGUES", title: "See the full competition picture", detail: "Browse the competitions covered by SportHub.", href: "/leagues", tone: "gold" },
    { eyebrow: "RECENT RESULTS", title: "Catch up on the weekend", detail: "A sample results board, clearly separated from live data.", href: "/results", tone: "slate" },
  ],
  Results: [
    { eyebrow: "TACTICAL NOTEBOOK", title: "What the score does not tell you", detail: "How momentum and shape can change a match narrative.", href: "/news", tone: "blue" },
    { eyebrow: "LEAGUE TABLES", title: "Follow the race across Europe", detail: "Competition snapshots and league context in one place.", href: "/leagues", tone: "gold" },
    { eyebrow: "NUMBERS GAME", title: "Performance beyond the result", detail: "Illustrative player statistics and form indicators.", href: "/statistics", tone: "slate" },
  ],
  Leagues: [
    { eyebrow: "ENGLAND", title: "Premier League", detail: "Club football, a global audience and a relentless calendar.", href: "/fixtures", tone: "purple" },
    { eyebrow: "SPAIN", title: "La Liga", detail: "Technical craft, historic rivalries and modern challengers.", href: "/results", tone: "gold" },
    { eyebrow: "EUROPE", title: "Champions League", detail: "The continent’s leading clubs on the biggest stage.", href: "/news", tone: "blue" },
  ],
  News: [
    { eyebrow: "TACTICAL NOTEBOOK", title: "The press is changing. Here is why.", detail: "A closer read of the new patterns shaping elite football.", href: "/statistics", tone: "blue" },
    { eyebrow: "THE LONG READ", title: "The people behind the next generation", detail: "Inside the work that begins long before the first team.", href: "/leagues", tone: "gold" },
    { eyebrow: "THE TRANSFER DESK", title: "A window of opportunity", detail: "Reporting and context around the moves to watch.", href: "/transfers", tone: "slate" },
  ],
  Transfers: [
    { eyebrow: "SCOUTING REPORT", title: "The profiles clubs are prioritising", detail: "How squad needs and playing styles shape a shortlist.", href: "/statistics", tone: "blue" },
    { eyebrow: "MARKET WATCH", title: "A guide to the winter window", detail: "The calendar, the constraints and the questions ahead.", href: "/news", tone: "gold" },
    { eyebrow: "COMPETITIONS", title: "Where the pressure is building", detail: "Check the fixtures that could shape recruitment plans.", href: "/fixtures", tone: "slate" },
  ],
  Statistics: [
    { eyebrow: "PLAYER WATCH", title: "Finishing, chance creation and more", detail: "Sample player metrics, built for a closer look at form.", href: "/news", tone: "blue" },
    { eyebrow: "TEAM TRENDS", title: "The details inside a run of form", detail: "Compare illustrative numbers across football’s major leagues.", href: "/leagues", tone: "gold" },
    { eyebrow: "MATCH CENTRE", title: "Put the numbers in context", detail: "Explore sample scores and matchday storylines.", href: "/results", tone: "slate" },
  ],
};
