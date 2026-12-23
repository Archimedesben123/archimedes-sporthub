"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const saved = window.localStorage.getItem("sporthub-theme") === "dark";
    document.body.classList.toggle("theme-dark", saved);
  }, []);
  function toggle() {
    const next = !document.body.classList.contains("theme-dark");
    setDark(next);
    document.body.classList.toggle("theme-dark", next);
    window.localStorage.setItem("sporthub-theme", next ? "dark" : "light");
  }
  return <button className="theme-toggle" type="button" onClick={toggle} aria-label={`Switch to ${dark ? "light" : "dark"} theme`} title={`Switch to ${dark ? "light" : "dark"} theme`}>{dark ? <Sun size={16} /> : <Moon size={16} />}<span>{dark ? "Light" : "Dark"}</span></button>;
}
