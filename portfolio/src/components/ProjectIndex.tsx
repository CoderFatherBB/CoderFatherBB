"use client";

import ProjectPlate from "./ProjectPlate";
import SwarmLayer from "./SwarmLayer";
import { ScanLine, AudioLines, Network, Route, Leaf, Binary } from "lucide-react";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/portfolio";

const areas = ["All", "Vision", "Language", "Learning"] as const;
const entries = [
  { project: projects[1], area: "Vision", Icon: Route, plate: "route", color: "var(--aqua)" },
  { project: projects[2], area: "Language", Icon: ScanLine, plate: "scan", color: "var(--sky)" },
  { project: projects[5], area: "Vision", Icon: Leaf, plate: "leaf", color: "var(--ice)" },
  { project: projects[0], area: "Language", Icon: AudioLines, plate: "text", color: "var(--ice)" },
  { project: projects[3], area: "Learning", Icon: Network, plate: "policy", color: "var(--aqua)" },
  { project: projects[4], area: "Learning", Icon: Binary, plate: "tree", color: "var(--sky)" },
] as const;
export default function ProjectIndex() {
  const [area, setArea] = useState<typeof areas[number]>("All");
  return <section id="projects" className="project-index">
    <header><SwarmLayer tool="Index" /><h2>Projects<span>.</span></h2><div className="index-filters" role="group" aria-label="Filter projects by research area">
      {areas.map((item) => <button key={item} aria-pressed={area === item} onClick={() => setArea(item)}>{item}</button>)}
    </div></header>
    <div aria-live="polite">{entries.filter((entry) => area === "All" || entry.area === area).map(({project, area: topic, Icon, plate, color}) => (
      <a className="index-entry" key={project.repo} href={project.repo}>
        <SwarmLayer tool="Link" /><ProjectPlate name={plate} color={color} /><small><Icon size={24} strokeWidth={1.3} />{topic}</small><div><h4>{project.name}</h4><p>{project.description}</p></div><ArrowUpRight size={19} aria-hidden />
      </a>
    ))}</div>
  </section>;
}
