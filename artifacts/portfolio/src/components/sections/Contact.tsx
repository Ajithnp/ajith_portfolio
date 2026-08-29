import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Github, Linkedin, Twitter, Mail, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { PORTFOLIO_DATA } from "@/lib/data";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
} as const;

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
} as const;

const socialLinks = [
  { icon: Github, label: "GitHub", href: PORTFOLIO_DATA.socials.github },
  { icon: Linkedin, label: "LinkedIn", href: PORTFOLIO_DATA.socials.linkedin },
  { icon: Twitter, label: "Twitter", href: PORTFOLIO_DATA.socials.twitter },
  { icon: Mail, label: "Email", href: `mailto:${PORTFOLIO_DATA.socials.email}` },
];

export default function Contact() {
  const { ref, isInView } = useScrollAnimation();
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY,
          name: formState.name,
          email: formState.email,
          message: formState.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSubmitted(true);
        setFormState({ name: "", email: "", message: "" });
        setTimeout(() => setSubmitted(false), 4000);
      } else {
        console.error("Form submission failed", result);
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form", error);
      alert("Something went wrong. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-28 md:py-36 bg-muted/20" data-testid="section-contact">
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
              Get in touch
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display mb-4">
              Let's Work Together
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg">
              Have a project in mind or want to chat? My inbox is always open.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
            {/* Left — social info */}
            <motion.div variants={fadeUp} className="lg:col-span-2 flex flex-col gap-8">
              <div>
                <h3 className="text-lg font-bold font-display mb-2">Connect with me</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Whether it's a full-time role, a freelance project, or just a coffee chat — I'd love to hear from you.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                {socialLinks.map(({ icon: Icon, label, href }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border/60 hover:border-primary/40 hover:bg-primary/5 transition-colors group"
                    data-testid={`link-social-${label.toLowerCase()}`}
                  >
                    <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                      <Icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <span className="font-medium text-sm group-hover:text-primary transition-colors">{label}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Right — form */}
            <motion.div variants={fadeUp} className="lg:col-span-3">
              <form
                onSubmit={handleSubmit}
                className="p-8 rounded-2xl bg-card border border-border/60 flex flex-col gap-5"
                data-testid="form-contact"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="contact-name" className="text-sm font-medium">
                      Name
                    </Label>
                    <Input
                      id="contact-name"
                      placeholder="Your name"
                      value={formState.name}
                      onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                      required
                      className="bg-background"
                      data-testid="input-name"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="contact-email" className="text-sm font-medium">
                      Email
                    </Label>
                    <Input
                      id="contact-email"
                      type="email"
                      placeholder="your@email.com"
                      value={formState.email}
                      onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                      required
                      className="bg-background"
                      data-testid="input-email"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="contact-message" className="text-sm font-medium">
                    Message
                  </Label>
                  <Textarea
                    id="contact-message"
                    placeholder="Tell me about your project or idea..."
                    value={formState.message}
                    onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                    required
                    rows={5}
                    className="bg-background resize-none"
                    data-testid="textarea-message"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full h-12" disabled={isSubmitting}>
                  {submitted ? (
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5" />
                      Message Sent!
                    </span>
                  ) : isSubmitting ? (
                    "Sending..."
                  ) : (
                    <span className="flex items-center gap-2">
                      Send Message
                      <Send className="w-4 h-4 ml-1" />
                    </span>
                  )}
                </Button>

                {submitted && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-sm text-primary"
                  >
                    Thanks for reaching out. I'll get back to you soon.
                  </motion.p>
                )}
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
