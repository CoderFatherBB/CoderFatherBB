"use client";

import { useEffect, useState } from "react";
import { experiences } from "@/lib/portfolio";

function workedMonths(today: Date) {
  const months = new Set<number>();
  const current = today.getFullYear() * 12 + today.getMonth();
  for (const role of experiences) {
    const [year, month] = role.start.split("-").map(Number);
    const [endYear, endMonth] = role.end?.split("-").map(Number) ?? [];
    const through = role.end ? endYear * 12 + endMonth : current;
    for (let m = year * 12 + month - 1; m < Math.min(through, current); m++) months.add(m);
  }
  return months.size;
}

export default function ExperienceCount() {
  const [months, setMonths] = useState<number | null>(null);
  useEffect(() => {
    const update = () => setMonths(workedMonths(new Date()));
    update();
    const timer = window.setInterval(update, 60000);
    return () => clearInterval(timer);
  }, []);
  if (months === null) return null;
  const years = Math.floor(months / 12), remainder = months % 12;
  return <p className="experience-count"><strong>{years} {years === 1 ? "year" : "years"} · {remainder} {remainder === 1 ? "month" : "months"}</strong> of professional experience, including research and internships.</p>;
}
