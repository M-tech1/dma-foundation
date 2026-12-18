"use client";

import { ctaBand, rehabContact } from "@/lib/rehab.content";
import { RisingArcs } from "../Arcs";
import { Phone, WhatsApp } from "../Icons";
import CallbackForm from "./CallbackForm";
import { useAudience } from "./audience";

/** Closing contact panel: helpline, WhatsApp and the confidential call-back form, together in one place. */
export default function CtaBand() {
  const { audience } = useAudience();
  return (
    <section className="section rh-cta-section" aria-labelledby="rh-cta-title">
      <div className="wrap">
        <div className="article-cta rh-cta">
          <RisingArcs className="rh-cta-arcs" rings={6} sun={false} opacity={0.35} />
          <div className="rh-cta-grid">
            <div className="rh-cta-copy">
              <h2 className="h2" id="rh-cta-title">{ctaBand.title}</h2>
              <p>{ctaBand.text}</p>
              <div className="row">
                <a className="btn btn-gold" href={rehabContact.tel}><Phone size={18} /> {ctaBand.call}</a>
                <a className="btn btn-wa" href={rehabContact.whatsapp} target="_blank" rel="noopener noreferrer"><WhatsApp size={19} /> {ctaBand.whatsapp}</a>
              </div>
            </div>
            <CallbackForm audience={audience} />
          </div>
        </div>
      </div>
    </section>
  );
}
