import React, { useRef } from "react";
import { projects, num } from "./content";

export const title = (p) => (p.title.startsWith("[") ? p.concept : p.title);
const series = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
export function Plate({ p }) {
  const k = (Number(p.id) - 1) % 6;
  const paper = "#ffefcb";
  return (
    <svg viewBox="0 0 400 190" aria-hidden="true" className="plate">
      <rect width="400" height="190" fill="var(--token)" />
      <g fill="none" stroke={paper} strokeWidth="1.3">
        {k === 0 && (
          <>
            {series(86, (i) => {
              let x = 11 + i * 4.45,
                h =
                  5 +
                  Math.abs(
                    Math.sin(i * 0.29) *
                      Math.cos(i * 0.088) *
                      Math.sin(i * 0.95),
                  ) *
                    78;
              return (
                <path
                  key={i}
                  d={"M" + x + " " + (95 - h) + "v" + 2 * h}
                  strokeWidth="2.1"
                />
              );
            })}
            <circle cx="200" cy="95" r="72" />
            <circle cx="200" cy="95" r="79" />
          </>
        )}
        {k === 1 &&
          series(24, (i) => (
            <rect
              key={i}
              x={45 + i * 3}
              y={20 + i * 1.15}
              width={310 - i * 6}
              height={150 - i * 2.3}
              rx={i * 1.9}
              transform={"rotate(" + (i - 11) * 1.55 + " 200 95)"}
            />
          ))}
        {k === 2 &&
          series(11, (i) => (
            <g key={i}>
              <path
                d={
                  "M0 " +
                  (15 + i * 16) +
                  "H" +
                  (66 + i * 10) +
                  "l82 -65H400M0 " +
                  (15 + i * 16) +
                  "H" +
                  (126 + i * 9) +
                  "l71 63H400"
                }
              />
              <circle cx={126 + i * 9} cy={15 + i * 16} r="4" fill={paper} />
            </g>
          ))}
        {k === 3 &&
          series(32, (i) => (
            <path
              key={i}
              d={
                "M-20 " +
                (30 + i * 5) +
                "Q78 " +
                (-98 + i * 11) +
                " 187 " +
                (64 + i * 4) +
                "T421 " +
                (21 + i * 5)
              }
            />
          ))}
        {k === 4 &&
          series(25, (i) => (
            <path
              key={i}
              transform={"rotate(" + (i * 3 - 36) + " 200 151)"}
              d="M200 151Q167 120 105 134V28Q160 17 200 49Q239 17 295 28V134Q238 120 200 151V49"
            />
          ))}
        {k === 5 &&
          series(46, (i) => (
            <ellipse
              key={i}
              cx="200"
              cy="95"
              rx="148"
              ry="50"
              transform={"rotate(" + i * 3.91 + " 200 95)"}
            />
          ))}
      </g>
    </svg>
  );
}
export function ProjectList({ close }) {
  return (
    <div className="projectList">
      {projects.map((p) => (
        <a
          key={p.id}
          href={"#project-" + p.id}
          onClick={close}
          style={{ "--token": p.color }}
        >
          <span className="volume">{p.id}</span>
          <div className="thumb">
            {p.thumbnail ? <img alt="" src={p.thumbnail} /> : <Plate p={p} />}
          </div>
          <div>
            <strong>{title(p)}</strong>
            <span>
              {p.category}
              {p.sample ? " · Sample" : ""}
            </span>
          </div>
          <span className="arrow">↗</span>
        </a>
      ))}
    </div>
  );
}
export function ProjectShelf() {
  const ref = useRef();
  const close = () => ref.current.close();
  return (
    <>
      <button
        className="workTrigger"
        onClick={() => ref.current.showModal()}
        aria-haspopup="dialog"
      >
        <svg
          width="19"
          height="18"
          viewBox="0 0 22 19"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden
        >
          <path d="M2 16V3q4-2 9 1 4-3 9-1v13q-5-2-9 1-5-3-9-1ZM11 4v13" />
        </svg>
        Projects
      </button>
      <dialog
        className="shelf"
        ref={ref}
        aria-label="Projects"
        onClick={(e) => {
          if (e.target === ref.current) close();
        }}
      >
        <div>
          <div className="between">
            <small>Project journal · {num(projects.length)} studies</small>
            <button aria-label="Close projects" onClick={close}>
              ×
            </button>
          </div>
          <ProjectList close={close} />
          <a className="allWork" onClick={close} href="#work">
            View full index →
          </a>
        </div>
      </dialog>
    </>
  );
}
