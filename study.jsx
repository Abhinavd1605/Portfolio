import { Plate, title as projectName } from "./Work";
import React, { useState, useRef } from "react";
import { num } from "./content";
const layers = [
  "Problem",
  "User needs",
  "Architecture",
  "Technology",
  "Interface",
  "Experience",
];
const overlays = [
  "Grid",
  "Spacing",
  "Alignment",
  "Baselines",
  "Boundaries",
  "Tokens",
  "Accessibility",
  "Relationships",
  "States",
];
export function Preview({
  p,
  live = false,
  wire = false,
  checks = [],
  cut = 100,
}) {
  const [active, set] = useState(false);
  return (
    <div
      className={"preview " + (wire ? "wire" : "")}
      style={{ "--token": p.color }}
    >
      <strong>{p.concept}</strong>
      <span>{p.description}</span>
      <hr />
      <div className="art">
        <Plate p={p} />
      </div>
      <div className="between">
        <span>
          {p.journey.split(" → ").pop()} / {p.id}
        </span>
        {live ? (
          <button aria-pressed={active} onClick={() => set(!active)}>
            {active ? "✓ " : ""}
            {p.action}
          </button>
        ) : (
          <strong>{p.action} ↗</strong>
        )}
      </div>
      {checks.length > 0 && (
        <div
          className="analysis"
          style={{ clipPath: "inset(0 " + (100 - cut) + "% 0 0)" }}
        >
          {checks.map((k) => (
            <div key={k} className={"o" + k}>
              {
                [
                  "",
                  "↔ 5%",
                  "",
                  "",
                  "",
                  p.color,
                  "Action · white on accent",
                  "Selection → Action",
                  "Default / ✓ Selected",
                ][k]
              }
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
function Engine({ p }) {
  const [level, set] = useState(5),
    [spread, expand] = useState(false),
    [xray, x] = useState(false),
    [checks, check] = useState([0, 4, 5]),
    [cut, compare] = useState(62);
  const touch = useRef(0);
  const info = [
    p.problem,
    p.human,
    p.architecture,
    p.system,
    p.solution,
    p.interaction,
  ];
  function move(i) {
    set(Math.min(5, Math.max(0, i)));
    expand(true);
    x(false);
  }
  function reset() {
    set(5);
    expand(false);
    x(false);
  }
  return (
    <div className="engine" style={{ "--accent": p.color }}>
      <div>
        <small>
          <a href="#work">← Projects</a> / {p.id} · Illustrated preview
        </small>
        <h2 className={p.title.length > 12 ? "compact" : ""}>
          {projectName(p)}
        </h2>
        <div className="projectSubtitle">
          {p.description} · {p.category}
        </div>
        <div className="row">
          <button aria-pressed={!xray} onClick={() => move(level)}>
            Depth Engine
          </button>
          <button
            aria-pressed={xray}
            onClick={() => {
              reset();
              x(true);
            }}
          >
            Design X-Ray
          </button>
        </div>
        {xray ? (
          <>
            <h3>Inspect structure</h3>
            <div className="options">
              {overlays.map((t, i) => (
                <label key={t}>
                  <input
                    type="checkbox"
                    checked={checks.includes(i)}
                    onChange={() =>
                      check(
                        checks.includes(i)
                          ? checks.filter((k) => k !== i)
                          : [...checks, i],
                      )
                    }
                  />
                  {t}
                </label>
              ))}
            </div>
            <label>
              Comparison{" "}
              <input
                type="range"
                value={cut}
                onChange={(e) => compare(+e.target.value)}
              />
            </label>
          </>
        ) : (
          <>
            <h3 aria-live="polite">
              {num(level + 1)} / {layers[level]}
            </h3>
            <p>{info[level]}</p>
            <input
              type="range"
              aria-label="Design layer"
              aria-valuetext={layers[level]}
              min="0"
              max="5"
              value={level}
              onChange={(e) => move(+e.target.value)}
            />
            <div className="row levels">
              {layers.map((t, i) => (
                <button
                  key={t}
                  title={t}
                  aria-label={num(i + 1) + " " + t}
                  aria-pressed={level === i}
                  onClick={() => move(i)}
                >
                  {num(i + 1)}
                </button>
              ))}
            </div>
            <button onClick={() => (spread ? reset() : move(0))}>
              {spread ? "Reassemble" : "Expand layers"} {spread ? "−" : "+"}
            </button>
          </>
        )}
      </div>
      <div
        className={"stage " + (spread ? "spread" : "")}
        tabIndex={0}
        role="group"
        aria-label="Layer viewer. Arrow keys, swipe or scroll to inspect."
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            move(level + (e.key === "ArrowRight" ? 1 : -1));
          }
        }}
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          let d = touch.current - e.changedTouches[0].clientX;
          if (Math.abs(d) > 40) move(level + Math.sign(d));
        }}
        onWheel={(e) => {
          if (
            spread &&
            Math.abs(e.deltaY) > 8 &&
            Date.now() - (touch.last || 0) > 300
          ) {
            move(level + Math.sign(e.deltaY));
            touch.last = Date.now();
          }
        }}
      >
        {layers.map((t, i) => (
          <div
            key={t}
            className={"sheet " + (level === i ? "selected" : "")}
            style={{ "--i": i, "--d": i - level }}
            aria-hidden={i !== level}
          >
            {i >= 4 ? (
              <Preview
                p={p}
                live={i === 5 && level === 5}
                checks={xray && i === 5 ? checks : []}
                cut={cut}
              />
            ) : (
              <div className="drawing">
                <small>
                  {num(i + 1)} / {t}
                </small>
                <h3>
                  {[p.problem, p.human, p.journey, p.concept + " / Aa 0123"][i]}
                </h3>
                {i === 3 ? (
                  <div className="swatch" style={{ background: p.color }}>
                    {p.color} · {p.action}
                  </div>
                ) : (
                  <div className="linework">
                    {i === 2
                      ? p.journey.split(" → ").map((step, j) => (
                          <React.Fragment key={step}>
                            {j > 0 && "→"}
                            <span>{step}</span>
                          </React.Fragment>
                        ))
                      : i === 0
                        ? p.journey
                        : p.solution}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
function Gallery({ p }) {
  const dialog = useRef(),
    [zoom, z] = useState(1),
    [split, s] = useState(50),
    [image, view] = useState("");
  function show(src) {
    view(src);
    z(1);
    dialog.current.showModal();
  }
  return (
    <>
      <div className="compare" onClick={() => show("")}>
        <Preview p={p} />
        <div style={{ clipPath: "inset(0 " + (100 - split) + "% 0 0)" }}>
          <Preview p={p} wire />
        </div>
      </div>
      <label>
        Wireframe ↔ Illustration
        <input type="range" value={split} onChange={(e) => s(e.target.value)} />
      </label>
      <button onClick={() => show("")}>Open interface ↗</button>
      {p.gallery.map((src, i) => (
        <button key={src} onClick={() => show(src)}>
          Gallery {i + 1}
        </button>
      ))}
      <dialog ref={dialog} className="zoom" aria-label="Image viewer">
        <div className="row">
          <button
            aria-label="Zoom out"
            onClick={() => z(Math.max(1, zoom - 0.5))}
          >
            −
          </button>
          {zoom}×
          <button
            aria-label="Zoom in"
            onClick={() => z(Math.min(4, zoom + 0.5))}
          >
            +
          </button>
          <button onClick={() => dialog.current.close()}>Close</button>
        </div>
        <div className="pan">
          <div style={{ width: zoom * 100 + "%" }}>
            {image ? (
              <img src={image} alt={p.description} />
            ) : (
              <Preview p={p} />
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
export function Study({ p, next, essential, toggle }) {
  const sections = [
    ["What I built", p.outcome],
    ["The problem", p.problem],
    ["User needs", p.human],
    ["How it works", p.architecture],
    ["Technology", p.system],
    ["User flow", p.journey],
    [
      "Interface study",
      p.solution +
        " The wireframe and color view are illustrations created for this portfolio.",
    ],
    ["Interactive preview", p.interaction],
  ];
  return (
    <>
      <Engine p={p} />
      <a className="readNotes" href={"#project-" + p.id + "/part0"}>
        Read the case study ↓
      </a>
      <article className="story">
        <small>
          {p.sample ? "Fictional sample / " : ""}
          {p.category}
        </small>
        <h2>
          {p.concept} <i>— {p.description}</i>
        </h2>
        <p>
          {p.year} {p.repo && <a href={p.repo}> · View source on GitHub ↗</a>}
        </p>
        {p.hero && <img src={p.hero} alt={p.description} />}
        <div className="row">
          <select
            aria-label="Jump to section"
            value=""
            onChange={(e) => (location.hash = e.target.value)}
          >
            <option disabled value="">
              Jump to section
            </option>
            {sections.map(([t], i) => (
              <option key={t} value={"project-" + p.id + "/part" + i}>
                {t}
              </option>
            ))}
          </select>
          <button onClick={toggle}>
            {essential ? "Immersive" : "Reading"} mode
          </button>
          <a href={"#project-" + p.id}>Project permalink ↗</a>
        </div>
        {sections.map(([title, copy], i) => (
          <div className="part" id={"part" + i} key={title}>
            <h3>
              {num(i + 1)}　{title}
            </h3>
            <div>
              {copy}
              {i === 6 && <Gallery p={p} />}
              {i === 7 && <Preview p={p} live />}
            </div>
          </div>
        ))}
        <div className="between">
          <a href="#work">← Selected work</a>
          <a href={"#project-" + next.id}>Next · {projectName(next)} →</a>
        </div>
      </article>
    </>
  );
}
