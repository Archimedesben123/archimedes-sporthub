"use client";

import { useState } from "react";
import { Check, Copy, Link2, Send, Share2 } from "lucide-react";

export function ShareControls({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Copy this article link", window.location.href);
    }
  }
  return <div className="article-share" aria-label="Share this article">
    <span>SHARE</span>
    <button type="button" onClick={copyLink} aria-label="Copy article link">{copied ? <Check size={15} /> : <Copy size={15} />}{copied ? "Copied" : "Copy link"}</button>
    <button type="button" onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, "_blank", "noopener,noreferrer")} aria-label="Share on Facebook"><Share2 size={15} /></button>
    <button type="button" onClick={() => { window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(window.location.href)}`; }} aria-label="Share by email"><Send size={15} /></button>
    <Link2 size={14} className="share-link-icon" />
  </div>;
}
