import type { CSSProperties } from "react";

const diagrams = {
  route: ["       +-----o", " S-----+     |", " |     o-----+", " +-----------E"],
  scan: ["  +--     --+", "    Aa / 07  ", "  ===========", "  +--     --+"],
  leaf: ["      _.--/ ", "  _.-' .-'/ ", " (  .-'  /  ", "  \\/__.-'   "],
  text: [" > refund     ", "   +-- card   ", "   +-- loan   ", "   '-- fee    "],
  policy: [" S > > #    ", " # # v #    ", " . . > v    ", " # . # G    "],
  tree: ["      [x]    ", "     /   \\   ", "   [a]   [b] ", "   / \\   / \\ "],
} as const;

export type PlateName = keyof typeof diagrams;
export default function ProjectPlate({ name, color }: { name: PlateName; color: string }) {
  return <div className="project-plate" style={{ "--plate-accent": color } as CSSProperties} aria-hidden="true">
    <pre>{diagrams[name].join("\n").split(/([SEG])/g).map((part, i) => <span key={i} style={{color: part === "S" ? "#71e3a7" : part === "E" ? "#ff837f" : part === "G" ? "#ffe29a" : undefined}}>{part}</span>)}</pre>
  </div>;
}
