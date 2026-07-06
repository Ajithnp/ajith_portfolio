import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { PORTFOLIO_DATA } from "@/lib/data";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const badgeVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.35, ease: "easeOut" } },
};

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
              Skills & Technologies
            </h2>
          </motion.div>

          {/* Skill groups */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {PORTFOLIO_DATA.skills.map((group, groupIndex) => (
              <motion.div
                key={group.category}
                variants={fadeUp}
                className="p-6 md:p-8 rounded-2xl bg-card border border-border/60 hover:border-primary/30 transition-colors group"
                data-testid={`skill-group-${group.category.toLowerCase().replace(/\s/g, "-")}`}
              >
                <div className="mb-6">
                  <span className="text-xs font-semibold text-primary uppercase tracking-widest">
                    0{groupIndex + 1}
                  </span>
                  <h3 className="text-xl font-bold font-display mt-1">{group.category}</h3>
                </div>
                <motion.div
                  variants={{ visible: { transition: { staggerChildren: 0.05, delayChildren: 0.1 * groupIndex } } }}
                  className="flex flex-wrap gap-2"
                >
                  {group.items.map((skill) => (
                    <motion.div key={skill} variants={badgeVariants}>
                      <Badge
                        variant="secondary"
                        className="text-sm px-3 py-1.5 rounded-lg font-medium hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-colors cursor-default"
                        data-testid={`badge-skill-${skill.toLowerCase().replace(/\s/g, "-")}`}
                      >
                        {skill}
                      </Badge>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
