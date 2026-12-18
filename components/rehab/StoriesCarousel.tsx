"use client";

import { useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { anchors, rehabContact, stories as s } from "@/lib/rehab.content";
import { BtnArrow, EASE, Reveal } from "../ui";
import Eyebrow from "../Eyebrow";
import { ArcDivider } from "../Arcs";
import { ArrowRight, Heart, Lock } from "../Icons";
import { Ph } from "./shared";

export default function StoriesCarousel() {
  const [i, setI] = useState(0);
  const n = s.items.length;
  const go = (d: number) => setI((x) => (x + d + n) % n);
  const story = s.items[i];
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
  };
  const guideHref = s.family.href || `mailto:${rehabContact.email}?subject=${encodeURIComponent("Please send the family guide")}`;

  return (
    <section id={anchors.stories} className="section" aria-labelledby="rh-stories-title">
      <div className="wrap">
        <div className="sec-head">
          <Reveal><Eyebrow>{s.eyebrow}</Eyebrow></Reveal>
          <Reveal delay={0.05}><h2 className="h2" id="rh-stories-title">{s.title}</h2></Reveal>
        </div>

        <div className="rh-stories">
          <div className="rh-carousel" role="region" aria-roledescription="carousel" aria-label="Impact stories" tabIndex={0} onKeyDown={onKey}>
            <ArcDivider className="arc-divider rh-arc" />
            <div className="rh-slide" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.figure key={i} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${n}`}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.45, ease: EASE }}>
                  <blockquote className="t-quote">“<Ph>{story.quote}</Ph>”</blockquote>
                  <figcaption className="t-cite"><Ph>{story.initials}</Ph> <span>· <Ph>{story.detail}</Ph></span></figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
            <div className="rh-carousel-nav">
              <button type="button" className="rh-arrow" aria-label={s.prev} onClick={() => go(-1)}><ArrowRight size={20} style={{ transform: "scaleX(-1)" }} /></button>
              <div className="t-dots rh-dots">
                {s.items.map((_, d) => (
                  <button key={d} type="button" aria-label={`Show story ${d + 1}`} aria-current={d === i ? "true" : undefined} onClick={() => setI(d)}>
                    {d === i && <motion.span layoutId="rh-dot" />}
                  </button>
                ))}
              </div>
              <button type="button" className="rh-arrow" aria-label={s.next} onClick={() => go(1)}><ArrowRight size={20} /></button>
            </div>
            <p className="t-note"><Lock size={14} /> {s.note}</p>
          </div>

          <Reveal className="rh-family">
            <span className="rh-family-ic" aria-hidden="true"><Heart size={26} /></span>
            <h3>{s.family.title}</h3>
            <p>{s.family.text}</p>
            <a className="btn btn-gold" href={guideHref}>{s.family.cta} <BtnArrow /></a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
