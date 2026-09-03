import React, { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Globe } from "@phosphor-icons/react";

export const Laptop3DShowcase: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  // Duration constants
  const BODY_DURATION = shouldReduceMotion ? 0 : 2.6;
  const LID_DURATION = shouldReduceMotion ? 0 : 2.2;
  const LID_DELAY = shouldReduceMotion ? 0 : 0.5;

  return (
    <div className="w-full flex items-center justify-center py-6" ref={containerRef}>
      
      {/* 3D Perspective Container — must use inline style for perspective to work */}
      <div
        style={{ perspective: "1200px" }}
        className="w-full max-w-[520px] relative"
      >
        {/* LAPTOP BODY */}
        <motion.div
          initial={{
            rotateZ: shouldReduceMotion ? 0 : -30,
            rotateX: shouldReduceMotion ? 0 : 40,
            rotateY: shouldReduceMotion ? 0 : -15,
            y: shouldReduceMotion ? 0 : 80,
            scale: shouldReduceMotion ? 1 : 0.65,
            opacity: shouldReduceMotion ? 1 : 0,
          }}
          animate={{
            rotateZ: 0,
            rotateX: 0,
            rotateY: 0,
            y: 0,
            scale: 1,
            opacity: 1,
          }}
          transition={{
            duration: BODY_DURATION,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ transformStyle: "preserve-3d" }}
          className="w-full relative"
        >

          {/* LAPTOP LID (Screen) */}
          <motion.div
            initial={{
              rotateX: shouldReduceMotion ? 0 : -88,
            }}
            animate={{
              rotateX: 0,
            }}
            transition={{
              duration: LID_DURATION,
              delay: LID_DELAY,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              transformOrigin: "bottom center",
              transformStyle: "preserve-3d",
            }}
          >
            {/* Lid outer shell — dark bezel frame */}
            <div
              style={{
                background: "linear-gradient(180deg, #1a1a1a 0%, #0d0d0d 100%)",
                boxShadow: "0 -2px 30px rgba(56,189,248,0.08), 0 8px 40px rgba(0,0,0,0.6)",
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
                  boxShadow: "inset 0 0 20px rgba(0,0,0,0.6), 0 0 1px rgba(56,189,248,0.15)",
                }}
                className="w-full aspect-[16/10] rounded-lg overflow-hidden bg-[#0a0a0f] border border-neutral-800/80 relative flex flex-col group/screen"
              >

                {/* macOS title bar */}
                <div className="h-7 bg-[#1a1a1f] border-b border-neutral-800/60 px-3 flex items-center justify-between shrink-0 z-10">
                  <div className="flex items-center gap-1.5">
                    <span className="w-[10px] h-[10px] rounded-full bg-[#ff5f57] inline-block" />
                    <span className="w-[10px] h-[10px] rounded-full bg-[#febc2e] inline-block" />
                    <span className="w-[10px] h-[10px] rounded-full bg-[#28c840] inline-block" />
                  </div>
                  <div className="px-3 py-[2px] rounded-md bg-neutral-800/70 border border-neutral-700/40 text-[9px] font-mono text-neutral-400 flex items-center gap-1">
                    <Globe size={10} className="text-sky-400" />
                    <span>natited.pro.et</span>
                  </div>
                  <span className="text-[8px] text-neutral-600 font-mono tracking-wider">⌘</span>
                </div>

                {/* Screen Content — Live Portfolio Screenshot */}
                <div className="flex-1 relative overflow-hidden bg-neutral-950">
                  <img
                    src="/assets/portfolio.png"
                    alt="Natnael Tewodros Portfolio Preview"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover/screen:scale-105"
                  />
                  {/* Subtle glass reflection overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-transparent pointer-events-none" />

                  {/* Live status badge */}
                  <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-md border border-white/10 flex items-center gap-1.5 text-[9px] font-mono text-neutral-300 pointer-events-none shadow-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>LIVE</span>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>

          {/* LAPTOP BASE (keyboard deck) */}
          <div
            style={{
              background: "linear-gradient(90deg, #404040 0%, #525252 40%, #525252 60%, #404040 100%)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
            }}
            className="w-[104%] -ml-[2%] h-[14px] rounded-b-xl border-t border-neutral-500/30 flex items-center justify-center relative z-0"
          >
            {/* Center notch indent */}
            <div className="w-14 h-[4px] rounded-full bg-neutral-800/80" />
          </div>

          {/* GROUND SHADOW */}
          <motion.div
            initial={{ opacity: shouldReduceMotion ? 0.4 : 0, scaleX: shouldReduceMotion ? 1 : 0.5 }}
            animate={{ opacity: 0.4, scaleX: 1 }}
            transition={{ duration: BODY_DURATION, delay: 0.8, ease: "easeOut" }}
            className="w-[90%] mx-auto h-5 -mt-1 rounded-[50%]"
            style={{ background: "radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 70%)" }}
          />

        </motion.div>
      </div>
    </div>
  );
};

export default Laptop3DShowcase;
