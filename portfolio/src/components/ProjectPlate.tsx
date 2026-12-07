import type { CSSProperties } from "react";

const diagrams = {
  route: ["       +-----o", " o-----+     |", " |     o-----+", " +-----------@"],
  scan: ["  +--     --+", "    Aa / 07  ", "  ===========", "  +--     --+"],
  leaf: ["      _.--/ ", "  _.-' .-'/ ", " (  .-'  /  ", "  \\/__.-'   "],
  text: [" > refund     ", "   +-- card   ", "   +-- loan   ", "   '-- fee    "],
  policy: [" S > > #    ", " # # v #    ", " . . > v    ", " # . # G    "],
  tree: ["      [x]    ", "     /   \\   ", "   [a]   [b] ", "   / \\   / \\ "],
} as const;

export type PlateName = keyof typeof diagrams;
export default function ProjectPlate({ name, color }: { name: PlateName; color: string }) {
  return <div className="project-plate" style={{ "--plate-accent": color } as CSSProperties} aria-hidden="true">
    <pre>{diagrams[name].join("\n")}</pre>
  </div>;
}
