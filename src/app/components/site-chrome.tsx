import Link from "next/link";
import { Globe2, Search, ArrowRight } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

const navigation = [
  ["Home", "/"], ["Live Scores", "/live-scores"], ["Fixtures", "/fixtures"],
  ["Results", "/results"], ["Leagues", "/leagues"], ["News", "/news"],
  ["Transfers", "/transfers"], ["Statistics", "/statistics"],
] as const;

export function Brand() {
  return <Link href="/" className="brand" aria-label="Archimedes SportHub home"><span className="brand-mark"><span /></span><span className="brand-name">ARCHIMEDES<span>SPORTHUB</span></span></Link>;
}

export function SiteHeader({ active }: { active: string }) {
  return <><div className="sample-banner"><span className="sample-dot" /> SAMPLE EDITION <span className="banner-divider">/</span> LIVE DATA UNAVAILABLE · Scores, fixtures and stats are illustrative sample data <span className="banner-date">MONDAY, 23 DECEMBER</span></div><header className="site-header"><div className="header-inner"><Brand /><nav className="main-nav" aria-label="Main navigation">{navigation.map(([label, href]) => <Link className={active === label ? "active" : ""} aria-current={active === label ? "page" : undefined} key={href} href={href}>{label}</Link>)}</nav><div className="header-actions"><Link href="/news" aria-label="Search stories"><Search size={19} /></Link><Link href="/leagues" className="world-button"><Globe2 size={17} /><span>World</span></Link><ThemeToggle /><Link href="/live-scores" className="mobile-menu" aria-label="Live scores"><span>Scores</span></Link></div></div></header></>;
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="footer-inner"><div className="footer-brand"><Brand /><p>Football, in every dimension.</p></div><div className="footer-links"><div><b>EXPLORE</b><Link href="/live-scores">Live scores</Link><Link href="/fixtures">Fixtures</Link><Link href="/results">Results</Link><Link href="/leagues">Leagues</Link></div><div><b>THE HUB</b><Link href="/news">News & analysis</Link><Link href="/transfers">Transfer desk</Link><Link href="/statistics">Statistics</Link></div><div><b>FOLLOW</b><Link href="/news">Instagram</Link><Link href="/news">X / Twitter</Link><Link href="/news">YouTube</Link></div></div></div><div className="footer-bottom"><span>© 2025 ARCHIMEDES SPORTHUB</span><span>Independent perspective. The world’s game.</span><Link href="/news">About us <ArrowRight size={13} /></Link></div></footer>;
}

export function SiteFrame({ active, theme, children }: { active: string; theme?: string; children: React.ReactNode }) {
  return <main className={theme ? `page-theme page-theme-${theme}` : undefined}><SiteHeader active={active} /><div className="page-shell"><div className="hub-page">{children}</div></div><SiteFooter /></main>;
}
