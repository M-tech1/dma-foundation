"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { helpWidget as h, rehabContact } from "@/lib/rehab.content";
import { EASE } from "../ui";
import { Chat, Close, Phone, WhatsApp } from "../Icons";
import { goToCallback } from "./shared";

/** Floating "Need help now?" button. Replaces the site-wide WhatsApp float on /rehab. */
export default function HelpWidget() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    first.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    const onDown = (e: PointerEvent) => { if (root.current && !root.current.contains(e.target as Node)) setOpen(false); };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => { window.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onDown); };
  }, [open]);

  return (
    <div className="rh-help" ref={root}>
      <AnimatePresence>
        {open && (
          <motion.div id="rh-help-panel" className="rh-help-panel" role="dialog" aria-label={h.title}
            initial={{ opacity: 0, y: 12, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.98 }} transition={{ duration: 0.3, ease: EASE }}>
            <p className="rh-help-title">{h.title}</p>
            <a ref={first} className="rh-help-item" href={rehabContact.tel}><Phone size={19} />{h.call}</a>
            <a className="rh-help-item" href={rehabContact.whatsapp} target="_blank" rel="noopener noreferrer"><WhatsApp size={19} />{h.whatsapp}</a>
            <button type="button" className="rh-help-item" onClick={() => { setOpen(false); goToCallback(); }}><Chat size={19} />{h.callback}</button>
          </motion.div>
        )}
      </AnimatePresence>
      <button ref={toggle} type="button" className="btn btn-gold rh-help-toggle" aria-expanded={open} aria-controls="rh-help-panel" onClick={() => setOpen((o) => !o)}>
        {open ? <Close size={18} /> : <Phone size={18} />}
        <span>{open ? h.close.replace(" help panel", "") : h.open}</span>
      </button>
    </div>
  );
}
