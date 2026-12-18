"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "../ui";

/**
 * Hero illustration: a winding path climbing from a young seedling towards a rising sun.
 * The path draws itself in, each stage of care lights up in turn, and a small light keeps
 * walking the road: recovery as a journey taken one step at a time.
 */
const ROAD =
  "M70 492 C 170 482 280 452 250 410 S 120 350 150 310 S 320 272 300 232 S 196 186 220 160 S 318 122 360 112";

const STOPS = [
  { x: 250, y: 410, label: "Assessment", side: "right" },
  { x: 150, y: 310, label: "Detox", side: "left" },
  { x: 300, y: 232, label: "Therapy", side: "right" },
  { x: 220, y: 160, label: "Life skills", side: "left" },
] as const;

const SUN = { x: 360, y: 112 };

export default function RecoveryPath({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const draw = (delay: number, duration = 1.6) => ({
    initial: { pathLength: reduce ? 1 : 0, opacity: reduce ? 1 : 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: {
      duration: reduce ? 0 : duration,
      ease: EASE,
      delay: reduce ? 0 : delay,
    },
  });

  return (
    <figure className={`rh-path ${className ?? ""}`}>
      <svg
        viewBox="0 0 480 540"
        fill="none"
        role="img"
        aria-labelledby="rh-path-title"
      >
        <title id="rh-path-title">
          A winding path rising from a young seedling, through assessment,
          detox, therapy and life skills, towards a rising sun.
        </title>
        <defs>
          <radialGradient id="rh-sun-glow" cx="50%" cy="100%" r="70%">
            <stop offset="0%" stopColor="#D4A017" stopOpacity=".45" />
            <stop offset="100%" stopColor="#D4A017" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="rh-road" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity=".16" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity=".04" />
          </linearGradient>
          <linearGradient id="rh-fade-x" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fff" stopOpacity="0" />
            <stop offset="18%" stopColor="#fff" stopOpacity="1" />
            <stop offset="82%" stopColor="#fff" stopOpacity="1" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id="rh-horizon-mask">
            <rect x="0" y="0" width="480" height="160" fill="url(#rh-fade-x)" />
          </mask>
          <clipPath id="rh-sky">
            <rect x="0" y="0" width="480" height={SUN.y} />
          </clipPath>
        </defs>

        {/* sunrise: glow, rays and the sun on the horizon */}
        <motion.ellipse
          clipPath="url(#rh-sky)"
          cx={SUN.x}
          cy={SUN.y}
          rx="150"
          ry="110"
          fill="url(#rh-sun-glow)"
          initial={{ opacity: 0 }}
          animate={{ opacity: reduce ? 1 : [0.7, 1, 0.7] }}
          transition={
            reduce
              ? { duration: 0 }
              : { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.4 }
          }
        />
        {Array.from({ length: 7 }, (_, i) => {
          const a = Math.PI + (Math.PI * (i + 1)) / 8;
          return (
            <motion.line
              key={i}
              x1={SUN.x + Math.cos(a) * 48}
              y1={SUN.y + Math.sin(a) * 48}
              x2={SUN.x + Math.cos(a) * 70}
              y2={SUN.y + Math.sin(a) * 70}
              stroke="#D4A017"
              strokeWidth="2.5"
              strokeLinecap="round"
              {...draw(2.4 + i * 0.06, 0.6)}
            />
          );
        })}
        <motion.path
          d={`M ${SUN.x - 36} ${SUN.y} A 36 36 0 0 1 ${SUN.x + 36} ${SUN.y} Z`}
          fill="#D4A017"
          initial={{ y: reduce ? 0 : 40, opacity: reduce ? 1 : 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            duration: reduce ? 0 : 1.8,
            ease: EASE,
            delay: reduce ? 0 : 1.9,
          }}
        />

        {/* hills on the horizon */}
        {/* <g mask="url(#rh-horizon-mask)">
          <path
            d="M0 126 C 70 96 130 104 190 118 S 300 92 360 112 S 440 104 480 116 L480 150 C 320 136 160 136 0 150 Z"
            fill="#133024"
            opacity=".85"
          />
          <path
            d="M0 112 L480 112"
            stroke="#D4A017"
            strokeOpacity=".35"
            strokeWidth="1"
          />
        </g> */}

        {/* the road and its gold centre line */}
        <path
          d={ROAD}
          stroke="url(#rh-road)"
          strokeWidth="34"
          strokeLinecap="round"
        />
        <motion.path
          d={ROAD}
          stroke="#D4A017"
          strokeWidth="2.5"
          strokeLinecap="round"
          {...draw(0.3, 2.2)}
        />

        {/* a light that keeps walking the path */}
        {!reduce && (
          <circle r="6" fill="#FFFFFF" opacity="0">
            <animateMotion
              path={ROAD}
              dur="9s"
              begin="2.6s"
              repeatCount="indefinite"
              keyPoints="0;1"
              keyTimes="0;1"
              calcMode="linear"
            />
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              keyTimes="0;.08;.9;1"
              dur="9s"
              begin="2.6s"
              repeatCount="indefinite"
            />
          </circle>
        )}

        {/* stages of care */}
        {STOPS.map((s, i) => {
          const delay = reduce ? 0 : 0.7 + i * 0.4;
          const right = s.side === "right";
          return (
            <motion.g
              key={s.label}
              initial={{ opacity: reduce ? 1 : 0, scale: reduce ? 1 : 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reduce ? 0 : 0.6, ease: EASE, delay }}
              style={{ transformOrigin: `${s.x}px ${s.y}px` }}
            >
              {!reduce && (
                <circle
                  cx={s.x}
                  cy={s.y}
                  r="11"
                  stroke="#D4A017"
                  strokeWidth="1.5"
                >
                  <animate
                    attributeName="r"
                    values="11;22"
                    dur="2.8s"
                    begin={`${2.6 + i * 0.7}s`}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values=".8;0"
                    dur="2.8s"
                    begin={`${2.6 + i * 0.7}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              )}
              <circle
                cx={s.x}
                cy={s.y}
                r="11"
                fill="#1B4332"
                stroke="#D4A017"
                strokeWidth="2.5"
              />
              <circle cx={s.x} cy={s.y} r="4.5" fill="#D4A017" />
              <text
                x={right ? s.x + 24 : s.x - 24}
                y={s.y + 5}
                textAnchor={right ? "start" : "end"}
                className="rh-path-label"
              >
                {s.label}
              </text>
            </motion.g>
          );
        })}

        {/* the seedling where the journey begins */}
        <motion.g
          initial={{ scaleY: reduce ? 1 : 0 }}
          animate={{ scaleY: 1 }}
          transition={{
            duration: reduce ? 0 : 1.2,
            ease: EASE,
            delay: reduce ? 0 : 0.2,
          }}
          style={{ transformOrigin: "70px 500px" }}
        >
          <path
            d="M70 500 C 70 486 68 474 72 458"
            stroke="#0F9D9A"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <motion.path
            d="M71 474 C 56 474 44 464 42 448 C 58 448 70 458 71 474 Z"
            fill="#0F9D9A"
            initial={{ scale: reduce ? 1 : 0 }}
            animate={{ scale: 1 }}
            transition={{
              duration: reduce ? 0 : 0.8,
              ease: EASE,
              delay: reduce ? 0 : 1,
            }}
            style={{ transformOrigin: "71px 474px" }}
          />
          <motion.path
            d="M72 462 C 86 460 98 448 100 432 C 84 432 72 444 72 462 Z"
            fill="#2BB8A6"
            initial={{ scale: reduce ? 1 : 0 }}
            animate={{ scale: 1 }}
            transition={{
              duration: reduce ? 0 : 0.8,
              ease: EASE,
              delay: reduce ? 0 : 1.2,
            }}
            style={{ transformOrigin: "72px 462px" }}
          />
        </motion.g>
        <ellipse cx="70" cy="502" rx="26" ry="5" fill="#133024" opacity=".7" />
        <text x="108" y="508" className="rh-path-label rh-path-start">
          Today
        </text>
        <text
          x={SUN.x}
          y={SUN.y + 34}
          textAnchor="middle"
          className="rh-path-label rh-path-end"
        >
          A new day
        </text>
      </svg>
    </figure>
  );
}
