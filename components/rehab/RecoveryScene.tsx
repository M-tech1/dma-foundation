"use client";

import { useEffect, useState, type PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { hero } from "@/lib/rehab.content";
import { EASE } from "../ui";

/**
 * Hero illustration: an illustrated dawn landscape. Two people walk a winding road together
 * towards a rising sun (nobody recovers alone); the sky warms, birds cross it, and floating
 * cards show the stages of care. Layers drift with the pointer for depth.
 * (The simpler RecoveryPath.tsx is kept as an alternative.)
 */
const W = 480, H = 560, HORIZON = 330;
const SUN = { x: 300, y: HORIZON };
const ROAD = "M60 590 C 150 540 330 520 300 470 S 140 430 190 400 S 330 372 300 345 L 300 334";
const STAGES = ["Assessment", "Detox", "Therapy", "Aftercare"];

const FIREFLIES = [
  [70, 300, 0], [140, 250, 1.4], [400, 280, 0.6], [430, 210, 2.2], [250, 230, 3],
  [360, 380, 1.8], [100, 380, 2.6], [200, 300, 0.9], [330, 250, 3.6], [450, 360, 1.1],
] as const;

const TREES = [[60, 336, 1], [86, 340, 0.8], [392, 330, 1.1], [418, 336, 0.85], [440, 328, 0.95], [150, 350, 0.7]] as const;

/** A layer that drifts against the pointer by `depth` pixels. */
function useDepth(px: MotionValue<number>, py: MotionValue<number>, depth: number) {
  return { x: useTransform(px, (v) => v * depth), y: useTransform(py, (v) => v * depth * 0.5) };
}

function Walker({ x, y, body, head, delay, scale = 1 }: { x: number; y: number; body: string; head: string; delay: number; scale?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.g
      animate={reduce ? undefined : { y: [0, -2.5, 0] }}
      transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        {/* legs */}
        <motion.path d="M-4 18 L-6 34" stroke={body} strokeWidth="5" strokeLinecap="round"
          animate={reduce ? undefined : { rotate: [8, -8, 8] }} style={{ transformOrigin: "-4px 18px" }}
          transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut", delay }} />
        <motion.path d="M4 18 L6 34" stroke={body} strokeWidth="5" strokeLinecap="round"
          animate={reduce ? undefined : { rotate: [-8, 8, -8] }} style={{ transformOrigin: "4px 18px" }}
          transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut", delay }} />
        {/* torso (seen from behind) and head */}
        <path d="M-9 20 C -10 4 -8 -4 0 -4 C 8 -4 10 4 9 20 Z" fill={body} />
        <circle cx="0" cy="-12" r="7.5" fill={head} />
      </g>
    </motion.g>
  );
}

export default function RecoveryScene({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setStage((s) => (s + 1) % STAGES.length), 2200);
    return () => clearInterval(id);
  }, [reduce]);

  // pointer parallax: -1..1 across the figure, smoothed
  const rawX = useMotionValue(0), rawY = useMotionValue(0);
  const px = useSpring(rawX, { stiffness: 60, damping: 18 });
  const py = useSpring(rawY, { stiffness: 60, damping: 18 });
  const far = useDepth(px, py, 4), mid = useDepth(px, py, 9), near = useDepth(px, py, 16), cards = useDepth(px, py, -12);
  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    rawX.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    rawY.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };
  const onLeave = () => { rawX.set(0); rawY.set(0); };

  const fade = (delay: number, y = 16) => ({
    initial: reduce ? false : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: EASE, delay },
  } as const);
  const float = (delay: number) => (reduce ? {} : {
    animate: { y: [0, -8, 0] },
    transition: { duration: 6, repeat: Infinity, ease: "easeInOut", delay },
  });

  return (
    <figure className={`rs-scene ${className ?? ""}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="rs-scene-card">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="rh-scene-title" preserveAspectRatio="xMidYMid slice">
          <title id="rh-scene-title">
            Two people walk a winding road together through green hills towards a rising sun.
          </title>
          <defs>
            <linearGradient id="rs-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0E2A20" />
              <stop offset=".38" stopColor="#1E5A45" />
              <stop offset=".54" stopColor="#5E8F6A" />
              <stop offset=".6" stopColor="#E9B949" />
            </linearGradient>
            <linearGradient id="rs-dawn" x1="0" y1="0" x2="0" y2="1">
              <stop offset=".25" stopColor="#D4A017" stopOpacity="0" />
              <stop offset=".6" stopColor="#F4C95D" stopOpacity=".55" />
            </linearGradient>
            <radialGradient id="rs-sun" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#FFE7A3" />
              <stop offset=".6" stopColor="#F2BE3A" />
              <stop offset="1" stopColor="#D4A017" />
            </radialGradient>
            <radialGradient id="rs-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#FFD873" stopOpacity=".55" />
              <stop offset="1" stopColor="#FFD873" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="rs-road" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor="#F7EDCF" stopOpacity=".5" />
              <stop offset="1" stopColor="#F7EDCF" stopOpacity=".9" />
            </linearGradient>
            <clipPath id="rs-sky-clip"><rect width={W} height={HORIZON + 2} /></clipPath>
          </defs>

          {/* sky, warming as the sun comes up */}
          <rect width={W} height={H} fill="url(#rs-sky)" />
          <motion.rect width={W} height={H} fill="url(#rs-dawn)"
            initial={{ opacity: reduce ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ duration: reduce ? 0 : 3.5, ease: EASE, delay: 0.3 }} />

          {/* stars fading out at dawn */}
          {[[40, 40], [120, 70], [210, 30], [330, 60], [430, 36], [380, 110], [70, 130], [260, 100]].map(([x, y], i) => (
            <motion.circle key={i} cx={x} cy={y} r={1.4} fill="#fff"
              initial={{ opacity: reduce ? 0.25 : 0.9 }} animate={{ opacity: 0.25 }} transition={{ duration: reduce ? 0 : 4, delay: 0.5 + i * 0.1 }} />
          ))}

          {/* sun with the brand's rising arcs */}
          <g clipPath="url(#rs-sky-clip)">
            <circle cx={SUN.x} cy={SUN.y} r="170" fill="url(#rs-halo)" />
            {[78, 110, 146, 186, 230].map((r, i) => (
              <motion.circle key={r} cx={SUN.x} cy={SUN.y} r={r} fill="none" stroke="#FFE7A3" strokeWidth="1.2"
                initial={{ opacity: 0 }}
                animate={reduce ? { opacity: 0.35 - i * 0.05 } : { opacity: [0.1, 0.45 - i * 0.06, 0.1] }}
                transition={reduce ? { duration: 0 } : { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 + i * 0.35 }} />
            ))}
            <motion.circle cx={SUN.x} cy={SUN.y} r="54" fill="url(#rs-sun)"
              initial={{ y: reduce ? 0 : 60 }} animate={{ y: 0 }} transition={{ duration: reduce ? 0 : 2.6, ease: EASE, delay: 0.3 }} />
          </g>

          {/* birds crossing the sky */}
          {!reduce && [0, 1, 2].map((i) => (
            <motion.g key={i} initial={{ x: -60 - i * 30, y: 120 + i * 22 }} animate={{ x: W + 60, y: 90 + i * 18 }}
              transition={{ duration: 22 + i * 3, repeat: Infinity, ease: "linear", delay: 1 + i * 2.5 }}>
              <motion.path d="M-8 0 Q -4 -5 0 0 Q 4 -5 8 0" stroke="#0E2A20" strokeWidth="2" fill="none" strokeLinecap="round"
                animate={{ scaleY: [1, -0.6, 1] }} transition={{ duration: 0.7 + i * 0.1, repeat: Infinity, ease: "easeInOut" }} />
            </motion.g>
          ))}

          {/* far hills and trees */}
          <motion.g style={far}>
            <path d={`M-20 ${HORIZON + 4} C 60 300 120 306 180 322 S 280 300 340 318 S 440 296 500 316 L500 380 L-20 380 Z`} fill="#3F7A5C" />
            {TREES.map(([x, y, s], i) => (
              <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
                <rect x="-1.5" y="0" width="3" height="10" fill="#1B4332" />
                <circle cx="0" cy="-4" r="9" fill="#2E6A4E" />
              </g>
            ))}
          </motion.g>

          {/* mid hills */}
          <motion.g style={mid}>
            <path d="M-20 360 C 80 330 170 350 250 360 S 400 330 500 350 L500 460 L-20 460 Z" fill="#2B6248" />
          </motion.g>

          {/* near hill, the road, and the walkers */}
          <motion.g style={near}>
            <path d="M-20 420 C 100 380 200 395 300 405 S 440 380 500 395 L500 600 L-20 600 Z" fill="#1B4332" />
            <path d={ROAD} stroke="#133024" strokeWidth="40" strokeLinecap="round" fill="none" opacity=".55" />
            <path d={ROAD} stroke="url(#rs-road)" strokeWidth="26" strokeLinecap="round" fill="none" opacity=".35" />
            <motion.path d={ROAD} stroke="#D4A017" strokeWidth="2.5" strokeLinecap="round" fill="none" strokeDasharray="1 0"
              initial={{ pathLength: reduce ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: reduce ? 0 : 2.4, ease: EASE, delay: 0.6 }} />
            {/* grass tufts */}
            {[[40, 470], [420, 450], [380, 520], [110, 520], [450, 540]].map(([x, y], i) => (
              <path key={i} d={`M${x} ${y} l-4 -10 M${x} ${y} l0 -13 M${x} ${y} l4 -10`} stroke="#2E7A57" strokeWidth="2" strokeLinecap="round" />
            ))}
            <motion.g {...fade(1.2, 10)}>
              <g transform="translate(23.4 14.2) scale(0.8)">
              <Walker x={262} y={476} body="#0F9D9A" head="#F2D3B0" delay={0} />
              <Walker x={292} y={472} body="#F7EDCF" head="#8A5A3C" delay={0.45} scale={0.94} />
              {/* linked arms: walking together */}
              <path d="M270 480 Q 278 486 284 478" stroke="#F2D3B0" strokeWidth="3.5" fill="none" strokeLinecap="round" />
              </g>
            </motion.g>
          </motion.g>

          {/* rising fireflies */}
          {!reduce && FIREFLIES.map(([x, y, d], i) => (
            <motion.circle key={i} cx={x} cy={y} r={2} fill="#FFE7A3"
              initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0], y: [0, -40] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeOut", delay: d }} />
          ))}
        </svg>

        {/* floating info cards */}
        <motion.div className="rs-scene-cards" style={cards}>
          <motion.div className="rs-chip rs-chip-tl" {...fade(1.6)}>
            <motion.div {...float(0)}>
              <span className="rs-live" aria-hidden="true" />
              {hero.trust[1] ?? "24/7 medical support"}
            </motion.div>
          </motion.div>

          <motion.div className="rs-chip rs-chip-r" {...fade(2)}>
            <motion.div {...float(1.5)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 21s-7-4.4-9.3-9A5.2 5.2 0 0 1 12 6.6 5.2 5.2 0 0 1 21.3 12C19 16.6 12 21 12 21Z" fill="#D4A017" />
              </svg>
              {hero.trust[2] ?? "Family involvement"}
            </motion.div>
          </motion.div>

          <motion.div className="rs-progress" {...fade(2.4)}>
            <motion.div {...float(3)}>
              <p className="rs-progress-title">Your recovery journey</p>
              <ol className="rs-steps" aria-label="Stages of care">
                {STAGES.map((s, i) => (
                  <li key={s} data-state={i < stage ? "done" : i === stage ? "now" : "next"}>
                    <span className="dot" aria-hidden="true">
                      {i < stage && (
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M5 12.5 10 17 19 7" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      )}
                    </span>
                    {s}
                  </li>
                ))}
              </ol>
              <div className="rs-bar" aria-hidden="true">
                <motion.span animate={{ width: `${((stage + 1) / STAGES.length) * 100}%` }} transition={{ duration: reduce ? 0 : 0.8, ease: EASE }} />
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </figure>
  );
}
