import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiVite,
  SiGreensock,
  SiFramer,
  SiTailwindcss,
  SiShadcnui,
  SiHtml5,
  SiCss3,
  SiGo,
  SiSpringboot,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiPostgresql,
  SiPrisma,
  SiMongodb,
  SiDocker,
  SiGit,
  SiGithub,
  SiGooglecloud,
  SiVercel
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { VscVscode } from "react-icons/vsc";
import { CheckCircle, Code, Database, Gear, ArrowRight } from "@phosphor-icons/react";

// Official Cursor AI 3D Isometric Logo
const CursorIcon = ({ size = 26, className, style }: { size?: number; className?: string; style?: React.CSSProperties }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    style={style}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 1.5L3 6.7v10.6l9 5.2 9-5.2V6.7L12 1.5z"
      fill="currentColor"
      fillOpacity="0.12"
    />
    <path
      d="M12 2.2L4 6.8l8 4.6 8-4.6-8-4.6z"
      fill="currentColor"
      fillOpacity="0.9"
    />
    <path
      d="M3.5 7.7v8.8l7.5 4.3v-8.8L3.5 7.7z"
      fill="currentColor"
      fillOpacity="0.6"
    />
    <path
      d="M20.5 7.7l-7.5 4.3v8.8l7.5-4.3V7.7z"
      fill="currentColor"
      fillOpacity="0.4"
    />
    <path
      d="M12 2.2L4 6.8v8.8l8 4.6 8-4.6V6.8L12 2.2z"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <path
      d="M12 11.4V20.2M12 11.4L4 6.8M12 11.4L20 6.8"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
  </svg>
);

const stats = [
  { value: "3+", label: "Years Experience", code: "EXP" },
  { value: "15+", label: "Projects Completed", code: "PRJ" },
  { value: "100%", label: "Client Satisfaction", code: "CSAT" },
  { value: "24/7", label: "Dedicated Learning", code: "DEV" }
];

const categorizedSkills = [
  {
    category: "Frontend Development",
    icon: Code,
    colorClass: "bg-sky-500/10 text-sky-400 border-sky-500/20",
    count: "10 Technologies",
    skills: [
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "Vite", icon: SiVite, color: "#646CFF" },
      { name: "GSAP", icon: SiGreensock, color: "#88CE02" },
      { name: "Framer Motion", icon: SiFramer, color: "#0055FF" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "shadcn/ui", icon: SiShadcnui, color: "#ffffff" },
      { name: "HTML5 / CSS3", icon: SiHtml5, color: "#E34F26" }
    ]
  },
  {
    category: "Backend & Database",
    icon: Database,
    colorClass: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    count: "9 Technologies",
    skills: [
      { name: "Go (Golang)", icon: SiGo, color: "#00ADD8" },
      { name: "Spring Boot", icon: SiSpringboot, color: "#6DB33F" },
      { name: "Java", icon: FaJava, color: "#ED8B00" },
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", icon: SiExpress, color: "#ffffff" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "Prisma ORM", icon: SiPrisma, color: "#5A67D8" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" }
    ]
  },
  {
    category: "Tools & Infrastructure",
    icon: Gear,
    colorClass: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    count: "7 Tools",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#ffffff" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Google Cloud", icon: SiGooglecloud, color: "#4285F4" },
      { name: "Vercel", icon: SiVercel, color: "#ffffff" },
      { name: "VS Code", icon: VscVscode, color: "#007ACC" },
      { name: "Cursor AI", icon: CursorIcon, color: "#38BDF8" }
    ]
  }
];

const services = [
  {
    title: "FULL STACK WEB DEVELOPMENT",
    description: "Building responsive, modern web applications and portals with React, Next.js, TypeScript, and Spring Boot."
  },
  {
    title: "BACKEND & API ARCHITECTURE",
    description: "Designing robust backend services with Spring Boot and Node.js, secure database schemas with PostgreSQL/Prisma, and REST APIs."
  },
  {
    title: "IT SUPPORT & HARDWARE DIAGNOSTICS",
    description: "Troubleshooting operating systems, repairing desktop and laptop hardware components, network setup, and maintenance."
  }
];

const expectations = [
  { title: "Fullstack Development", icon: CheckCircle },
  { title: "Backend and API Architecture", icon: CheckCircle },
  { title: "UI/UX Implementation", icon: CheckCircle },
  { title: "AI Integration", icon: CheckCircle },
  { title: "DevOps and Deployment", icon: CheckCircle }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 border-t border-border/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground block mb-2 font-mono">
            02 / Capabilities & Metrics
          </span>
          <h2 className="font-display font-black text-4xl sm:text-6xl uppercase tracking-tight text-foreground">
            SKILLS & TECH STACK
          </h2>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-border/60 mb-20">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="flex flex-col p-5 rounded-2xl border border-border/60 bg-card/40 hover:bg-card hover:border-border transition-all duration-300 group"
            >
              <div className="flex items-center justify-between mb-3 text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                <span>0{idx + 1}</span>
                <span className="px-2 py-0.5 rounded bg-muted/60 text-muted-foreground font-semibold">
                  {stat.code}
                </span>
              </div>
              <span className="font-display font-black text-3xl sm:text-5xl lg:text-6xl text-foreground leading-none mb-2 group-hover:text-sky-400 transition-colors">
                {stat.value}
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Categorized Skills with Real Tool Icons on Hover */}
        <div className="mb-20 space-y-10">
          {categorizedSkills.map((group, groupIdx) => {
            const GroupIcon = group.icon;
            return (
              <div key={groupIdx} className="p-6 sm:p-8 rounded-2xl border border-border/60 bg-card/40">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-border/60">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl border ${group.colorClass}`}>
                      <GroupIcon size={22} weight="duotone" />
                    </div>
                    <h3 className="font-display font-bold text-lg sm:text-xl uppercase tracking-wide text-foreground">
                      {group.category}
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-muted/60 border border-border/60 text-muted-foreground font-semibold">
                    {group.count}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
                  {group.skills.map((skill, skillIdx) => {
                    const ToolIcon = skill.icon;
                    return (
                      <div
                        key={skillIdx}
                        className="flex flex-col items-center justify-center p-4 rounded-xl border border-border/60 bg-card hover:border-sky-400/60 hover:bg-muted/40 transition-all duration-200 group text-center cursor-default shadow-sm"
                      >
                        <div className="p-3 rounded-xl bg-muted/60 text-foreground group-hover:scale-110 transition-transform duration-200 mb-2.5 flex items-center justify-center">
                          <ToolIcon
                            size={26}
                            className="transition-colors duration-200 group-hover:[color:var(--brand-color)]"
                            style={{ "--brand-color": skill.color } as React.CSSProperties}
                          />
                        </div>
                        <span className="text-xs font-bold uppercase tracking-wider text-foreground group-hover:text-sky-400 transition-colors line-clamp-1">
                          {skill.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* What I Do List */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground font-mono">
              What I Do
            </h3>
            <span className="text-[10px] font-mono uppercase text-muted-foreground">
              Core Services & Specializations
            </span>
          </div>

          <div className="divide-y divide-border/60 border-y border-border/60">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="py-6 sm:py-7 flex flex-col md:flex-row md:items-center justify-between gap-4 group hover:px-3 hover:bg-card/40 transition-all duration-200 rounded-xl"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-sky-400 font-bold px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/20">
                    0{idx + 1}
                  </span>
                  <h4 className="font-display font-bold text-lg sm:text-xl uppercase tracking-wide text-foreground group-hover:text-sky-400 transition-colors">
                    {service.title}
                  </h4>
                </div>
                <div className="flex items-center gap-4 max-w-md">
                  <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
                    {service.description}
                  </p>
                  <ArrowRight
                    size={16}
                    weight="bold"
                    className="text-muted-foreground group-hover:text-sky-400 group-hover:translate-x-1 transition-all flex-shrink-0 hidden sm:block"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* What You Will Get */}
        <div className="pt-8 border-t border-border/60">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground font-mono">
              What You Will Get
            </h3>
            <span className="text-[10px] font-mono text-muted-foreground uppercase">
              Guaranteed Deliverables
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {expectations.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-3.5 rounded-xl border border-border/60 bg-card/60 hover:border-sky-400/60 hover:bg-card transition-all duration-200 shadow-sm group"
                >
                  <Icon size={20} weight="duotone" className="text-sky-400 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-foreground group-hover:text-sky-400 transition-colors">
                    {item.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;
