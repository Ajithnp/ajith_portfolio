import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { PORTFOLIO_DATA } from "@/lib/data";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
} as const;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
} as const;

const slideLeft = (isEven: boolean) => ({
  hidden: { opacity: 0, x: isEven ? 40 : -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: "easeOut" } },
} as const);

export default function Education() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="experience" className="py-28 md:py-36 bg-muted/20" data-testid="section-experience">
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
              Academic Journey
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display">
              Education
            </h2>
          </motion.div>

          {/* Timeline */}
          <div className="relative max-w-3xl mx-auto">
            {/* Center line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-border to-transparent -translate-x-1/2" />

            <div className="flex flex-col gap-12">
              {PORTFOLIO_DATA.experience.map((item, index) => {
                const isEven = index % 2 === 0;
                return (
                  <motion.div
                    key={item.company}
                    variants={slideLeft(isEven)}
                    className={`relative flex flex-col md:flex-row gap-8 ${isEven ? "md:flex-row-reverse" : ""}`}
                    data-testid={`experience-item-${index}`}
                  >
                    {/* Dot on center line */}
                    <div className="hidden md:flex absolute left-1/2 top-6 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background z-10" />

                    {/* Content side */}
                    <div className={`md:w-[calc(50%-2rem)] ${isEven ? "md:pr-8" : "md:pl-8"}`}>
                      <div className="p-6 rounded-2xl bg-card border border-border/60 hover:border-primary/30 transition-colors">
                        <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                          <div>
                            <h3 className="text-lg font-bold font-display">{item.role}</h3>
                            <p className="text-primary font-medium text-sm">{item.company}</p>
                          </div>
                          <span className="text-xs font-medium text-muted-foreground bg-muted px-3 py-1 rounded-full whitespace-nowrap">
                            {item.period}
                          </span>
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Empty spacer for the other half */}
                    <div className="hidden md:block md:w-[calc(50%-2rem)]" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
