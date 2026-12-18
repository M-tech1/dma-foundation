"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { rehab, rehabContact, rehabNav, utilityBar } from "@/lib/rehab.content";
import { ArrowRight, Close, Mail, Menu, Phone, Pin } from "../Icons";
import { BtnArrow, EASE } from "../ui";
import { RisingArcs } from "../Arcs";
import { goToCallback } from "./shared";

/** Utility bar + sticky header with the rehab page's own section links. Reuses the site's .nav / .mobile-menu pattern. */
export default function RehabHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  const getHelp = () => { setOpen(false); goToCallback(); };

  return (
    <>
      <div className="urgent rh-utility" role="region" aria-label="Admissions and contact">
        <div className="wrap">
          <a className="rh-home" href="/"><ArrowRight size={15} style={{ transform: "scaleX(-1)" }} /> {utilityBar.backHome}</a>
          <span><b>{utilityBar.lead}</b> · {utilityBar.helpline} <a href={rehabContact.tel}>{rehabContact.phoneDisplay}</a></span>
          <span className="rh-utility-more">
            <a href={`mailto:${rehabContact.email}`}><Mail size={15} /> {rehabContact.email}</a>
            <span><Pin size={15} /> {rehabContact.address}</span>
          </span>
        </div>
      </div>

      <header className={`nav rh-nav${scrolled ? " scrolled" : ""}${open ? " menu-open" : ""}`}>
        <div className="wrap">
          <a href="#top" className="rh-brand" aria-label={`${rehab.name}, back to top`} onClick={() => setOpen(false)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="logo" src="/brand/dma-logo.png" alt="" width={903} height={275} />
            <span className="rh-brand-tag">Rehab Centre</span>
          </a>
          <nav aria-label="Rehab centre sections">
            <ul className="nav-links" onMouseLeave={() => setHover(null)}>
              {rehabNav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} onMouseEnter={() => setHover(n.href)}>
                    {hover === n.href && <motion.span layoutId="rh-nav-pill" className="pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="nav-actions">
            <a className="btn btn-outline rh-call" href={rehabContact.tel} aria-label={`Call ${rehabContact.phoneDisplay}`}><Phone size={17} /><span>Call</span></a>
            <button type="button" className="btn btn-gold rh-help-btn" onClick={getHelp}>Get help now <BtnArrow /></button>
            <button className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="rh-mobile-menu" onClick={() => setOpen((o) => !o)}>
              {open ? <Close size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="rh-mobile-menu"
            className="mobile-menu rh-mobile-menu"
            aria-label="Rehab centre sections"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 80px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 80px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 80px)" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <RisingArcs className="arcs" rings={6} sun={false} />
            {rehabNav.map((n, i) => (
              <motion.a key={n.href} className="m-link" href={n.href} onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 + i * 0.05, duration: 0.7, ease: EASE }}>
                {n.label}
              </motion.a>
            ))}
            <motion.div className="m-actions" initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.7, ease: EASE }}>
              <button type="button" className="btn btn-gold" onClick={getHelp}>Get help now <BtnArrow /></button>
              <a className="btn btn-ghost" href={rehabContact.tel}><Phone size={18} /> {rehabContact.phoneDisplay}</a>
              <a className="btn btn-ghost" href="/"><ArrowRight size={18} style={{ transform: "scaleX(-1)" }} /> {utilityBar.backHome}</a>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
