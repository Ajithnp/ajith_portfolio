import { motion } from "framer-motion";
import { MapPin, Calendar, Briefcase, Code2 } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { PORTFOLIO_DATA } from "@/lib/data";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stats = [
  { icon: MapPin, label: "Location", value: "San Francisco, CA" },
  { icon: Calendar, label: "Experience", value: "7+ Years" },
  { icon: Briefcase, label: "Status", value: "Open to Work" },
  { icon: Code2, label: "Projects", value: "40+ Shipped" },
];

export default function About() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="about" className="py-28 md:py-36" data-testid="section-about">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center"
        >
          {/* Left — profile visual */}
          <motion.div variants={fadeUp} className="relative flex justify-center lg:justify-start">
            <div className="relative w-72 h-72 md:w-80 md:h-80">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/40 via-primary/10 to-transparent blur-2xl scale-110" />
              {/* Avatar placeholder */}
              <div className="relative z-10 w-full h-full rounded-2xl bg-gradient-to-br from-primary/20 to-secondary flex items-center justify-center border border-primary/20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-blue-600/20" />
                <span className="relative text-8xl font-bold font-display text-primary/50 select-none">
                  AM
                </span>
              </div>
              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-5 -right-5 bg-card border border-border rounded-xl px-4 py-3 shadow-lg z-20"
              >
                <p className="text-xs text-muted-foreground">Currently</p>
                <p className="text-sm font-semibold text-primary">Building cool stuff</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right — text */}
          <div className="flex flex-col gap-8">
            <motion.div variants={fadeUp}>
              <p className="text-sm font-medium text-primary uppercase tracking-widest mb-3">About me</p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display leading-tight mb-6">
                Turning ideas into{" "}
                <span className="text-primary">elegant</span> solutions
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {PORTFOLIO_DATA.about}
              </p>
            </motion.div>

            {/* Stats grid */}
            <motion.div
              variants={fadeUp}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border/60 hover:border-primary/30 transition-colors"
                  data-testid={`stat-${label.toLowerCase().replace(/\s/g, "-")}`}
                >
                  <div className="mt-0.5 w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
                    <p className="text-sm font-semibold">{value}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
