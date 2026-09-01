import { EnvelopeSimple, ArrowRight, MapPin, DownloadSimple } from "@phosphor-icons/react";
import MotionText from "./MotionText";
import { Laptop3DShowcase } from "./Laptop3DShowcase";

const Hero = () => {
  const developerTitles = [
    "Full-Stack Developer",
    "Backend & API Architecture",
    "IT & Repair Specialist",
    "Problem Solver"
  ];

  return (
    <section
      id="home"
      className="relative min-h-[92vh] w-full flex flex-col justify-center items-center overflow-hidden pt-28 pb-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        
        {/* Left Column: 3D Animated MacBook */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center order-2 lg:order-1">
          <Laptop3DShowcase />
        </div>

        {/* Right Column: Hero Details, Badges & Chromatic Header */}
        <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left gap-6 order-1 lg:order-2 animate-slide-up">
          
          {/* Availability & Location Badges */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/80 bg-background/90 backdrop-blur-md shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Available for part-time & freelancing</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-border/80 bg-background/90 backdrop-blur-md shadow-sm font-mono text-[11px]">
              <MapPin size={15} weight="duotone" className="text-rose-400" />
              <span>Addis Ababa, Ethiopia</span>
            </span>
          </div>

          {/* Action Buttons: Dual CTA */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-border bg-foreground text-background font-semibold text-xs uppercase tracking-wider hover:opacity-90 active:scale-95 transition-all duration-200 shadow-xl group focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <EnvelopeSimple size={18} weight="duotone" />
              <span>Send me a message</span>
              <ArrowRight size={14} weight="bold" className="group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="/Natnael-Tewodros-Resume.pdf"
              download="Natnael-Tewodros-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-border/80 bg-card hover:bg-muted/70 active:scale-95 text-foreground font-semibold text-xs uppercase tracking-wider transition-all duration-200 shadow-sm group focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <DownloadSimple size={17} weight="bold" className="group-hover:-translate-y-0.5 transition-transform" />
              <span>Download CV</span>
            </a>
          </div>

          {/* Signature Chromatic Title */}
          <h1 className="font-display font-black text-5xl sm:text-7xl lg:text-8xl xl:text-9xl uppercase tracking-tighter leading-[0.85] chromatic-text text-foreground select-none">
            NATNAEL
            <br />
            TEWODROS
          </h1>

          {/* Sub-hero Subtitle & Dynamic Motion Text */}
          <div className="text-sm sm:text-lg font-medium tracking-widest uppercase text-muted-foreground max-w-xl">
            <MotionText texts={developerTitles} />
          </div>

        </div>

      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground/70 hover:text-foreground transition-colors group cursor-pointer"
        aria-label="Scroll to About section"
      >
        <span className="group-hover:tracking-[0.3em] transition-all">Scroll</span>
        <div className="w-0.5 h-6 bg-muted-foreground/40 group-hover:bg-foreground/70 rounded-full transition-colors" />
      </a>
    </section>
  );
};

export default Hero;
