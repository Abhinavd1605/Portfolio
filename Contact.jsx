import React, { useRef, useState } from "react";
import { person } from "./content";
import "./contact.css";

const profiles = [
  ["LinkedIn", "Professional profile", "↗"],
  ["GitHub", "Code and projects", "↗"],
  ["Résumé", "Download PDF", "↓"],
];

export function Contact() {
  const [copyStatus, setCopyStatus] = useState("");
  const emailLink = useRef(null);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopyStatus("Email address copied.");
    } catch {
      emailLink.current.focus();
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(emailLink.current);
      selection?.removeAllRanges();
      selection?.addRange(range);
      setCopyStatus("Email address selected for copying.");
    }
  }

  return (
    <section
      id="contact"
      className="contact-page"
      aria-labelledby="contact-title"
    >
      <div className="contact-layout">
        <div className="contact-intro">
          <span className="contact-eyebrow">Contact</span>
          <h1 id="contact-title">
            Let’s <i>talk.</i>
          </h1>
          <p className="contact-name">{person.name}</p>
          <p className="contact-role">
            {person.title} at {person.company}
          </p>
          <div className="contact-email">
            <a ref={emailLink} href={`mailto:${person.email}`}>
              {person.email}
            </a>
            <div className="contact-actions">
              <a className="contact-send" href={`mailto:${person.email}`}>
                Send an email <span aria-hidden="true">↗</span>
              </a>
              <button type="button" onClick={copyEmail}>
                Copy address
              </button>
            </div>
            <p className="contact-status" role="status">
              {copyStatus}
            </p>
          </div>
        </div>
        <figure className="contact-postcard">
          <img
            src="/prints/5.jpg"
            alt="Illustration of the Quantrium chapter in the 3D journey"
            width="1080"
            height="1000"
          />
          <figcaption>From Kanigiri to Quantrium</figcaption>
        </figure>
      </div>
      <div className="contact-links">
        {profiles.map(([label, description, arrow]) => (
          <a
            key={label}
            href={person.links[label]}
            download={label === "Résumé"}
          >
            <strong>{label}</strong>
            <span>{description}</span>
            <span className="contact-arrow" aria-hidden="true">
              {arrow}
            </span>
          </a>
        ))}
      </div>
      <a className="contact-return" href="#island-0">
        ← Back to Kanigiri
      </a>
    </section>
  );
}
