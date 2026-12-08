import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Image,
  Sparkle,
  X,
  ArrowsOut,
  SquaresFour,
  FilmStrip,
  ShieldCheck,
  GithubLogo,
  LockKey,
  Target
} from "@phosphor-icons/react";

interface Project {
  title: string;
  category: string;
  type: "side_project" | "company_project";
  platform: string;
  description: string;
  tech: string[];
  image?: string;
  github?: string;
  demo?: string;
  badge: string;
  objective?: string;
  okrs?: string[];
}

const projectsList: Project[] = [
  {
    title: "OKR (Objective Key Results)",
    category: "Company Plan · OKRs",
    type: "company_project",
    platform: "INSA / Python",
    description: "Current company plan for internal security operations.",
    tech: ["Python", "Security", "Auth", "Audits"],
    badge: "Company Work",
    objective:
      "Make INSA's internal security operations measurable, secure, and efficient.",
    okrs: [
      "Every critical internal service is covered by monitoring and incident logging.",
      "Every administrative dashboard uses reviewed authentication and access controls.",
      "Manual log-review time drops by 20% through Python automation.",
      "All data-protection findings from code reviews and audits are closed."
    ]
  },
  {
    title: "Ekub Platform",
    category: "Financial App",
    type: "side_project",
    platform: "React / Node.js",
    description: "Financial saving circle platform with group payments, draw schedules, and real-time transaction tracking.",
    tech: ["React", "TypeScript", "Express", "Prisma", "PostgreSQL"],
    image: "/assets/ekub.jpg",
    github: "https://github.com/Natnael-Tewodros/Ekub",
    demo: "#",
    badge: "Side Project"
  },
  {
    title: "ID Management System",
    category: "Security & Credentials",
    type: "company_project",
    platform: "Spring Boot / Next.js",
    description: "Enterprise system for secure identity management, credential verification, and role-based access control.",
    tech: ["Spring Boot", "Next.js", "PostgreSQL", "Docker"],
    badge: "Company Work"
  },
  {
    title: "Careu General Trading",
    category: "E-Commerce & Import",
    type: "company_project",
    platform: "React / Tailwind",
    description: "Commercial enterprise web platform for product catalogs, import/export operations, and customer inquiries.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Node.js"],
    badge: "Company Work"
  },
  {
    title: "Feedback System (FMS)",
    category: "Enterprise Analytics",
    type: "company_project",
    platform: "Spring Boot / Next.js",
    description: "Centralized analytics platform to collect, analyze, and process institutional client and employee feedback.",
    tech: ["Spring Boot", "Next.js", "PostgreSQL", "Docker"],
    badge: "Company Work"
  },
  {
    title: "Daycare Management",
    category: "Education & Operations",
    type: "company_project",
    platform: "Spring Boot / Next.js",
    description: "Operations platform for child records, attendance, staff coordination, and parent communication workflows.",
    tech: ["Spring Boot", "Next.js", "Docker", "PostgreSQL"],
    badge: "Company Work"
  },
  {
    title: "Personal Developer Portfolio",
    category: "Web Application",
    type: "side_project",
    platform: "React / Vite",
    description: "Responsive personal portfolio built to showcase full-stack projects, technical skillsets, professional background, and contact channels.",
    tech: ["React", "TypeScript", "Tailwind CSS"],
    image: "/assets/portfolio.png",
    github: "https://github.com/Natnael-Tewodros/portfolio_v2",
    demo: "#",
    badge: "Side Project"
  }
];

// Compact OKR list used inside the current company-work project card.
const ProjectOkrList: React.FC<{
  objective?: string;
  okrs: string[];
  compact?: boolean;
}> = ({ objective, okrs, compact = false }) => (
  <div className={compact ? "mb-3" : "mb-5"}>
    {objective && (
      <div className="mb-3">
        <div className="mb-1 text-[9px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
          Objective
        </div>
        <p
          className={`font-semibold text-foreground ${
            compact ? "text-[11px] leading-snug" : "text-xs leading-relaxed"
          }`}
        >
          {objective}
        </p>
      </div>
    )}
    <div className="mb-1.5 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
      <Target size={11} weight="duotone" />
      Key Results
    </div>
    <ul className={compact ? "space-y-2" : "space-y-2.5"}>
      {okrs.map((okr, index) => (
        <li
          key={index}
          className={`flex gap-2 text-foreground/80 ${
            compact ? "text-[11px] leading-snug" : "text-xs leading-relaxed"
          }`}
        >
          <span className="pt-0.5 font-mono text-[9px] font-semibold text-sky-600/80 dark:text-sky-400/80">
            KR{String(index + 1).padStart(2, "0")}
          </span>
          <span>{okr}</span>
        </li>
      ))}
    </ul>
  </div>
);

// 3D Floating Glass Card with dynamic specular glare & perspective tilt
const Glass3DCard: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = "" }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotX, setRotX] = useState(0);
  const [rotY, setRotY] = useState(0);
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rX = ((y - centerY) / centerY) * -5;
    const rY = ((x - centerX) / centerX) * 5;

    setRotX(rX);
    setRotY(rY);
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.12,
    });
  };

  const handleMouseLeave = () => {
    setRotX(0);
    setRotY(0);
    setGlare({ x: 50, y: 50, opacity: 0 });
  };

  return (
    <div style={{ perspective: "1100px" }} className="h-full w-full">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(0)`,
          transition: "transform 0.15s ease-out",
          transformStyle: "preserve-3d",
        }}
        className={`group relative rounded-3xl border border-border/80 bg-card/70 backdrop-blur-xl shadow-xl hover:shadow-2xl hover:border-sky-400/50 transition-colors duration-300 overflow-hidden ${className}`}
      >
        {/* Specular Glass Glare Reflection Layer */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300 z-10"
          style={{
            background: `radial-gradient(circle 280px at ${glare.x}% ${glare.y}%, rgba(255, 255, 255, ${glare.opacity}), transparent 70%)`,
          }}
        />
        {children}
      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  const [viewMode, setViewMode] = useState<"marquee" | "grid">("marquee");
  const [filterType, setFilterType] = useState<"all" | "side_project" | "company_project">("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Close modal on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredProjects = projectsList.filter((p) => {
    if (filterType === "all") return true;
    return p.type === filterType;
  });

  const marqueeItems = [...filteredProjects, ...filteredProjects, ...filteredProjects];

  return (
    <section id="projects" className="py-24 border-t border-border/60 relative bg-background/50 overflow-hidden">
      
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground block mb-2 font-mono">
              04 / Portfolio Showcase
            </span>
            <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-foreground">
              WORK & PROJECTS
            </h2>
          </div>

          {/* View Mode & Filter Controls */}
          <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 p-1 rounded-full border border-border/80 bg-card/60">
              <button
                onClick={() => setFilterType("all")}
                className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                  filterType === "all"
                    ? "bg-foreground text-background shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                All ({projectsList.length})
              </button>
              <button
                onClick={() => setFilterType("side_project")}
                className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                  filterType === "side_project"
                    ? "bg-foreground text-background shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Side Projects
              </button>
              <button
                onClick={() => setFilterType("company_project")}
                className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                  filterType === "company_project"
                    ? "bg-foreground text-background shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Company Work
              </button>
            </div>

            {/* Layout Toggle (Marquee / Grid) */}
            <div className="flex items-center gap-1 p-1 rounded-full border border-border/80 bg-card/60">
              <button
                onClick={() => setViewMode("marquee")}
                className={`p-1.5 rounded-full transition-all ${
                  viewMode === "marquee"
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                title="Marquee Loop"
                aria-label="Marquee view"
              >
                <FilmStrip size={16} weight="duotone" />
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`p-1.5 rounded-full transition-all ${
                  viewMode === "grid"
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                title="Grid View"
                aria-label="Grid view"
              >
                <SquaresFour size={16} weight="duotone" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Render Mode: Continuous 3D Glass Marquee or 3D Glass Grid */}
      {viewMode === "marquee" ? (
        <div className="w-full relative hero-carousel-container py-6">
          <div className="carousel-track-scroll flex gap-6 w-max px-4">
            {marqueeItems.map((item, idx) => (
              <div key={idx} className="w-[330px] sm:w-[380px] flex-shrink-0">
                <Glass3DCard className="p-6 flex flex-col justify-between h-[460px]">
                  {/* Card Header & Badges */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      {item.type === "company_project" ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
                          <ShieldCheck size={13} weight="fill" />
                          <span>{item.badge}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-[10px] font-bold uppercase tracking-wider">
                          <Sparkle size={12} weight="fill" />
                          <span>{item.badge}</span>
                        </span>
                      )}
                      <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                        {item.platform}
                      </span>
                    </div>

                    <h3 className="font-display font-black text-xl uppercase tracking-tight text-foreground group-hover:text-sky-400 transition-colors mb-1.5">
                      {item.title}
                    </h3>
                    <span className="text-[11px] font-mono text-muted-foreground uppercase tracking-widest block mb-3.5">
                      {item.category}
                    </span>

                    {item.okrs ? (
                      <ProjectOkrList
                        objective={item.objective}
                        okrs={item.okrs}
                        compact
                      />
                    ) : (
                      <p className="text-xs text-foreground/80 leading-relaxed line-clamp-3 mb-4">
                        {item.description}
                      </p>
                    )}
                  </div>

                  {/* Tech Stack & Action Footer */}
                  <div>
                    {!item.okrs && (
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {item.tech.map((t, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-0.5 rounded-full border border-border/60 bg-muted/40 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-border/60">
                      {item.okrs ? (
                        <>
                          <span className="flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            In progress
                          </span>
                          <span className="text-[9px] font-mono uppercase tracking-wider text-muted-foreground">
                            07/2025 – Present
                          </span>
                        </>
                      ) : item.type === "side_project" ? (
                        <div className="flex items-center gap-2">
                          {item.image && (
                            <button
                              onClick={() => setSelectedProject(item)}
                              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-border bg-foreground text-background hover:opacity-90 active:scale-95 text-[11px] font-semibold uppercase tracking-wider transition-all duration-200 shadow-sm"
                            >
                              <Image size={15} weight="duotone" />
                              <span>View Image</span>
                            </button>
                          )}
                          {item.github && (
                            <a
                              href={item.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 rounded-full border border-border/80 bg-card hover:bg-foreground hover:text-background text-muted-foreground transition-colors"
                              title="View Code Repository"
                            >
                              <GithubLogo size={15} weight="duotone" />
                            </a>
                          )}
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-[11px] font-mono text-muted-foreground">
                          <LockKey size={14} weight="duotone" className="text-emerald-400" />
                          <span>Enterprise Architecture</span>
                        </div>
                      )}
                    </div>
                  </div>
                </Glass3DCard>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Static 3D Glass Grid View */
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
            {filteredProjects.map((item, idx) => (
              <Glass3DCard key={idx} className="p-7 flex flex-col justify-between min-h-[380px]">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    {item.type === "company_project" ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
                        <ShieldCheck size={14} weight="fill" />
                        <span>{item.badge}</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-[10px] font-bold uppercase tracking-wider">
                        <Sparkle size={13} weight="fill" />
                        <span>{item.badge}</span>
                      </span>
                    )}
                    <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                      {item.platform}
                    </span>
                  </div>

                  <h3 className="font-display font-black text-2xl uppercase tracking-tight text-foreground mb-2">
                    {item.title}
                  </h3>
                  <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest block mb-4">
                    {item.category}
                  </span>

                  {item.okrs ? (
                    <ProjectOkrList
                      objective={item.objective}
                      okrs={item.okrs}
                    />
                  ) : (
                    <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed mb-6">
                      {item.description}
                    </p>
                  )}
                </div>

                <div>
                  {!item.okrs && (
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
                  )}

                  <div className="flex items-center justify-between gap-2 pt-4 border-t border-border/60">
                    {item.okrs ? (
                      <>
                        <span className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          In progress
                        </span>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                          07/2025 – Present
                        </span>
                      </>
                    ) : item.type === "side_project" ? (
                      <div className="flex items-center gap-3">
                        {item.image && (
                          <button
                            onClick={() => setSelectedProject(item)}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-foreground text-background hover:opacity-90 active:scale-95 text-xs font-semibold uppercase tracking-wider transition-all duration-200 shadow-sm"
                          >
                            <Image size={16} weight="duotone" />
                            <span>View Image</span>
                          </button>
                        )}
                        {item.github && (
                          <a
                            href={item.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-full border border-border/80 bg-card hover:bg-foreground hover:text-background text-muted-foreground transition-colors"
                            title="View GitHub Repository"
                          >
                            <GithubLogo size={16} weight="duotone" />
                          </a>
                        )}
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                        <LockKey size={15} weight="duotone" className="text-emerald-400" />
                        <span>Protected Enterprise System</span>
                      </div>
                    )}
                  </div>
                </div>
              </Glass3DCard>
            ))}
          </div>
        </div>
      )}

      {/* Lightbox / Modal Image Preview for Side Projects */}
      <AnimatePresence>
        {selectedProject && selectedProject.image && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-background/85 backdrop-blur-xl"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="relative w-full max-w-4xl rounded-3xl border border-border bg-card/95 backdrop-blur-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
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

              {/* Modal Body */}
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
