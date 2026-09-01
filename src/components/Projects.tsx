import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Image, Sparkle, X, ArrowsOut, SquaresFour, FilmStrip } from "@phosphor-icons/react";

interface Project {
  title: string;
  category: string;
  platform: string;
  description: string;
  tech: string[];
  image: string;
  github: string;
  demo: string;
  badge: string;
}

const projectsList: Project[] = [
  {
    title: "Ekub Platform",
    category: "Financial App",
    platform: "React / Node.js",
    description: "Financial saving circle platform with group payments, draw schedules, and transaction tracking.",
    tech: ["React", "TypeScript", "Express", "Prisma", "PostgreSQL"],
    image: "/assets/project2.png",
    github: "https://github.com/Natnael-Tewodros/Ekub",
    demo: "#",
    badge: "Active Project"
  },
  {
    title: "ID Management System",
    category: "Security & Credentials",
    platform: "Spring Boot / Next.js",
    description: "Team project for secure identity management, credential verification, and role-based access control.",
    tech: ["Spring Boot", "Next.js", "PostgreSQL", "Docker"],
    image: "/assets/project2.png",
    github: "https://github.com/Natnael-Tewodros",
    demo: "#",
    badge: "Team Project"
  },
  {
    title: "Careu General Trading",
    category: "E-Commerce & Import",
    platform: "React / Tailwind",
    description: "Enterprise web platform for product catalogs, import/export services, and inquiries.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Node.js"],
    image: "/assets/project2.png",
    github: "https://github.com/Natnael-Tewodros",
    demo: "#",
    badge: "Commercial"
  },
  {
    title: "Feedback System (FMS)",
    category: "Enterprise Analytics",
    platform: "Spring Boot / Next.js",
    description: "Centralized platform to collect, analyze, and process institutional client and employee feedback.",
    tech: ["Spring Boot", "Next.js", "PostgreSQL", "Docker"],
    image: "/assets/project2.png",
    github: "https://github.com/Natnael-Tewodros",
    demo: "#",
    badge: "Full-Stack"
  },
  {
    title: "Daycare Management",
    category: "Education & Operations",
    platform: "Spring Boot / Next.js",
    description: "Operations platform for child records, attendance, staff coordination, and parent communication.",
    tech: ["Spring Boot", "Next.js", "Docker", "PostgreSQL"],
    image: "/assets/project2.png",
    github: "https://github.com/Natnael-Tewodros",
    demo: "#",
    badge: "Full-Stack"
  }
];

const Projects = () => {
  const [viewMode, setViewMode] = useState<"marquee" | "grid">("marquee");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Close modal on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Multiply items for continuous looping track
  const marqueeItems = [...projectsList, ...projectsList, ...projectsList];

  return (
    <section id="projects" className="py-24 border-t border-border/60 relative bg-background overflow-hidden">
      
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground block mb-2 font-mono">
              04 / Portfolio Showcase
            </span>
            <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-foreground">
              WORK SHOWCASE
            </h2>
          </div>

          {/* View Mode Toggle Controls */}
          <div className="flex items-center gap-2 p-1.5 rounded-full border border-border/80 bg-card/60 w-fit self-start md:self-auto">
            <button
              onClick={() => setViewMode("marquee")}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                viewMode === "marquee"
                  ? "bg-foreground text-background shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              title="Continuous Marquee Carousel"
            >
              <FilmStrip size={14} weight="duotone" />
              <span>Marquee</span>
            </button>

            <button
              onClick={() => setViewMode("grid")}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                viewMode === "grid"
                  ? "bg-foreground text-background shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              title="Grid View (Browse all)"
            >
              <SquaresFour size={14} weight="duotone" />
              <span>Grid ({projectsList.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Render Mode: Marquee or Grid */}
      {viewMode === "marquee" ? (
        <div className="w-full relative hero-carousel-container py-4">
          <div className="carousel-track-scroll flex gap-6 w-max">
            {marqueeItems.map((item, idx) => (
              <article
                key={idx}
                className="w-[320px] sm:w-[360px] flex-shrink-0 rounded-2xl border border-border/70 bg-card p-5 shadow-lg hover:border-sky-400/60 hover:shadow-2xl hover:scale-[1.01] transition-all duration-300 flex flex-col justify-between group"
              >
                {/* Card Header & Badges */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-[10px] font-bold uppercase tracking-wider">
                      <Sparkle size={12} weight="fill" />
                      {item.badge}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                      {item.platform}
                    </span>
                  </div>

                  <h3 className="font-display font-black text-xl uppercase tracking-tight text-foreground group-hover:text-sky-400 transition-colors mb-1.5">
                    {item.title}
                  </h3>
                  <span className="text-[11px] font-mono text-muted-foreground uppercase tracking-widest block mb-3">
                    {item.category}
                  </span>

                  <p className="text-xs text-foreground/80 leading-relaxed line-clamp-3 mb-4">
                    {item.description}
                  </p>
                </div>

                {/* Tech Stack & Actions */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {item.tech.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded-full border border-border/60 bg-muted/40 text-[9px] font-semibold uppercase tracking-wider text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 pt-3 border-t border-border/60">
                    <button
                      onClick={() => setSelectedProject(item)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border bg-foreground text-background hover:opacity-90 active:scale-95 text-[11px] font-semibold uppercase tracking-wider transition-all duration-200 shadow-sm focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                    >
                      <Image size={15} weight="duotone" />
                      <span>View Image</span>
                    </button>
                  </div>
                </div>

              </article>
            ))}
          </div>
        </div>
      ) : (
        /* Static Grid View */
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
            {projectsList.map((item, idx) => (
              <article
                key={idx}
                className="rounded-2xl border border-border/70 bg-card p-6 shadow-md hover:border-sky-400/60 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-[10px] font-bold uppercase tracking-wider">
                      <Sparkle size={12} weight="fill" />
                      {item.badge}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                      {item.platform}
                    </span>
                  </div>

                  <h3 className="font-display font-black text-2xl uppercase tracking-tight text-foreground group-hover:text-sky-400 transition-colors mb-1.5">
                    {item.title}
                  </h3>
                  <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest block mb-3">
                    {item.category}
                  </span>

                  <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {item.tech.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-full border border-border/60 bg-muted/40 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 pt-4 border-t border-border/60">
                    <button
                      onClick={() => setSelectedProject(item)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-foreground text-background hover:opacity-90 active:scale-95 text-xs font-semibold uppercase tracking-wider transition-all duration-200 shadow-sm focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                    >
                      <Image size={16} weight="duotone" />
                      <span>View Image</span>
                    </button>
                  </div>
                </div>

              </article>
            ))}
          </div>
        </div>
      )}

      {/* Lightbox / Modal Image Preview */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-background/80 backdrop-blur-xl"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="relative w-full max-w-4xl rounded-3xl border border-border bg-card shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-4 sm:p-6 border-b border-border/60 bg-muted/30 shrink-0">
                <div className="flex items-center gap-3">
                  <span className="p-2 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
                    <Image size={20} weight="duotone" />
                  </span>
                  <div>
                    <h4 className="font-display font-bold text-lg sm:text-xl uppercase text-foreground leading-none">
                      {selectedProject.title}
                    </h4>
                    <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest mt-1 block">
                      {selectedProject.category} • {selectedProject.platform}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={selectedProject.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                    title="Open full image in new tab"
                  >
                    <ArrowsOut size={18} weight="bold" />
                  </a>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Close preview"
                  >
                    <X size={18} weight="bold" />
                  </button>
                </div>
              </div>

              {/* Modal Body with Image */}
              <div className="p-4 sm:p-6 overflow-y-auto flex-1 flex flex-col items-center justify-center bg-background/50">
                <div className="w-full rounded-2xl overflow-hidden border border-border/80 bg-muted/20 shadow-inner">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-auto max-h-[60vh] object-contain rounded-xl"
                  />
                </div>

                {/* Tech Chips */}
                <div className="flex flex-wrap items-center justify-center gap-2 mt-4 w-full">
                  {selectedProject.tech.map((t, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full border border-border/60 bg-card text-xs font-mono uppercase text-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Projects;
