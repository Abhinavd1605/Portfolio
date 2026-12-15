import React from "react";
import { journey } from "./journey";
import { num } from "./content";
import "@fontsource-variable/caveat/index.css";
import "./book.css";
export function Book({ chapter: i, fault }) {
  const item = journey[i],
    next = (i + 1) % 6;
  return (
    <article className="book" key={i}>
      <div className="spreadLife">
        <div className={i === 4 ? "memo long" : "memo"}>
          <small>
            Chapter {num(i + 1)} <span /> {item.stage}
          </small>
          <h1>{item.place}</h1>
          <h2>{item.title}</h2>
          <p>{item.memory}</p>

          <div className="folio">
            {item.sample && <span>Sample journal entry</span>}
            {item.link && <a href={"#" + item.link[1]}>{item.link[0]} ↗</a>}
          </div>
          {fault && <p>WebGL unavailable. Reading mode is active.</p>}
        </div>
        <figure>
          {item.photo ? (
            <img src={item.photo} alt={item.caption} />
          ) : (
            <img src={"/prints/" + i + ".jpg"} alt={item.caption} />
          )}
          <figcaption>{item.note}</figcaption>
          <div className="seal" aria-hidden="true">
            <span>ABHINAV</span>✧ {num(i + 1)} ✧<span>{item.date}</span>
          </div>
        </figure>
      </div>
      <nav className="trail" aria-label="Life timeline">
        {journey.map((j, k) => (
          <a
            key={k}
            aria-label={num(k + 1) + " " + j.stage}
            href={"#life-" + k}
            aria-current={i === k ? "step" : undefined}
          >
            <b>{num(k + 1)}</b>
            {j.stage}
          </a>
        ))}
      </nav>
      <div className="turn">
        <a href={"#life-" + ((i + 5) % 6)}>← Previous</a>
        <a href={"#life-" + next}>
          {next ? "Next · " + journey[next].stage : "Back to childhood"} →
        </a>
      </div>
    </article>
  );
}
