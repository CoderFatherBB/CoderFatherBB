"use client";

import ProjectPlate from "./ProjectPlate";
import SwarmLayer from "./SwarmLayer";
import { ArrowUpRight, ScanLine, AudioLines, Network, Route, Leaf, Binary } from "lucide-react";
import { useState } from "react";
import { privateProjectLabel, projects } from "@/lib/portfolio";

const areas = ["All", "Vision", "Language", "Learning"] as const;
const visuals = {
  "offline-ocr": { area: "Language", Icon: ScanLine, plate: "scan", color: "#72dcd7" },
  "reinforcement-learning": { area: "Learning", Icon: Network, plate: "policy", color: "#caa6fd" },
  "delivery-intelligence": { area: "Vision", Icon: Route, plate: "route", color: "#79b7ff" },
  "crop-doctor": { area: "Vision", Icon: Leaf, plate: "leaf", color: "#8adc89" },
  digits: { area: "Learning", Icon: Binary, plate: "tree", color: "#efa6bf" },
  "complaint-routing": { area: "Language", Icon: AudioLines, plate: "text", color: "#edb47b" },
} as const;

export default function ProjectIndex() {
  const [area, setArea] = useState<typeof areas[number]>("All");
  return <section id="projects" className="project-index">
    <header><SwarmLayer tool="Index" /><h2>Projects<span>.</span></h2><div className="index-filters" role="group" aria-label="Filter projects by research area">
      {areas.map((item) => <button key={item} aria-pressed={area === item} onClick={() => setArea(item)}>{item}</button>)}
    </div></header>
    <div aria-live="polite">{projects.filter((project) => area === "All" || visuals[project.id].area === area).map((project) => {
      const { area: topic, Icon, plate, color } = visuals[project.id];
      const content = <>
        <ProjectPlate name={plate} color={color} />
        <small><Icon color={color} size={24} strokeWidth={1.3} />{topic}</small>
        <div>
          <h4>{project.name}</h4>
          <p>{project.description}</p>
          {!project.repo && <small>{privateProjectLabel}</small>}
        </div>
      </>;
      return project.repo
        ? <a className="index-entry" key={project.id} href={project.repo}>
            <SwarmLayer tool="Link" />{content}<ArrowUpRight size={19} aria-hidden />
          </a>
        : <article className="index-entry" key={project.id}>{content}</article>;
    })}</div>
  </section>;
}
