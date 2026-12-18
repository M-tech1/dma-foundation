"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { anchors, programs, programsSection as s } from "@/lib/rehab.content";
import { BtnArrow, EASE, Reveal } from "../ui";
import Eyebrow from "../Eyebrow";
import { ArrowRight, Check } from "../Icons";
import { Ph, goToCallback, useTabKeys } from "./shared";

export default function ProgramExplorer() {
  const [active, setActive] = useState(0);
  const { onKeyDown, ref } = useTabKeys(programs.length, active, setActive);
  const p = programs[active];

  return (
    <section
      id={anchors.programs}
      className="section mist"
      aria-labelledby="rh-programs-title"
    >
      <div className="wrap">
        <div className="sec-head">
          <Reveal>
            <Eyebrow>{s.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="h2" id="rh-programs-title">
              {s.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lede">{s.lede}</p>
          </Reveal>
        </div>

        <div className="rh-explorer">
          <div
            className="rh-tablist rh-prog-tabs"
            role="tablist"
            aria-label="Programs"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
          >
            {programs.map((prog, i) => (
              <button
                key={prog.id}
                ref={ref(i)}
                type="button"
                role="tab"
                id={`rh-prog-tab-${prog.id}`}
                aria-selected={active === i}
                aria-controls="rh-prog-panel"
                tabIndex={active === i ? 0 : -1}
                className="rh-tab"
                onClick={() => setActive(i)}
              >
                <span className="rh-tab-no" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {prog.title}
              </button>
            ))}
          </div>

          <div
            id="rh-prog-panel"
            role="tabpanel"
            aria-labelledby={`rh-prog-tab-${p.id}`}
            tabIndex={0}
            className="rh-panel"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="rh-panel-inner"
              >
                <div className="rh-badges">
                  <span className="chip">{p.setting}</span>
                  {/* <span className="chip rh-chip-alt">
                    <Ph>{p.duration}</Ph>
                  </span> */}
                </div>
                <h3 className="rh-panel-title">{p.title}</h3>
                <p className="rh-panel-text">{p.description}</p>
                <div className="rh-panel-cols">
                  <div>
                    <h4 className="rh-mini">{s.includedTitle}</h4>
                    <ul className="rh-checks">
                      {p.included.map((x) => (
                        <li key={x}>
                          <Check size={18} />
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="rh-mini">{s.whoForTitle}</h4>
                    <p className="rh-panel-text">{p.whoFor}</p>
                  </div>
                </div>
                <div className="rh-actions">
                  <button
                    type="button"
                    className="btn btn-forest"
                    onClick={goToCallback}
                  >
                    {s.ask} <BtnArrow />
                  </button>
                  {/* Falls back to the FAQ until a program page URL is supplied in rehab.content.ts. */}
                  <a
                    className="text-link"
                    href={p.detailsHref || `#${anchors.faq}`}
                  >
                    {s.details} <ArrowRight size={16} />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
