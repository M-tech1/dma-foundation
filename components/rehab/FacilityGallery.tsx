"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { anchors, facility as f, rehab } from "@/lib/rehab.content";
import { EASE, Photo, Reveal } from "../ui";
import Eyebrow from "../Eyebrow";
import { ArrowRight } from "../Icons";
import { Ph, useTabKeys } from "./shared";

/** Photo slots use the site's <Photo> with tinted, labelled stand-ins until the centre's photos are supplied. */
export default function FacilityGallery() {
  const [active, setActive] = useState(0);
  const { onKeyDown, ref } = useTabKeys(f.tabs.length, active, setActive);
  const t = f.tabs[active];

  return (
    <section
      id={anchors.facility}
      className="section mist"
      aria-labelledby="rh-fac-title"
    >
      <div className="wrap">
        <div className="sec-head split">
          <div style={{ display: "grid", gap: 18 }}>
            <Reveal>
              <Eyebrow>{f.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="h2" id="rh-fac-title">
                {f.title}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="lede">{f.lede}</p>
          </Reveal>
        </div>

        <div
          className="rh-tablist rh-pills"
          role="tablist"
          aria-label="Facility areas"
          onKeyDown={onKeyDown}
        >
          {f.tabs.map((tab, i) => (
            <button
              key={tab.id}
              ref={ref(i)}
              type="button"
              role="tab"
              id={`rh-fac-tab-${tab.id}`}
              aria-selected={active === i}
              aria-controls="rh-fac-panel"
              tabIndex={active === i ? 0 : -1}
              className="seg-btn"
              style={{ color: active === i ? "#fff" : undefined }}
              onClick={() => setActive(i)}
            >
              {active === i && (
                <motion.span
                  layoutId="rh-fac-pill"
                  className="bg"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              {tab.label}
            </button>
          ))}
        </div>

        <div
          id="rh-fac-panel"
          role="tabpanel"
          aria-labelledby={`rh-fac-tab-${t.id}`}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={t.id}
              className="rh-gallery"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <Photo
                className="rh-gallery-main"
                src={t.image}
                alt={t.title}
                label={`[${t.title} photo]`}
                tint={t.id !== "rooms" && rehab.showPhotoTint}
              />
              <div className="rh-gallery-side">
                <h3 className="rh-panel-title">{t.title}</h3>
                <p className="rh-panel-text">
                  <Ph>{t.text}</Ph>
                </p>
                <div className="rh-thumbs">
                  {t.thumbs.map((th) => (
                    <Photo
                      key={th.src}
                      className="rh-thumb"
                      src={th.src}
                      alt=""
                      label={th.label}
                      tint={t.id !== "rooms" && rehab.showPhotoTint}
                    />
                  ))}
                </div>
                <a className="text-link" href={`#${anchors.callback}`}>
                  {f.visit} <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
