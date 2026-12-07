"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/portfolio";

const areas = ["All", "Vision", "Language", "Learning"] as const;
const entries = [
  { project: projects[1], area: "Vision" },
  { project: projects[2], area: "Language" },
  { project: projects[5], area: "Vision" },
  { project: projects[0], area: "Language" },
  { project: projects[3], area: "Learning" },
  { project: projects[4], area: "Learning" },
];
export default function ProjectIndex() {
  const [area, setArea] = useState<typeof areas[number]>("All");
  return <section id="projects" className="project-index">
    <header><h3>Project index</h3><div className="index-filters" role="group" aria-label="Filter projects by research area">
      {areas.map((item) => <button key={item} aria-pressed={area === item} onClick={() => setArea(item)}>{item}</button>)}
    </div></header>
    <div aria-live="polite">{entries.filter((entry) => area === "All" || entry.area === area).map(({project, area: topic}) => (
      <a className="index-entry" key={project.repo} href={project.repo}>
        <small>{topic}</small><div><h4>{project.name}</h4><p>{project.description}</p></div><ArrowUpRight size={19} aria-hidden />
      </a>
    ))}</div>
  </section>;
}
