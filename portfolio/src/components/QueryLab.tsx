"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowRight, ChevronDown, Code2, Play, RotateCcw } from "lucide-react";

const queries = [
  {
    question: "How many deliveries did we make each day?",
    field: "day",
    aggregate: "COUNT(*)",
    unit: "deliveries",
  },
  {
    question: "Which zone had the most deliveries?",
    field: "zone",
    aggregate: "COUNT(*)",
    unit: "deliveries",
  },
  {
    question: "What was the average delivery time by zone?",
    field: "zone",
    aggregate: "ROUND(AVG(minutes), 1)",
    unit: "minutes",
  },
] as const;

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const zones = ["North", "Central", "South"];
const volumes = [[7, 6, 5], [10, 8, 6], [9, 7, 5], [14, 11, 6], [12, 9, 6]];
const deliveries = days.flatMap((day, dayIndex) =>
  zones.flatMap((zone, zoneIndex) =>
    Array.from({ length: volumes[dayIndex][zoneIndex] }, (_, index) => ({
      day,
      day_order: dayIndex,
      zone,
      minutes: 15 + zoneIndex * 5 + (index * 7 + dayIndex) % 13,
    })),
  ),
);

const agents = [
  { name: "Schema", action: "Locating fields", output: "Fields found", tone: "mint" },
  { name: "Query", action: "Assembling SQL", output: "Query grouped", tone: "lavender" },
  { name: "Chart", action: "Plotting results", output: "Chart drawn", tone: "peach" },
] as const;

function SignalFigure() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const draw = () => {
      const { width, height } = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.scale(ratio, ratio);

      const size = Math.min(width / 3.8, height / 3.05);
      const points = [];
      for (let ring = 0; ring < 136; ring++) {
        const angle = ring * Math.PI * 2 / 136;
        for (let spoke = 0; spoke < 38; spoke++) {
          const phase = spoke * Math.PI * 2 / 38;
          const twist = 2 * angle + phase;
          const radius = 1.13 + 0.36 * Math.cos(phase) + 0.12 * Math.cos(twist);
          const x = radius * Math.cos(angle);
          const y = radius * Math.sin(angle);
          const z = 0.44 * Math.sin(phase) + 0.29 * Math.sin(2 * angle);
          const tiltedY = y * 0.52 - z * 0.85;
          const depth = y * 0.85 + z * 0.52;
          const perspective = 4.7 / (4.7 - depth);
          points.push({
            x: width / 2 + (x * 0.94 + tiltedY * 0.34) * size * perspective,
            y: height * 0.46 + (tiltedY * 0.94 - x * 0.34) * size * perspective,
            depth,
          });
        }
      }
      points.sort((a, b) => a.depth - b.depth);
      for (const point of points) {
        const intensity = Math.min(1, Math.max(0.18, 0.55 + point.depth * 0.27));
        context.fillStyle = `rgba(${point.depth > 0.55 ? "227,255,151" : "189,168,255"},${intensity})`;
        const dot = point.depth > 0.55 ? 1.7 : 1.2;
        context.fillRect(point.x, point.y, dot, dot);
      }
    };

    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  return <canvas ref={ref} className="signal-figure" aria-hidden="true" />;
}

export default function QueryLab() {
  const [selection, setSelection] = useState(0);
  const [stage, setStage] = useState(-1);
  const [view, setView] = useState<"chart" | "sql">("chart");
  const running = stage >= 0 && stage < agents.length;
  const finished = stage === agents.length;
  const query = queries[selection];
  const results = (query.field === "day" ? days : zones).map((label) => {
    const group = deliveries.filter((delivery) => delivery[query.field] === label);
    const order = Math.min(...group.map((delivery) => delivery.day_order));
    const value = query.unit === "minutes"
      ? Math.round(group.reduce((sum, delivery) => sum + delivery.minutes, 0) / group.length * 10) / 10
      : group.length;
    return { label, value, order };
  });
  const orderedResults = query.field === "zone"
    ? [...results].sort((a, b) => b.value - a.value || a.label.localeCompare(b.label))
    : [...results].sort((a, b) => a.order - b.order);
  const highest = Math.max(...results.map(({ value }) => value));

  useEffect(() => {
    if (!running) return;
    const timeout = window.setTimeout(() => setStage(stage + 1), 720);
    const skip = (event: KeyboardEvent) => {
      if (event.key === "Escape") setStage(agents.length);
    };
    window.addEventListener("keydown", skip);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("keydown", skip);
    };
  }, [running, stage]);

  function runQuery() {
    if (running) return;
    setView("chart");
    setStage(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? agents.length : 0);
  }

  return (
    <section id="lab" className="query-lab" aria-labelledby="lab-heading">
      <div className="lab-top">
        <div><span className="lab-lamp" /><h2 id="lab-heading">The Query Lab</h2></div>
        <span>Text → SQL → Chart</span>
      </div>

      <div className="lab-display">
        {!finished && (
          <div className="signal-stage" data-running={running} aria-hidden="true">
            <SignalFigure />
            <span className="lab-coordinate">DELIVERY DATA / SAMPLE</span>
            <ArrowDownRight className="lab-coordinate-icon" size={19} />
            <span className="lab-axis">INPUT <i /> OUTPUT</span>
            {running && agents.map((agent, index) => (
              <div key={agent.name} className={`swarm-agent swarm-${agent.tone}`} data-active={stage === index}>
                <svg viewBox="0 0 18 20" width="18" height="20"><path d="M2 1.5 16 11l-6 .8-2.8 5.9Z" fill="currentColor" stroke="#171621" /></svg>
                <span>{agent.name}</span>
              </div>
            ))}
            {running && (
              <div className="swarm-output">
                {agents.map((agent, index) => (
                  <div key={agent.name} data-ready={stage >= index}>
                    <span>{agent.name}</span>
                    <strong>{agent.output}</strong>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        {finished && (
          <div className="lab-result">
            <div className="lab-result-top">
              <span>QUERY COMPLETE</span>
              <div role="group" aria-label="Output view">
                <button type="button" aria-pressed={view === "chart"} onClick={() => setView("chart")}>Chart</button>
                <button type="button" aria-pressed={view === "sql"} onClick={() => setView("sql")}><Code2 size={13} aria-hidden /> SQL</button>
              </div>
            </div>
            {view === "chart" ? (
              <div className="lab-bars" role="group" aria-label={query.question + " Sample results in " + query.unit}>
                <p>{query.unit} / {query.field}</p>
                {orderedResults.map(({ label, value }) => (
                  <div key={label}><span>{label}</span><i style={{ width: `${value / highest * 100}%` }} /><strong>{value}</strong></div>
                ))}
              </div>
            ) : (
              <div className="lab-code">
                <p>Schema: deliveries (day, day_order, zone, minutes)</p>
                <pre><code>{`SELECT ${query.field}, ${query.aggregate} AS result\nFROM deliveries\nGROUP BY ${query.field}${query.field === "zone" ? "\nORDER BY result DESC, zone" : "\nORDER BY MIN(day_order)"};`}</code></pre>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="lab-controls">
        <div className="lab-progress" aria-live="polite">
          {running ? agents[stage].action : finished ? "Sample results ready" : "Scripted demo · synthetic data"}
          {running && <button type="button" onClick={() => setStage(agents.length)}>Skip animation</button>}
        </div>
        <div className="lab-input">
          <label>
            <span className="sr-only">Sample question</span>
            <select value={selection} onChange={(event) => { setSelection(Number(event.target.value)); setStage(-1); }}>
              {queries.map(({ question }, index) => <option value={index} key={question}>{question}</option>)}
            </select>
            <ChevronDown size={15} aria-hidden />
          </label>
          <button className="lab-run" type="button" onClick={runQuery} aria-disabled={running} aria-label={finished ? "Run query again" : "Run query"}>
            {finished ? <RotateCcw size={14} aria-hidden /> : <Play size={14} fill="currentColor" aria-hidden />}
            <span>{finished ? "Replay" : "Run"}</span>
          </button>
        </div>
      </div>
      <a className="lab-caption" href="#case-study">Inspired by my work at Persistent Systems <ArrowRight size={14} aria-hidden /></a>
    </section>
  );
}
