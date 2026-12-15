import { Contact } from "./Contact";
import { ProjectShelf, ProjectList, title } from "./Work";
import React, { useState as state, useEffect as effect, useRef } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/manrope/index.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import { person as me, projects, principles, num } from "./content";
import { Study } from "./study";
import "./style.css";
import "@fontsource-variable/fraunces/index.css";
import "./coast.css";
function About() {
  const [n, set] = state(0);
  return (
    <section id="about">
      <small>Abhinav / About</small>
      <div className="identity">
        <h2>{me.name}</h2>
        <h3>
          {me.title} · {me.company}
        </h3>
        <p>{me.introduction}</p>
        <p>{me.bio}</p>
        <div className="row">
          {Object.entries(me.links).map(([name, url]) => (
            <a key={name} download={name === "Résumé"} href={url}>
              {name === "Résumé" ? "Download résumé ↓" : name + " ↗"}
            </a>
          ))}
        </div>
      </div>
      <div className="split">
        <div>
          <h2>
            Technical <i>skills.</i>
          </h2>
          <h3>{principles[n][0]}</h3>
          <p aria-live="polite">{principles[n][1]}</p>
        </div>
        <div className="network">
          <svg viewBox="0 0 100 100" aria-hidden>
            {principles.map((_, i) =>
              principles
                .slice(i + 1)
                .map((_, j) => (
                  <line
                    key={i + "-" + j}
                    {...point(i, 1)}
                    {...point(i + j + 1, 2)}
                    stroke={i === n || i + j + 1 === n ? "#ffbf80" : "#838ba2"}
                    strokeWidth=".17"
                  />
                )),
            )}
          </svg>
          {principles.map(([t], i) => (
            <button
              key={t}
              style={{ left: point(i, 1).x1 + "%", top: point(i, 1).y1 + "%" }}
              aria-label={num(i + 1) + " " + t}
              aria-pressed={n === i}
              onClick={() => set(i)}
            >
              {num(i + 1)}
            </button>
          ))}
        </div>
      </div>
      <div className="split career">
        <div>
          <small>Recognition / 2025</small>
          <h3>{me.award}</h3>
        </div>
        <div>
          <h3>Education & experience</h3>
          {me.jobs.map((j) => (
            <details key={j.role + j.date}>
              <summary>
                {j.date} — {j.role}
              </summary>
              <p>
                {j.company} · {j.description}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
function point(i, n) {
  return {
    ["x" + n]: 50 + 38 * Math.sin((i * Math.PI) / 3 + 0.28),
    ["y" + n]: 50 + 38 * Math.cos((i * Math.PI) / 3 + 0.28),
  };
}
import { journey } from "./journey";
import { Book } from "./Book";
const places = journey.map((j) => j.place);
const labels = journey.map((j) => j.stage);
const ids = ["home", "work", "anatomy", null, "about", "contact"];
function Scene({ chapter, fail, paused, wide, alt }) {
  const ref = useRef(),
    world = useRef(),
    index = useRef(chapter);
  index.current = chapter;
  effect(() => {
    if (alt !== undefined) world.current?.alternate(alt);
  }, [alt]);
  effect(() => {
    let live = true;
    import("./world")
      .then(({ mount }) => {
        if (live) {
          world.current = mount(ref.current, index.current);
          world.current.travel(index.current);
          if (ref.current.dataset.wide === "true") world.current.overview();
        }
      })
      .catch((e) => {
        console.error(e);
        fail();
      });
    return () => {
      live = false;
      world.current?.dispose();
    };
  }, []);
  effect(() => {
    if (wide) world.current?.overview();
    else world.current?.travel(chapter);
  }, [chapter, wide]);
  return (
    <canvas
      id="space"
      data-wide={wide}
      ref={ref}
      hidden={paused}
      aria-hidden
      onWebGLContextLost={fail}
    />
  );
}
import "./work.css";
function App() {
  const [alt, changeView] = state(false);
  const [chapter, set] = state(0),
    [menu, open] = state(false),
    [page, read] = state(false),
    [project, select] = state(0),
    [query, search] = state(""),
    [fault, error] = state(false);
  const [essential, mode] = state(
    () =>
      localStorage.mode === "essential" ||
      (!localStorage.mode &&
        matchMedia("(prefers-reduced-motion:reduce)").matches),
  );
  const [wide, overview] = state(false);
  const [entry, showEntry] = state(false);
  const lastPlace = useRef(0);
  const isWork = page && !entry && (chapter === 1 || chapter === 2);
  const dialog = useRef(),
    panel = useRef();
  const travel = (i) => (location.hash = "island-" + ((i + 6) % 6));
  function toggle() {
    if (entry) {
      localStorage.mode = "immersive";
      mode(false);
      travel(chapter);
      return;
    }
    localStorage.mode = essential ? "immersive" : "essential";
    mode(!essential);
  }
  effect(() => {
    function route() {
      changeView(false);
      overview(false);
      if (/^#lab(?:-|$)/.test(location.hash))
        history.replaceState(null, "", "#island-0");
      let [hash, part] = location.hash.slice(1).split("/"),
        island = /^island-[0-5]$/.test(hash);
      let p = projects.findIndex((p) => hash === "project-" + p.id);
      if (hash.startsWith("part")) {
        document.getElementById(hash)?.scrollIntoView();
        return;
      }
      const life = /^life-[0-5]$/.test(hash) || hash === "home";
      showEntry(life);
      let i = life
        ? hash === "home"
          ? 0
          : +hash.slice(-1)
        : island
          ? +hash.slice(-1)
          : p >= 0
            ? 2
            : ids.indexOf(hash);
      if (p >= 0) select(p);
      if (island || life) lastPlace.current = i;
      set(Math.max(0, i));
      read(!island && i >= 0);
      open(false);
      requestAnimationFrame(() => {
        if (part && p >= 0 && /^part\d+$/.test(part))
          document
            .getElementById(part)
            ?.scrollIntoView({ behavior: "instant" });
        else panel.current?.scrollTo({ top: 0, behavior: "instant" });
        panel.current?.focus({ preventScroll: true });
      });
    }
    function keys(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open(true);
      }
      if (dialog.current.open || document.querySelector("dialog[open]")) return;
      if (e.key === "Escape" && page)
        travel(isWork ? lastPlace.current : chapter);
      if (entry || (!page && essential)) {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight")
          location.hash =
            "life-" + ((chapter + (e.key === "ArrowLeft" ? 5 : 1)) % 6);
        return;
      }
      if (page) return;
      if (e.key === "ArrowLeft") travel(chapter - 1);
      if (e.key === "ArrowRight") travel(chapter + 1);
    }
    window.addEventListener("hashchange", route);
    window.addEventListener("keydown", keys);
    route();
    return () => {
      window.removeEventListener("hashchange", route);
      window.removeEventListener("keydown", keys);
    };
  }, [chapter, page, essential, entry]);
  effect(() => {
    if (menu) {
      search("");
      dialog.current.showModal();
      dialog.current.querySelector("input").focus();
    } else dialog.current.close();
  }, [menu]);
  effect(() => {
    document.documentElement.classList.toggle("essential", essential);
  }, [essential]);
  const results = [
    ...projects.map((p) => [title(p) + " / " + p.category, "project-" + p.id]),
  ].filter(([t]) => t.toLowerCase().includes(query.toLowerCase()));
  return (
    <>
      {!essential && !fault && !page && !entry && (
        <Scene
          chapter={chapter}
          paused={page}
          alt={alt}
          wide={wide}
          fail={() => {
            error(true);
            mode(true);
          }}
        />
      )}
      <header
        className={
          entry || isWork || (page && chapter === 5) || (!page && essential)
            ? "paperHead"
            : page
              ? "solid"
              : ""
        }
      >
        <a className="brand" href="#island-0">
          <svg
            viewBox="0 0 48 38"
            width="44"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
          >
            <path d="M2 28 17 9l7 9L33 6l13 22M7 29l10-12 7 9 9-12 9 15M4 33q10-4 20 0t20 0" />
            <circle cx="7" cy="7" r="3" fill="currentColor" />
          </svg>
          Abhinav
        </a>
        <div className="row">
          {page ? (
            <a
              href={"#island-" + (isWork ? lastPlace.current : chapter)}
              onClick={() => {
                if (entry && essential && !fault) toggle();
              }}
              className="back"
            >
              {entry ? "← 3D world" : "← My journey"}
            </a>
          ) : (
            <button className="switch" onClick={toggle} disabled={fault}>
              {entry || essential ? "3D world" : "Reading mode"}
            </button>
          )}
          <ProjectShelf />
          <button
            aria-label="Chapters"
            className="chapters"
            onClick={() => open(true)}
          >
            Chapters <span>☰</span>
          </button>
        </div>
      </header>
      {entry || (!page && essential) ? (
        <main className="reader" tabIndex={-1} ref={panel}>
          <Book chapter={chapter} fault={fault} />
        </main>
      ) : !page ? (
        <main className={"vista " + (wide ? "wideView" : "")}>
          {!essential &&
            places.map((place, i) => (
              <a
                onClick={() => overview(false)}
                key={i}
                hidden
                data-site={i}
                className="pin"
                href={"#island-" + i}
                title={place + " · " + labels[i]}
                aria-label={num(i + 1) + " Fly to " + place}
              >
                {num(i + 1)}
                <span>{wide ? (i === 1 ? "School" : place) : labels[i]}</span>
              </a>
            ))}
          {wide && (
            <svg className="routeLine" aria-hidden="true">
              <polyline />
            </svg>
          )}
          <button
            className="survey"
            aria-pressed={wide}
            onClick={() => {
              changeView(false);
              overview(!wide);
            }}
          >
            {wide ? "↙ Return to chapter" : "⤢ Route overview"}
          </button>
          {!wide && (chapter === 2 || chapter === 4) && (
            <button
              className="survey otherView"
              onClick={() => changeView(!alt)}
            >
              {chapter === 2
                ? alt
                  ? "Temple from the bridge"
                  : "View the barrage"
                : alt
                  ? "Courtyard view"
                  : "Campus from above"}
            </button>
          )}
          <div className="caption" key={chapter}>
            <small>
              Chapter {num(chapter + 1)} <u /> {labels[chapter]}
            </small>
            <h1>{wide ? "My journey" : places[chapter]}</h1>
            <p className="subline">
              {
                [
                  "D Chaitanya Abhinav Reddy · My childhood in Andhra Pradesh",
                  "Sri Chaitanya · Through Class 10",
                  "Kanaka Durga Temple · Intermediate",
                  "Marina Beach · BTech years",
                  "BTech CSE · IIITDM Kancheepuram · 2022–2026",
                  "Software Development Engineer · quantrium.ai",
                ][chapter]
              }
            </p>
            <a className="enter" href={"#life-" + chapter}>
              Read this chapter <span>↗</span>
            </a>
          </div>
          <div className="journey">
            <button
              aria-label="Previous chapter"
              onClick={() => travel(chapter - 1)}
            >
              ←
            </button>
            <div className="ticks">
              {places.map((t, i) => (
                <button
                  key={i}
                  title={t + " · " + labels[i]}
                  aria-label={t + " " + labels[i]}
                  aria-current={i === chapter ? "location" : undefined}
                  onClick={() => travel(i)}
                >
                  <span />
                </button>
              ))}
            </div>
            <button
              aria-label="Next chapter"
              onClick={() => travel(chapter + 1)}
            >
              →
            </button>
          </div>
          {!essential && (
            <div className="hint">
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                stroke="currentColor"
                fill="none"
                strokeWidth="1.4"
              >
                <circle cx="12" cy="12" r="5" />
                <ellipse
                  cx="12"
                  cy="12"
                  rx="11"
                  ry="4"
                  transform="rotate(-32 12 12)"
                />
              </svg>
              {wide
                ? "Choose a numbered stop"
                : "Drag to explore · Scroll to zoom"}
            </div>
          )}
        </main>
      ) : (
        <main
          className={isWork ? "journal works" : "journal"}
          ref={panel}
          tabIndex={-1}
        >
          {chapter === 1 && (
            <section className="catalog">
              <small>Abhinav / Project journal</small>
              <h2>
                Selected <i>work.</i>
              </h2>
              <ProjectList />
            </section>
          )}
          {chapter === 2 && (
            <section id="anatomy">
              <Study
                key={project}
                p={projects[project]}
                next={projects[(project + 1) % projects.length]}
                {...{ essential, toggle }}
              />
            </section>
          )}
          {chapter === 4 && <About />}
          {chapter === 5 && <Contact />}
        </main>
      )}
      <dialog
        className="atlas"
        ref={dialog}
        aria-label="Chapters"
        onClose={() => open(false)}
      >
        <div className="between">
          <h3>Chapters</h3>
          <button aria-label="Close" onClick={() => open(false)}>
            ×
          </button>
        </div>
        <input
          type="search"
          placeholder="Find a chapter or project"
          aria-label="Search destinations"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
        {places.map(
          (t, i) =>
            (t + labels[i]).toLowerCase().includes(query.toLowerCase()) && (
              <div key={i} className="destination">
                <a onClick={() => open(false)} href={"#island-" + i}>
                  {num(i + 1)}　{t}
                </a>
                <a onClick={() => open(false)} href={"#life-" + i}>
                  {labels[i]} ↗
                </a>
              </div>
            ),
        )}
        <div className="shortcuts">
          {[
            ["Projects", "work"],
            ["About", "about"],
            ["Contact", "contact"],
          ]
            .filter(([t]) => t.toLowerCase().includes(query.toLowerCase()))
            .map(([t, id]) => (
              <a key={id} href={"#" + id} onClick={() => open(false)}>
                {t}
              </a>
            ))}
        </div>
        {query &&
          results.map(([t, id]) => (
            <a key={id} onClick={() => open(false)} href={"#" + id}>
              {t} ↗
            </a>
          ))}
        <button
          onClick={() => {
            toggle();
            open(false);
          }}
          disabled={fault}
        >
          {entry || essential ? "3D world" : "Reading mode"}
        </button>
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
