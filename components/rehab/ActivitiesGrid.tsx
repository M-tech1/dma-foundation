"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { activities as a, anchors, rehab, type Activity } from "@/lib/rehab.content";
import { EASE, Photo, Reveal } from "../ui";
import Eyebrow from "../Eyebrow";
import { ArrowRight, Calendar } from "../Icons";
import { Ph } from "./shared";

/**
 * Tag filter + card grid, reusing the blog's .post-card styles.
 * `items` come from the blog CMS (lib/blog.ts) when it has posts, otherwise from the placeholders in rehab.content.ts.
 */
export default function ActivitiesGrid({ items, fromCms }: { items: Activity[]; fromCms: boolean }) {
  const tags = [a.all, ...Array.from(new Set<string>([...a.tags, ...items.map((x) => x.tag)]))];
  const [tag, setTag] = useState(a.all);
  const shown = tag === a.all ? items : items.filter((x) => x.tag === tag);

  return (
    <section id={anchors.activities} className="section" aria-labelledby="rh-act-title">
      <div className="wrap">
        <div className="sec-head">
          <Reveal><Eyebrow>{a.eyebrow}</Eyebrow></Reveal>
          <Reveal delay={0.05}><h2 className="h2" id="rh-act-title">{a.title}</h2></Reveal>
        </div>

        <div className="blog-filter rh-filter" role="radiogroup" aria-label={a.filterLabel}>
          {tags.map((t) => (
            <button key={t} type="button" role="radio" aria-checked={tag === t} className="seg-btn" onClick={() => setTag(t)}>
              {tag === t && <motion.span layoutId="rh-act-tag" className="bg" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              {t}
            </button>
          ))}
        </div>

        <motion.div layout className="post-grid" aria-live="polite">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <motion.div key={`${p.title}-${p.href}-${i}`} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.5, ease: EASE }}>
                <article className="post-card">
                  <a href={p.href} className="post-link" aria-label={`${a.readMore}: ${p.title.replace(/[[\]]/g, "")}`} />
                  <div className="post-media">
                    {p.image
                      ? <Photo src={p.image} alt="" tint={!fromCms && rehab.showPhotoTint} sizes={fromCms ? "(max-width: 600px) 100vw, (max-width: 960px) 50vw, 400px" : undefined} />
                      : <div className="photo" aria-hidden="true" />}
                    <span className="chip">{p.tag}</span>
                  </div>
                  <div className="post-body">
                    <p className="post-meta"><Calendar size={15} /><span><Ph>{p.date}</Ph></span></p>
                    <h3 className="h3"><Ph>{p.title}</Ph></h3>
                    <span className="text-link" aria-hidden="true">{a.readMore} <ArrowRight size={16} /></span>
                  </div>
                </article>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        {shown.length === 0 && <p className="lede blog-empty">{a.empty}</p>}

        <div className="blog-more"><a className="btn btn-outline" href="/blog">{a.viewAll} <ArrowRight size={16} /></a></div>
      </div>
    </section>
  );
}
