"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { anchors, faq } from "@/lib/rehab.content";
import { EASE, Reveal } from "../ui";
import Eyebrow from "../Eyebrow";
import { PlusIcon } from "../Icons";
import { Ph } from "./shared";

type Cat = (typeof faq.categories)[number];

/** Category filter + single-open accordion, reusing the home page's .faq-item styles and pattern. */
export default function FaqSection() {
  const [cat, setCat] = useState<Cat>("All");
  const [open, setOpen] = useState<string | null>(faq.items[0].q);
  const shown = cat === "All" ? faq.items : faq.items.filter((f) => f.category === cat);

  return (
    <section id={anchors.faq} className="section mist" aria-labelledby="rh-faq-title">
      <div className="wrap rh-faq">
        <div className="sec-head">
          <Reveal><Eyebrow>{faq.eyebrow}</Eyebrow></Reveal>
          <Reveal delay={0.05}><h2 className="h2" id="rh-faq-title">{faq.title}</h2></Reveal>
        </div>

        <div className="blog-filter rh-filter" role="radiogroup" aria-label={faq.filterLabel}>
          {faq.categories.map((c) => (
            <button key={c} type="button" role="radio" aria-checked={cat === c} className="seg-btn" onClick={() => setCat(c)}>
              {cat === c && <motion.span layoutId="rh-faq-cat" className="bg" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              {c}
            </button>
          ))}
        </div>

        <div className="faq" aria-live="polite">
          {shown.map((f) => {
            const on = open === f.q;
            const id = `rh-faq-${faq.items.indexOf(f)}`;
            return (
              <div key={f.q} className={`faq-item${on ? " open" : ""}`}>
                <h3 style={{ margin: 0, font: "inherit" }}>
                  <button className="faq-q" aria-expanded={on} aria-controls={id} id={`${id}-q`} onClick={() => setOpen(on ? null : f.q)}>
                    {f.q}
                    <span className="pm" aria-hidden="true"><PlusIcon size={18} /></span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div id={id} role="region" aria-labelledby={`${id}-q`}
                      initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }} style={{ overflow: "hidden" }}>
                      <p className="faq-a"><Ph>{f.a}</Ph></p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
