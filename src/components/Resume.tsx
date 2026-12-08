import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, GraduationCap, DownloadSimple, CalendarBlank, MapPinLine, CaretRight } from "@phosphor-icons/react";

interface TimelineItem {
  title: string;
  company: string;
  date: string;
  location: string;
  summary?: string;
  details?: string[];
}

const workExperience: TimelineItem[] = [
  {
    title: "Software Engineer",
    company: "Information Network Security Administration (INSA)",
    date: "07/2025 – Present",
    location: "Addis Ababa, Ethiopia",
    summary:
      "Full-stack developer building secure internal systems for one of Ethiopia's key national security institutions.",
    details: [
      "Build and maintain backend services and REST APIs with Spring Boot.",
      "Develop responsive admin dashboards and interfaces with React + Vite.",
      "Implement secure admin authentication and access control.",
      "Design security monitoring and incident logging features.",
      "Automate log processing and analysis with Python."
    ]
  },
  {
    title: "Hardware Maintenance Technician",
    company: "Next Generation Private Company",
    date: "09/2024 – 07/2025",
    location: "Addis Ababa, Ethiopia",
    details: [
      "Diagnosed and fixed issues with desktops, laptops, and peripheral devices.",
      "Performed regular maintenance, hardware upgrades, and detailed repair logs.",
      "Collaborated with team members to resolve technical hardware and network bottlenecks."
    ]
  },
  {
    title: "Developer Intern",
    company: "Information Network Security Administration (INSA)",
    date: "08/2022 – 10/2022",
    location: "Addis Ababa, Ethiopia",
    details: [
      "Built web applications using Java and ASP.NET focusing on secure CRUD operations.",
      "Developed database structures and enhanced basic network security protocols."
    ]
  }
];

const education: TimelineItem[] = [
  {
    title: "ALX Pathway Program",
    company: "ALX, Online / Remote",
    date: "Oct 2024 – Aug 2025",
    location: "Remote",
    details: [
      "Rigorous professional foundation program focused on software engineering, problem solving, and international tech standards."
    ]
  },
  {
    title: "B.Sc. in Information Technology",
    company: "Assosa University",
    date: "10/2019 – 07/2024",
    location: "Assosa, Ethiopia",
    details: [
      "Graduated with a Bachelor's degree in IT with distinction (CGPA 3.26, Passed National Exit Exam).",
      "Core focus on software architecture, database management, and computer networks."
    ]
  }
];

const Resume = () => {
  const [tab, setTab] = useState<"work" | "education">("work");
  const timelineData = tab === "work" ? workExperience : education;

  return (
    <section id="resume" className="py-24 border-t border-border/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground block mb-2 font-mono">
              03 / Background & Journey
            </span>
            <h2 className="font-display font-black text-4xl sm:text-6xl uppercase tracking-tight text-foreground">
              RESUME & EXPERIENCE
            </h2>
          </div>

          <a
            href="/Natnael-Tewodros-Resume.pdf"
            download="Natnael-Tewodros-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border bg-foreground text-background font-semibold text-xs uppercase tracking-wider hover:opacity-90 active:scale-95 transition-all shadow-md self-start md:self-auto focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none group"
          >
            <DownloadSimple size={18} weight="bold" className="group-hover:-translate-y-0.5 transition-transform" />
            <span>Download CV</span>
          </a>
        </div>

        {/* Tab Selector Buttons with Animated Pill */}
        <div className="flex items-center gap-2 mb-12 p-1.5 rounded-full border border-border/80 bg-card/60 w-fit">
          <button
            onClick={() => setTab("work")}
            className={`relative flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
              tab === "work" ? "text-background" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab === "work" && (
              <motion.div
                layoutId="resumeTabHighlight"
                className="absolute inset-0 bg-foreground rounded-full shadow-sm"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              <Briefcase size={16} weight={tab === "work" ? "fill" : "duotone"} />
              <span>Work Experience</span>
              <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${tab === "work" ? "bg-background/20 text-background" : "bg-muted text-muted-foreground"}`}>
                3
              </span>
            </span>
          </button>

          <button
            onClick={() => setTab("education")}
            className={`relative flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
              tab === "education" ? "text-background" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab === "education" && (
              <motion.div
                layoutId="resumeTabHighlight"
                className="absolute inset-0 bg-foreground rounded-full shadow-sm"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              <GraduationCap size={16} weight={tab === "education" ? "fill" : "duotone"} />
              <span>Education</span>
              <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${tab === "education" ? "bg-background/20 text-background" : "bg-muted text-muted-foreground"}`}>
                2
              </span>
            </span>
          </button>
        </div>

        {/* Timeline Items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            {timelineData.map((item, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-2xl border border-border/60 bg-card hover:border-foreground/30 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/60 pb-4 mb-5">
                  <div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl uppercase tracking-wide text-foreground group-hover:text-sky-400 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mt-1">
                      {item.company}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-muted-foreground">
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-muted/60 border border-border/40 text-[11px]">
                      <CalendarBlank size={14} weight="duotone" className="text-sky-400" />
                      {item.date}
                    </span>
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-muted/60 border border-border/40 text-[11px]">
                      <MapPinLine size={14} weight="duotone" className="text-rose-400" />
                      {item.location}
                    </span>
                  </div>
                </div>

                {item.summary && (
                  <p className="max-w-3xl text-sm text-foreground/80 leading-relaxed">
                    {item.summary}
                  </p>
                )}

                {item.details && item.details.length > 0 && (
                  <ul className="space-y-3 text-sm text-foreground/80 leading-relaxed">
                    {item.details.map((detail, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-2.5">
                        <CaretRight size={15} weight="bold" className="text-sky-400 mt-1 flex-shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Resume;
