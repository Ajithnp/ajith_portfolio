import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { PORTFOLIO_DATA } from "@/lib/data";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13 } },
} as const;

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
} as const;

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
} as const;

export default function Projects() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="projects" className="py-28 md:py-36" data-testid="section-projects">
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
              Selected work
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display">
              Featured Projects
            </h2>
          </motion.div>

          {/* Projects grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {PORTFOLIO_DATA.projects.map((project, index) => (
              <motion.div
                key={project.title}
                variants={cardVariants}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="group relative flex flex-col p-7 rounded-2xl bg-card border border-border/60 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
                data-testid={`card-project-${index}`}
              >
                {/* Project number */}
                <span className="absolute top-6 right-6 text-4xl font-bold font-display text-border/40 group-hover:text-primary/20 transition-colors select-none">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Content */}
                <div className="flex-1 mb-6">
                  <h3 className="text-xl font-bold font-display mb-3 group-hover:text-primary transition-colors pr-10">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="text-xs rounded-md border-primary/20 text-primary bg-primary/5"
                      data-testid={`badge-tech-${tech.toLowerCase().replace(/\s/g, "-")}`}
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* Links */}
                <div className="flex flex-wrap items-center gap-3 border-t border-border/50 pt-5">
                  {/* Single repo */}
                  {'github' in project && project.github && project.github !== "#" && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="gap-2 text-muted-foreground hover:text-foreground px-0"
                      asChild
                      data-testid={`link-github-project-${index}`}
                    >
                      <a href={(project as { github: string }).github} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4" />
                        Code
                      </a>
                    </Button>
                  )}

                  {/* Split repos — Frontend */}
                  {'github_frontend' in project && (project as { github_frontend: string }).github_frontend && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="gap-2 text-muted-foreground hover:text-foreground px-0"
                      asChild
                      data-testid={`link-github-frontend-project-${index}`}
                    >
                      <a href={(project as { github_frontend: string }).github_frontend} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4" />
                        Frontend
                      </a>
                    </Button>
                  )}

                  {/* Split repos — Backend */}
                  {'github_backend' in project && (project as { github_backend: string }).github_backend && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="gap-2 text-muted-foreground hover:text-foreground px-0"
                      asChild
                      data-testid={`link-github-backend-project-${index}`}
                    >
                      <a href={(project as { github_backend: string }).github_backend} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4" />
                        Backend
                      </a>
                    </Button>
                  )}

                  {/* Live Demo */}
                  {project.live && project.live !== "#" && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="gap-2 text-muted-foreground hover:text-primary px-0"
                      asChild
                      data-testid={`link-live-project-${index}`}
                    >
                      <a href={project.live} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                    </Button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
