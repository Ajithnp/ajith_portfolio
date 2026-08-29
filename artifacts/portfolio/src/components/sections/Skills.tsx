import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiRedux,
  SiNodedotjs,
  SiPostgresql,
  SiGraphql,
  SiPrisma,
  SiMongodb,
  SiExpress,
  SiDocker,
  SiSocket,
  SiGit,
  SiFirebase,
  SiRedis,
  SiFigma,
  SiVercel,
  SiGithubactions,
  SiHtml5,
  SiCss,
  SiNestjs,
  SiReactquery,
  SiCloudinary,
  SiJsonwebtokens,
  SiGithub,
  SiRender,
} from "react-icons/si";
import { TbApi, TbInfinity, TbBrandCpp, TbHierarchy } from "react-icons/tb";

// Frontend
const frontendStack = [
  { name: "HTML5", icon: SiHtml5, hoverClass: "group-hover:text-[#E34F26]", glowClass: "group-hover:bg-[#E34F26]/10" },
  { name: "CSS3", icon: SiCss, hoverClass: "group-hover:text-[#1572B6]", glowClass: "group-hover:bg-[#1572B6]/10" },
  { name: "JavaScript", icon: SiJavascript, hoverClass: "group-hover:text-[#F7DF1E]", glowClass: "group-hover:bg-[#F7DF1E]/10" },
  { name: "TypeScript", icon: SiTypescript, hoverClass: "group-hover:text-[#3178C6]", glowClass: "group-hover:bg-[#3178C6]/10" },
  { name: "React", icon: SiReact, hoverClass: "group-hover:text-[#61DAFB]", glowClass: "group-hover:bg-[#61DAFB]/10" },
  { name: "TailwindCSS", icon: SiTailwindcss, hoverClass: "group-hover:text-[#06B6D4]", glowClass: "group-hover:bg-[#06B6D4]/10" },
  { name: "Redux", icon: SiRedux, hoverClass: "group-hover:text-[#764ABC]", glowClass: "group-hover:bg-[#764ABC]/10" },
  { name: "Zustand", icon: SiReact, hoverClass: "group-hover:text-[#452A20]", glowClass: "group-hover:bg-[#452A20]/10" },
  { name: "TanStack Query", icon: SiReactquery, hoverClass: "group-hover:text-[#FF4154]", glowClass: "group-hover:bg-[#FF4154]/10" },
  { name: "Framer Motion", icon: SiReact, hoverClass: "group-hover:text-[#F107A3]", glowClass: "group-hover:bg-[#F107A3]/10" },
  { name: "Figma", icon: SiFigma, hoverClass: "group-hover:text-[#F24E1E]", glowClass: "group-hover:bg-[#F24E1E]/10" },
];

// Backend
const backendStack = [
  { name: "Node.js", icon: SiNodedotjs, hoverClass: "group-hover:text-[#5FA04E]", glowClass: "group-hover:bg-[#5FA04E]/10" },
  { name: "Express", icon: SiExpress, hoverClass: "group-hover:text-foreground", glowClass: "group-hover:bg-foreground/5" },
  { name: "NestJS", icon: SiNestjs, hoverClass: "group-hover:text-[#E0234E]", glowClass: "group-hover:bg-[#E0234E]/10" },
  { name: "REST APIs", icon: TbApi, hoverClass: "group-hover:text-[#00CC88]", glowClass: "group-hover:bg-[#00CC88]/10" },
  { name: "Socket.IO", icon: SiSocket, hoverClass: "group-hover:text-[#FFCA28]", glowClass: "group-hover:bg-[#FFCA28]/10" },
  { name: "JWT", icon: SiJsonwebtokens, hoverClass: "group-hover:text-[#D63AFF]", glowClass: "group-hover:bg-[#D63AFF]/10" },
  { name: "PostgreSQL", icon: SiPostgresql, hoverClass: "group-hover:text-[#4169E1]", glowClass: "group-hover:bg-[#4169E1]/10" },
  { name: "MongoDB", icon: SiMongodb, hoverClass: "group-hover:text-[#47A248]", glowClass: "group-hover:bg-[#47A248]/10" },
  { name: "Redis", icon: SiRedis, hoverClass: "group-hover:text-[#D82C20]", glowClass: "group-hover:bg-[#D82C20]/10" },
  { name: "Firebase", icon: SiFirebase, hoverClass: "group-hover:text-[#FFCA28]", glowClass: "group-hover:bg-[#FFCA28]/10" },
  { name: "Cloudinary", icon: SiCloudinary, hoverClass: "group-hover:text-[#3448C5]", glowClass: "group-hover:bg-[#3448C5]/10" },
];

// DevOps & Tools
const devopsStack = [
  { name: "Git", icon: SiGit, hoverClass: "group-hover:text-[#F05032]", glowClass: "group-hover:bg-[#F05032]/10" },
  { name: "GitHub", icon: SiGithub, hoverClass: "group-hover:text-foreground", glowClass: "group-hover:bg-foreground/5" },
  { name: "Docker", icon: SiDocker, hoverClass: "group-hover:text-[#2496ED]", glowClass: "group-hover:bg-[#2496ED]/10" },
  { name: "GitHub Actions", icon: SiGithubactions, hoverClass: "group-hover:text-[#2088FF]", glowClass: "group-hover:bg-[#2088FF]/10" },
  { name: "CI/CD", icon: TbInfinity, hoverClass: "group-hover:text-[#2088FF]", glowClass: "group-hover:bg-[#2088FF]/10" },
  { 
    name: "AWS", 
    icon: (props: React.ComponentProps<"svg">) => (
      <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ), 
    hoverClass: "group-hover:text-[#FF9900]", 
    glowClass: "group-hover:bg-[#FF9900]/10" 
  },
  { name: "Vercel", icon: SiVercel, hoverClass: "group-hover:text-foreground", glowClass: "group-hover:bg-foreground/5" },
  { name: "Render", icon: SiRender, hoverClass: "group-hover:text-[#46E3B7]", glowClass: "group-hover:bg-[#46E3B7]/10" },
];

// Concepts & Other
const conceptsStack: { name: string; icon: React.ComponentType<React.SVGProps<SVGSVGElement>> | null; hoverClass: string; glowClass: string; abbr?: string }[] = [
  { name: "OOP", icon: TbHierarchy, hoverClass: "group-hover:text-[#F7DF1E]", glowClass: "group-hover:bg-[#F7DF1E]/10" },
  { name: "SOLID", icon: null, abbr: "SOLID", hoverClass: "group-hover:text-[#00599C]", glowClass: "group-hover:bg-[#00599C]/10" },
  { name: "DSA", icon: null, abbr: "DSA", hoverClass: "group-hover:text-[#00CC88]", glowClass: "group-hover:bg-[#00CC88]/10" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
} as const;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
} as const;

const badgeVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.35, ease: "easeOut" } },
} as const;

const groups = [
  { label: "Frontend", stack: frontendStack },
  { label: "Backend", stack: backendStack },
  { label: "DevOps & Tools", stack: devopsStack },
  { label: "Concepts", stack: conceptsStack },
];

export default function Skills() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="skills" className="py-28 md:py-36 bg-muted/20" data-testid="section-skills">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Header */}
          <motion.div variants={fadeUp} className="text-center mb-16">
            <p className="text-sm font-medium text-primary uppercase tracking-widest mb-3">
              What I work with
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display">
              Skills &amp; Technologies
            </h2>
          </motion.div>

          {/* Categorized Tech Stack */}
          <motion.div
            variants={fadeUp}
            className="mt-24 pt-16 border-t border-border/40 max-w-5xl mx-auto space-y-14"
          >
            {groups.map(({ label, stack }) => (
              <div key={label}>
                {/* Category Label */}
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground/60 mb-5 pl-1">
                  {label}
                </p>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 justify-items-center">
                  {stack.map((tech) => {
                    const IconComponent = tech.icon;
                    return (
                      <motion.div
                        key={tech.name}
                        variants={badgeVariants}
                        className="group relative flex flex-col items-center justify-center p-4 rounded-xl bg-card border border-border/40 hover:border-primary/20 transition-all duration-300 w-full aspect-square hover:shadow-md hover:-translate-y-1 cursor-default"
                      >
                     
                        <div className={`absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${tech.glowClass} pointer-events-none`} />

                       
                        {IconComponent ? (
                          <IconComponent className={`w-8 h-8 md:w-10 md:h-10 text-muted-foreground/80 ${tech.hoverClass} transition-all duration-300 mb-2 z-10`} />
                        ) : (
                          <span className={`text-lg md:text-xl font-bold font-mono text-muted-foreground/80 ${tech.hoverClass} transition-all duration-300 mb-2 z-10`}>
                            {'abbr' in tech ? tech.abbr : tech.name}
                          </span>
                        )}

                        {/* Name */}
                        <span className="text-[11px] md:text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors duration-300 text-center z-10">
                          {tech.name}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
