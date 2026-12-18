"use client";

import { AnimatePresence, motion } from "framer-motion";
import { anchors, hero } from "@/lib/rehab.content";
import { BtnArrow, EASE } from "../ui";
import { RisingArcs } from "../Arcs";
import Eyebrow from "../Eyebrow";
import { Check } from "../Icons";
import RecoveryPath from "./RecoveryPath";
import { useAudience } from "./audience";
import { goToCallback } from "./shared";

export default function RehabHero() {
  const { audience, setAudience } = useAudience();
  const copy =
    hero.audiences.find((a) => a.id === audience) ?? hero.audiences[0];

  return (
    <section className="hero rh-hero" aria-labelledby="rh-hero-title">
      <div className="glow" aria-hidden="true" />
      <RisingArcs className="hero-arcs" />
      <div className="wrap hero-grid rh-hero-grid">
        <div>
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <div
            className="seg-group rh-switch"
            role="radiogroup"
            aria-labelledby="rh-switch-label"
          >
            <span className="seg-label" id="rh-switch-label">
              {hero.switcherLabel}
            </span>
            <div className="seg-row">
              {hero.audiences.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  role="radio"
                  aria-checked={audience === a.id}
                  className="seg-btn"
                  onClick={() => setAudience(a.id)}
                >
                  {audience === a.id && (
                    <motion.span
                      layoutId="rh-audience"
                      className="bg"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                    />
                  )}
                  {a.label}
                </button>
              ))}
            </div>
          </div>

          <div aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={audience}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <h1 id="rh-hero-title">{copy.headline}</h1>
                <p className="lede">{copy.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-gold"
              onClick={goToCallback}
            >
              {copy.cta} <BtnArrow />
            </button>
            <a className="btn btn-ghost" href={`#${anchors.selfCheck}`}>
              {hero.secondaryCta}
            </a>
          </div>

          <ul className="assurances">
            {hero.trust.map((t) => (
              <li key={t}>
                <Check size={18} />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <RecoveryPath />
      </div>
    </section>
  );
}
