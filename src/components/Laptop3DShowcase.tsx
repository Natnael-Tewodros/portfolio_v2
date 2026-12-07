import React, { useState, useEffect } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { Sparkle, Globe } from "@phosphor-icons/react";

interface ShowcaseProject {
  title: string;
  tag: string;
  domain: string;
  tech: string;
  image?: string;
  code?: string;
}

/** One accent for the whole device UI, matching the portfolio's sky accent. */
const ACCENT = "#7dd3fc";
const SCREEN_GRADIENT =
  "linear-gradient(135deg, #080d16 0%, #0e1726 52%, #0b1220 100%)";

const showcaseProjects: ShowcaseProject[] = [
  {
    title: "Developer Portfolio",
    tag: "Live Website",
    domain: "natited.pro.et",
    tech: "React • Vite • Tailwind",
    image: "/assets/portfolio.png",
  },
  {
    title: "Ekub Platform",
    tag: "Active Project",
    domain: "ekub.app",
    tech: "React • TypeScript • Prisma",
    image: "/assets/ekub.jpg",
  },
  {
    title: "ID Management",
    tag: "Team Project",
    domain: "identity.enterprise",
    tech: "Spring Boot • Next.js • Docker",
    code: `// ID Access Control
@PreAuthorize("hasRole('ADMIN')")
public UserDTO verifyIdentity(
    String userId
) {
  return identityService.validate(userId);
}`,
  },
  {
    title: "Careu Trading",
    tag: "Commercial Web",
    domain: "careu-trading.com",
    tech: "React • Tailwind • Node.js",
    code: `// Product Catalog
const catalog = await fetchProducts({
  category: "import-export",
  featured: true,
  limit: 20
});`,
  },
  {
    title: "Feedback System",
    tag: "Enterprise System",
    domain: "feedback.system",
    tech: "Spring Boot • PostgreSQL",
    code: `// Sentiment Analytics
export function aggregate(reports) {
  return reports
    .filter(r => r.verified)
    .map(r => r.sentimentScore);
}`,
  },
];

export const Laptop3DShowcase: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const reduced = !!shouldReduceMotion;

  useEffect(() => {
    if (reduced || isPaused) return;

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % showcaseProjects.length);
    }, 6500);

    return () => clearInterval(timer);
  }, [reduced, isPaused]);

  const current = showcaseProjects[activeSlide];

  // Intro timeline:
  // 1. The closed laptop settles into view, rolled anticlockwise and pitched
  //    forward so we are looking down at the lid.
  // 2. It rolls upright.
  // 3. The hinge lets go and the lid swings open to its resting position.
  const bodyTransition = reduced
    ? { duration: 0 }
    : {
        opacity: { duration: 0.3, ease: "easeOut" as const },
        scale: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
        y: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
        rotateZ: {
          duration: 0.75,
          delay: 0.18,
          ease: [0.45, 0, 0.25, 1] as const,
        },
        rotateX: {
          duration: 0.95,
          delay: 0.28,
          ease: [0.45, 0, 0.25, 1] as const,
        },
        x: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
        rotateY: {
          duration: 0.8,
          delay: 0.2,
          ease: [0.45, 0, 0.25, 1] as const,
        },
      };

  const lidTransition = reduced
    ? { duration: 0 }
    : {
        duration: 0.85,
        delay: 0.55,
        ease: [0.55, 0.05, 0.2, 1] as const,
      };

  return (
    <div
      className="w-full flex items-center justify-center py-6"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
    >
      {/* 3D Perspective Container */}
      <div
        style={{ perspective: "1400px", perspectiveOrigin: "50% 45%" }}
        className="w-full max-w-[520px] relative"
      >
        {/* LAPTOP */}
        <motion.div
          initial={
            reduced
              ? false
              : {
                  opacity: 0,
                  rotateZ: -26,
                  rotateX: -30,
                  rotateY: -12,
                  x: -24,
                  y: -56,
                  scale: 0.8,
                }
          }
          animate={{
            opacity: 1,
            rotateZ: 0,
            rotateX: 0,
            rotateY: 0,
            x: 0,
            y: 0,
            scale: 1,
          }}
          transition={bodyTransition}
          style={{ transformStyle: "preserve-3d", transformOrigin: "50% 55%" }}
          className="w-full relative"
        >
          {/* LAPTOP LID (Screen + outer shell) */}
          <motion.div
            initial={reduced ? false : { rotateX: -92 }}
            animate={{ rotateX: 0 }}
            transition={lidTransition}
            style={{
              transformOrigin: "bottom center",
              transformStyle: "preserve-3d",
            }}
            className="relative w-full"
          >
            {/* INNER FACE — display, visible when the lid opens */}
            <div
              style={{
                transform: "translateZ(2px)",
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                background: "linear-gradient(180deg, #1a1a1a 0%, #0d0d0d 100%)",
                boxShadow:
                  "inset 0 1px 0 rgba(255,255,255,0.05), 0 8px 40px rgba(0,0,0,0.6)",
              }}
              className="w-full rounded-t-2xl border-2 border-neutral-700/60 p-[10px] pb-3 relative"
            >
              {/* Camera dot */}
              <div className="flex justify-center mb-1.5">
                <div className="w-3 h-3 rounded-full bg-neutral-900 border border-neutral-700 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-neutral-600" />
                </div>
              </div>

              {/* DISPLAY GLASS */}
              <div
                style={{
                  boxShadow:
                    "inset 0 0 20px rgba(0,0,0,0.65)",
                }}
                className="w-full aspect-[16/10] rounded-md overflow-hidden bg-[#0a0a0f] border border-neutral-800/80 relative flex flex-col"
              >
                {/* macOS title bar */}
                <div className="relative h-7 bg-[#1a1a1f] border-b border-neutral-800/60 px-3 flex items-center shrink-0 z-20">
                  <div className="flex items-center gap-1.5">
                    <span className="w-[10px] h-[10px] rounded-full bg-[#ff5f57] inline-block" />
                    <span className="w-[10px] h-[10px] rounded-full bg-[#febc2e] inline-block" />
                    <span className="w-[10px] h-[10px] rounded-full bg-[#28c840] inline-block" />
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-md bg-neutral-800/70 border border-neutral-700/40 text-[9px] font-mono text-neutral-300 flex items-center gap-1">
                    <Globe size={10} weight="fill" className="text-sky-400" />
                    <span>{current.domain}</span>
                  </div>
                </div>

                {/* Project content display — animated slide transitions */}
                <div className="flex-1 relative overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSlide}
                      initial={{ opacity: 0, x: 25 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -25 }}
                      transition={{ duration: 0.45, ease: "easeInOut" }}
                      className="absolute inset-0 flex flex-col justify-between"
                      style={{ background: SCREEN_GRADIENT }}
                    >
                      {current.image ? (
                        /* Image Showcase Slide (e.g. Portfolio) */
                        <div className="relative w-full h-full flex flex-col justify-between overflow-hidden">
                          <img
                            src={current.image}
                            alt={current.title}
                            className="absolute inset-0 w-full h-full object-cover object-top"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/45 pointer-events-none" />

                          {/* Tag row */}
                          <div className="flex items-center justify-between relative z-10 p-3">
                            <span
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[9px] font-bold uppercase tracking-wider backdrop-blur-md"
                              style={{
                                borderColor: `${ACCENT}50`,
                                color: ACCENT,
                                backgroundColor: "rgba(0,0,0,0.6)",
                              }}
                            >
                              <Sparkle size={10} weight="fill" />
                              {current.tag}
                            </span>
                            <span className="text-[9px] font-mono text-white/80 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-full uppercase tracking-widest">
                              {current.tech}
                            </span>
                          </div>

                          {/* Bottom info bar + dots */}
                          <div className="flex items-center justify-between relative z-10 p-3 pt-1.5 border-t border-white/10 bg-black/60 backdrop-blur-md text-[9px] font-mono text-neutral-300 uppercase tracking-widest">
                            <div className="flex items-center gap-1.5 text-white font-semibold">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              <span>{current.title}</span>
                            </div>
                            <div className="flex gap-1.5">
                              {showcaseProjects.map((_, i) => (
                                <button
                                  key={i}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setActiveSlide(i);
                                  }}
                                  className="relative rounded-full transition-all duration-300 after:absolute after:-inset-2 after:content-['']"
                                  aria-label={`Showcase slide ${i + 1}`}
                                  style={{
                                    width: i === activeSlide ? 16 : 6,
                                    height: 6,
                                    backgroundColor: i === activeSlide ? ACCENT : "rgba(255,255,255,0.28)",
                                  }}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      ) : (
                        /* Code & Architecture Showcase Slide */
                        <div className="relative w-full h-full flex flex-col justify-between p-4">
                          {/* Ambient glow */}
                          <div
                            className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full blur-2xl"
                            style={{ background: ACCENT, opacity: 0.08 }}
                          />

                          {/* Tag + tech row */}
                          <div className="flex items-center justify-between relative z-10">
                            <span
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[9px] font-bold uppercase tracking-wider"
                              style={{
                                borderColor: `${ACCENT}40`,
                                color: ACCENT,
                                backgroundColor: `${ACCENT}15`,
                              }}
                            >
                              <Sparkle size={10} weight="fill" />
                              {current.tag}
                            </span>
                            <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest">
                              {current.tech}
                            </span>
                          </div>

                          {/* Title + code */}
                          <div className="my-auto py-1.5 relative z-10">
                            <h3 className="font-display font-black text-lg sm:text-2xl uppercase tracking-tight text-white mb-2 leading-tight">
                              {current.title}
                            </h3>
                            <div className="p-2.5 rounded-md bg-black/60 border border-white/[0.06] text-[10px] font-mono text-sky-200/90 leading-relaxed overflow-hidden">
                              <pre className="whitespace-pre-wrap">{current.code}</pre>
                            </div>
                          </div>

                          {/* Bottom bar with slide dots */}
                          <div className="flex items-center justify-between relative z-10 pt-1.5 border-t border-white/[0.06] text-[9px] font-mono text-neutral-400 uppercase tracking-widest">
                            <span>Architecture</span>
                            <div className="flex gap-1.5">
                              {showcaseProjects.map((_, i) => (
                                <button
                                  key={i}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setActiveSlide(i);
                                  }}
                                  className="relative rounded-full transition-all duration-300 after:absolute after:-inset-2 after:content-['']"
                                  aria-label={`Showcase slide ${i + 1}`}
                                  style={{
                                    width: i === activeSlide ? 16 : 6,
                                    height: 6,
                                    backgroundColor: i === activeSlide ? ACCENT : "rgba(255,255,255,0.28)",
                                  }}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {/* Glass reflection */}
                  <div
                    className="absolute inset-0 pointer-events-none z-30"
                    style={{
                      background:
                        "linear-gradient(115deg, rgba(255,255,255,0.07) 0%, transparent 28%, transparent 72%, rgba(255,255,255,0.03) 100%)",
                    }}
                  />
                </div>
              </div>
            </div>

            {/* OUTER FACE — the aluminium lid you see while it is closed */}
            <div
              aria-hidden="true"
              style={{
                transform: "rotateY(180deg) translateZ(2px)",
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                background:
                  "linear-gradient(155deg, #2b2b2f 0%, #1b1b1e 45%, #0e0e10 100%)",
                boxShadow:
                  "inset 0 1px 0 rgba(255,255,255,0.08), inset 0 0 0 1px rgba(255,255,255,0.03), 0 10px 40px rgba(0,0,0,0.55)",
              }}
              className="absolute inset-0 rounded-t-2xl border-2 border-neutral-700/60 overflow-hidden"
            >
              {/* Brushed-metal sheen */}
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  background:
                    "linear-gradient(118deg, transparent 18%, rgba(255,255,255,0.06) 34%, transparent 52%, rgba(255,255,255,0.025) 78%, transparent 92%)",
                }}
              />

              {/* Edge highlight */}
              <div className="absolute inset-x-0 top-0 h-px bg-white/10" />

              {/* Embossed centre emblem */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="w-20 h-20 rounded-full border border-white/[0.07] flex items-center justify-center"
                  style={{
                    background:
                      "radial-gradient(circle at 34% 28%, rgba(255,255,255,0.09), rgba(255,255,255,0.01) 55%, rgba(0,0,0,0.25) 100%)",
                    boxShadow:
                      "inset 0 1px 1px rgba(255,255,255,0.08), inset 0 -1px 2px rgba(0,0,0,0.5), 0 1px 1px rgba(255,255,255,0.03)",
                  }}
                >
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="text-sky-200/35"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 3.2 20.8 12 12 20.8 3.2 12 12 3.2Z"
                      stroke="currentColor"
                      strokeWidth="0.9"
                    />
                    <path
                      d="M12 8.4 15.6 12 12 15.6 8.4 12 12 8.4Z"
                      fill="currentColor"
                      fillOpacity="0.35"
                    />
                  </svg>
                </div>
              </div>

              {/* Standby light near the hinge */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-sky-300/60 shadow-[0_0_5px_rgba(125,211,252,0.45)]" />

              {/* Hinge lip along the near edge */}
              <div
                className="absolute inset-x-0 bottom-0 h-[7px]"
                style={{
                  background:
                    "linear-gradient(to top, rgba(8,8,10,0.95), rgba(60,60,66,0.35) 70%, transparent)",
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06)",
                }}
              />

              {/* Hinge shading */}
              <div
                className="absolute inset-x-0 bottom-0 h-12"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.35), transparent)",
                }}
              />
            </div>
          </motion.div>

          {/* LAPTOP BASE (keyboard deck) */}
          <div className="relative w-full" style={{ transformStyle: "preserve-3d" }}>
            {/* Hinge barrel */}
            <div
              className="w-[103%] -ml-[1.5%] h-[6px] rounded-full relative z-10"
              style={{
                background:
                  "linear-gradient(180deg, #6b6b6f 0%, #3a3a3e 42%, #1a1a1c 100%)",
                boxShadow:
                  "0 1px 2px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.18)",
              }}
            />

            {/* Deck */}
            <div
              style={{
                background:
                  "linear-gradient(90deg, #404040 0%, #525252 40%, #525252 60%, #404040 100%)",
                boxShadow: "0 6px 22px rgba(0,0,0,0.55)",
              }}
              className="w-[104%] -ml-[2%] h-[14px] rounded-b-xl border-t border-neutral-500/30 flex items-center justify-center relative"
            >
              {/* Center notch indent */}
              <div className="w-14 h-[4px] rounded-full bg-neutral-800/80" />
            </div>

            {/* Soft light strip from the screen spilling onto the deck */}
            <motion.div
              initial={reduced ? { opacity: 0.35 } : { opacity: 0 }}
              animate={{ opacity: 0.35 }}
              transition={
                reduced
                  ? { duration: 0 }
                  : { duration: 0.6, delay: 1.0, ease: "easeOut" }
              }
              className="absolute inset-x-[12%] -top-[10px] h-4 blur-md pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(125,211,252,0.18), transparent 70%)",
              }}
            />
          </div>
        </motion.div>

        {/* GROUND SHADOW */}
        <motion.div
          initial={reduced ? { opacity: 0.4, scaleX: 1 } : { opacity: 0, scaleX: 0.55 }}
          animate={{ opacity: 0.4, scaleX: 1 }}
          transition={
            reduced
              ? { duration: 0 }
              : { duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }
          }
          className="w-[90%] mx-auto h-5 mt-1 rounded-[50%]"
          style={{
            background:
              "radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 70%)",
          }}
        />
      </div>
    </div>
  );
};

export default Laptop3DShowcase;
