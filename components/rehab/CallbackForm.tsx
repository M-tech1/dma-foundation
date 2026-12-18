"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { callback, type Audience } from "@/lib/rehab.content";
import { fill, validateCallback, type CallbackErrors } from "@/lib/rehab";
import { BtnArrow, EASE } from "../ui";
import { Check, Lock } from "../Icons";

type Sent = { name: string; phone: string; time: string; ref: string };

/** Posts to /api/callback (same fetch + JSON pattern as the home page booking form). */
async function sendCallback(data: { name: string; phone: string; time: string; audience: Audience }): Promise<string> {
  const res = await fetch("/api/callback", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
  const body = (await res.json().catch(() => ({}))) as { ref?: string; error?: string };
  if (!res.ok || !body.ref) throw new Error(body.error || callback.errors.send);
  return body.ref;
}

export default function CallbackForm({ audience }: { audience: Audience }) {
  const [errors, setErrors] = useState<CallbackErrors>({});
  const [note, setNote] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<Sent | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    const time = String(fd.get("time") ?? callback.times[0]);
    const found = validateCallback({ name, phone });
    setErrors(found);
    setNote(null);
    if (found.name || found.phone) {
      form.querySelector<HTMLInputElement>(found.name ? "#cb-name" : "#cb-phone")?.focus();
      return;
    }
    setSending(true);
    try {
      const ref = await sendCallback({ name, phone, time, audience });
      setSent({ name, phone, time: time.toLowerCase(), ref });
    } catch (err) {
      setNote((err as Error).message || callback.errors.send);
    } finally {
      setSending(false);
    }
  }

  const clear = (k: keyof CallbackErrors) => errors[k] && setErrors((e) => ({ ...e, [k]: undefined }));

  return (
    <div id="callback" className="form-card rh-callback">
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <motion.div key="done" className="success" role="status" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: EASE }}>
            <span className="ok"><Check size={34} /></span>
            <h3>{callback.thanksTitle}</h3>
            <p>{fill(callback.thanks, { name: sent.name, phone: sent.phone, time: sent.time })}</p>
            <p className="rh-ref">{callback.refLabel}: <b>{sent.ref}</b></p>
            <button type="button" className="text-link rh-linkbtn" onClick={() => { setSent(null); setErrors({}); }}>{callback.again}</button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={onSubmit} noValidate className="rh-form" exit={{ opacity: 0, y: -10 }}>
            <div className="rh-form-head">
              <h3>{callback.title}</h3>
              <p>{callback.intro}</p>
            </div>
            <input type="hidden" name="audience" value={audience} />
            <div className="field">
              <input id="cb-name" name="name" placeholder=" " autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? "cb-name-err" : undefined} onChange={() => clear("name")} />
              <label htmlFor="cb-name">{callback.nameLabel}</label>
              {errors.name && <p className="rh-field-err" id="cb-name-err">{errors.name}</p>}
            </div>
            <div className="field">
              <input id="cb-phone" name="phone" type="tel" inputMode="tel" placeholder=" " autoComplete="tel" required aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "cb-phone-err" : undefined} onChange={() => clear("phone")} />
              <label htmlFor="cb-phone">{callback.phoneLabel}</label>
              {errors.phone && <p className="rh-field-err" id="cb-phone-err">{errors.phone}</p>}
            </div>
            <div className="field">
              <select id="cb-time" name="time" defaultValue={callback.times[0]}>
                {callback.times.map((t) => <option key={t}>{t}</option>)}
              </select>
              <label htmlFor="cb-time">{callback.timeLabel}</label>
            </div>
            <button className="btn btn-gold rh-submit" type="submit" disabled={sending}>{sending ? "Sending…" : callback.submit} <BtnArrow /></button>
            {note && <p className="form-note err" role="alert">{note}</p>}
            <p className="privacy-note"><Lock size={15} />{callback.privacy}</p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
