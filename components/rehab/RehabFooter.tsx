"use client";

import { useState, type FormEvent } from "react";
import { socials } from "@/lib/content";
import { rehab, rehabContact, rehabFooter as f, rehabNav } from "@/lib/rehab.content";
import { isValidEmail } from "@/lib/rehab";
import { RisingArcs } from "../Arcs";
import { SocialIcon } from "../Icons";

/** Newsletter sign-up. No mailing-list backend exists yet. */
async function subscribe(email: string): Promise<void> {
  // TODO: connect to backend (mailing-list provider). Simulates success for now.
  void email;
  await new Promise((r) => setTimeout(r, 400));
}

/** Rehab footer built on the site footer's styles (footer, .foot-top, .foot-grid, .socials, .legal). */
export default function RehabFooter() {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "");
    if (!isValidEmail(email)) { setError(f.newsletter.error); e.currentTarget.querySelector("input")?.focus(); return; }
    setError(null);
    setState("sending");
    await subscribe(email);
    setState("done");
  }

  return (
    <footer className="rh-footer">
      <RisingArcs className="foot-arcs" rings={7} sun={false} opacity={0.45} />
      <div className="wrap">
        <div className="foot-top rh-news">
          <div>
            <p className="foot-tag rh-news-title">{f.newsletter.title}</p>
            <p className="rh-news-text">{f.newsletter.text}</p>
          </div>
          {state === "done" ? (
            <p className="rh-news-ok" role="status">{f.newsletter.success}</p>
          ) : (
            <form className="rh-news-form" onSubmit={onSubmit} noValidate>
              <label htmlFor="rh-news-email" className="rh-sr">{f.newsletter.label}</label>
              <input id="rh-news-email" name="email" type="email" autoComplete="email" placeholder={f.newsletter.label}
                aria-invalid={!!error} aria-describedby={error ? "rh-news-err" : undefined} onChange={() => error && setError(null)} />
              <button className="btn btn-gold" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : f.newsletter.submit}</button>
              {error && <p className="rh-news-err" id="rh-news-err" role="alert">{error}</p>}
            </form>
          )}
        </div>

        <div className="foot-grid">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="foot-logo" src="/brand/dma-logo-reversed.png" alt="Dr. Mohammed Audu Foundation" width={589} height={180} />
            <p><b className="rh-foot-name">{rehab.name}</b><br />{f.about}</p>
            <p className="hashtags">{rehab.parent}</p>
            <div className="socials">
              {socials.map((s) => s.href
                ? <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer"><SocialIcon label={s.label} /></a>
                : <span key={s.label} className="rh-social-ph" title={`[${s.label} link]`} aria-label={`${s.label} (coming soon)`} role="img"><SocialIcon label={s.label} /></span>)}
            </div>
          </div>
          <div><h4>{f.exploreTitle}</h4><ul>{rehabNav.map((n) => <li key={n.href}><a href={n.href}>{n.label}</a></li>)}<li><a href="/">DMA Foundation home</a></li></ul></div>
          <div><h4>{f.supportTitle}</h4><ul>{f.support.map((s) => <li key={s.label}><a href={s.href}>{s.label}</a></li>)}</ul></div>
          <div>
            <h4>{f.contactTitle}</h4>
            <ul>
              <li><a href={rehabContact.tel}>24/7 helpline: {rehabContact.phoneDisplay}</a></li>
              <li><a href={`mailto:${rehabContact.email}`}>{rehabContact.email}</a></li>
              <li>{rehabContact.address}</li>
            </ul>
          </div>
        </div>

        <div className="legal">
          <span>© {new Date().getFullYear()} {rehab.name}. {f.emergency}</span>
          <span>
            {f.legal.map((l, i) => (
              <span key={l.label}>{i > 0 && " · "}{l.href ? <a href={l.href}>{l.label}</a> : <span className="ph" title="[Terms page URL]">{l.label}</span>}</span>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
