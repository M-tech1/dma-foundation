import { trustStats } from "@/lib/rehab.content";
import { Shield } from "../Icons";
import { Ph } from "./shared";

export default function TrustStrip() {
  return (
    <section className="essence rh-trust" aria-label="At a glance">
      <div className="wrap essence-grid">
        {trustStats.map((s) => (
          <div key={s.label} className="essence-item">
            <span className="bar" aria-hidden="true" />
            <p className={`rh-stat${s.badge ? " badge" : ""}`}>
              {/* {s.badge && <Shield size={22} />} */}
              <Ph>{s.value}</Ph>
            </p>
            <p>{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
