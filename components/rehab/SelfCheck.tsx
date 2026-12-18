"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { anchors, selfCheck as s } from "@/lib/rehab.content";
import { scoreSelfCheck } from "@/lib/rehab";
import { BtnArrow, EASE, Reveal } from "../ui";
import Eyebrow from "../Eyebrow";
import { Lock } from "../Icons";
import { goToCallback } from "./shared";

const empty = () => s.questions.map(() => null as boolean | null);

/** Confidential 5-question screen. State lives only in this component: nothing is saved or sent. */
export default function SelfCheck() {
  const [answers, setAnswers] = useState<(boolean | null)[]>(empty);
  const answered = answers.filter((a) => a !== null).length;
  const total = s.questions.length;
  const result = scoreSelfCheck(answers, total);
  const copy = result ? s.results[result.level] : null;

  const answer = (i: number, v: boolean) => setAnswers((a) => a.map((x, n) => (n === i ? v : x)));

  return (
    <section id={anchors.selfCheck} className="section dark rh-dark" aria-labelledby="rh-check-title">
      <div className="wrap rh-check">
        <div className="sec-head">
          <Reveal><Eyebrow>{s.eyebrow}</Eyebrow></Reveal>
          <Reveal delay={0.05}><h2 className="h2" id="rh-check-title">{s.title}</h2></Reveal>
          <Reveal delay={0.1}><p className="lede">{s.lede}</p></Reveal>
        </div>

        <div className="rh-check-card">
          <div className="rh-progress-row">
            <span id="rh-check-progress">{answered} of {total} answered</span>
            {answered > 0 && <button type="button" className="rh-linkbtn" onClick={() => setAnswers(empty())}>{s.restart}</button>}
          </div>
          <div className="rh-progress" role="progressbar" aria-labelledby="rh-check-progress" aria-valuemin={0} aria-valuemax={total} aria-valuenow={answered}>
            <span style={{ transform: `scaleX(${answered / total})` }} />
          </div>

          <ol className="rh-questions">
            {s.questions.map((q, i) => (
              <li key={q} className="rh-question">
                <span className="rh-q-no" aria-hidden="true">{i + 1}</span>
                <p id={`rh-q-${i}`}>{q}</p>
                <div className="rh-yn" role="radiogroup" aria-labelledby={`rh-q-${i}`}>
                  {[true, false].map((v) => (
                    <button key={String(v)} type="button" role="radio" aria-checked={answers[i] === v} className="seg-btn" onClick={() => answer(i, v)}>
                      {v ? s.yes : s.no}
                    </button>
                  ))}
                </div>
              </li>
            ))}
          </ol>

          <div aria-live="polite">
            <AnimatePresence>
              {copy && (
                <motion.div className="rh-result" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: EASE }}>
                  <h3>{copy.title}</h3>
                  <p>{copy.text}</p>
                  <button type="button" className="btn btn-gold" onClick={goToCallback}>{copy.cta} <BtnArrow /></button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <p className="rh-disclaimer"><Lock size={15} /> {s.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}
