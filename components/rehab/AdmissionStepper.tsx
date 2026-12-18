"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { admissions as a, anchors } from "@/lib/rehab.content";
import { EASE, Reveal } from "../ui";
import Eyebrow from "../Eyebrow";
import { Check } from "../Icons";
import { Ph, goToCallback, useTabKeys } from "./shared";

export default function AdmissionStepper() {
  const [step, setStep] = useState(0);
  const total = a.steps.length;
  const last = step === total - 1;
  const { onKeyDown, ref } = useTabKeys(total, step, setStep);
  const cur = a.steps[step];

  return (
    <section id={anchors.admissions} className="section" aria-labelledby="rh-adm-title">
      <div className="wrap">
        <div className="sec-head">
          <Reveal><Eyebrow>{a.eyebrow}</Eyebrow></Reveal>
          <Reveal delay={0.05}><h2 className="h2" id="rh-adm-title">{a.title}</h2></Reveal>
          <Reveal delay={0.1}><p className="lede">{a.lede}</p></Reveal>
        </div>

        <div className="rh-progress rh-progress-light" role="progressbar" aria-label="Admission steps" aria-valuemin={1} aria-valuemax={total} aria-valuenow={step + 1} aria-valuetext={`Step ${step + 1} of ${total}: ${cur.title}`}>
          <span style={{ transform: `scaleX(${(step + 1) / total})` }} />
        </div>

        <div className="rh-tablist rh-steps" role="tablist" aria-label="Admission steps" onKeyDown={onKeyDown}>
          {a.steps.map((st, i) => (
            <button key={st.title} ref={ref(i)} type="button" role="tab" id={`rh-step-tab-${i}`}
              aria-selected={step === i} aria-controls="rh-step-panel" tabIndex={step === i ? 0 : -1}
              className={`rh-step${i < step ? " done" : ""}`} onClick={() => setStep(i)}>
              <span className="rh-step-dot" aria-hidden="true">{i < step ? <Check size={16} /> : i + 1}</span>
              <span>{st.title}</span>
            </button>
          ))}
        </div>

        <div id="rh-step-panel" role="tabpanel" aria-labelledby={`rh-step-tab-${step}`} className="rh-step-panel">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={step} className="rh-step-body" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.4, ease: EASE }}>
              <div>
                <p className="rh-mini">Step {step + 1} of {total}</p>
                <h3 className="rh-panel-title">{cur.title}</h3>
                <p className="rh-panel-text">{cur.text}</p>
              </div>
              <aside className="rh-side">
                <h4 className="rh-mini">{cur.listTitle}</h4>
                <ul className="rh-checks">{cur.list.map((x) => <li key={x}><Check size={18} /><span><Ph>{x}</Ph></span></li>)}</ul>
              </aside>
            </motion.div>
          </AnimatePresence>
          <div className="rh-step-nav">
            <button type="button" className="btn btn-outline" onClick={() => setStep((n) => n - 1)} disabled={step === 0}>{a.back}</button>
            <button type="button" className="btn btn-forest" onClick={() => (last ? goToCallback() : setStep((n) => n + 1))}>{last ? a.done : a.next}</button>
          </div>
        </div>
      </div>
    </section>
  );
}
