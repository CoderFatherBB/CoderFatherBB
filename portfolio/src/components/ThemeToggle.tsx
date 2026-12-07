"use client";

import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  function toggle() {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("portfolio-theme", next); } catch { /* Storage is optional. */ }
  }
  return <button className="theme-toggle" type="button" onClick={toggle} aria-label="Switch between light and dark theme" title="Switch theme">
    <Moon className="theme-moon" size={18} aria-hidden /><Sun className="theme-sun" size={18} aria-hidden />
  </button>;
}
