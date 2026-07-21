import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  { value: "2+", label: "Months Production Internship", sub: "Oronzo LLP · f-cube.io" },
  { value: "5",  label: "Projects Built",               sub: "ML · FinTech · Multi-Agent RL" },
  { value: "8.73", label: "CGPA",                      sub: "Woxsen University · B.Tech CSE" },
  { value: "AWS", label: "Cloud Infrastructure",       sub: "ECS · ECR · ElastiCache" },
];

const Hero = () => {
  return (
    <section id="home" className="relative pt-28 pb-20 overflow-hidden">
      <div className="absolute inset-0 dot-bg opacity-25 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-primary/8 rounded-full blur-[180px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">

        {/* Availability badge */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-10"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-border bg-card/60 text-xs font-mono-tech text-muted-foreground backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            Available for internships &amp; collaborations
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-extrabold leading-[0.85] tracking-tighter mb-10 text-[clamp(2.75rem,13vw,11rem)] text-center break-words"
        >
          <span className="inline-block">SHIVAMANITEJA<span className="text-primary">.</span></span>
          <br className="md:hidden" />
          <span className="md:ml-6 inline-block">BOINI</span>
        </motion.h1>

        {/* Tags */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="flex flex-wrap justify-center gap-2 md:gap-3 mb-14"
        >
          {["AI Developer", "React Native / Mobile", "Full-Stack FinTech", "AWS / DevOps", "ML Engineer"].map((tag) => (
            <span
              key={tag}
              className="px-4 py-2 rounded-full glass text-xs md:text-sm font-medium text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </motion.div>

        {/* Portrait + Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="grid md:grid-cols-[auto_1fr] gap-10 md:gap-14 items-center max-w-5xl mx-auto"
        >
          {/* Avatar */}
          <div className="relative mx-auto">
            <div className="absolute -inset-4 bg-primary/20 rounded-3xl blur-2xl opacity-50" />
            <div className="relative w-44 h-44 md:w-56 md:h-56 rounded-3xl overflow-hidden border border-primary/30 bg-gradient-to-br from-primary/25 via-primary/8 to-card flex items-center justify-center">
              <span className="font-display font-extrabold text-6xl text-primary/30 select-none">SB</span>
            </div>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-full bg-primary text-primary-foreground font-mono-tech text-[10px] font-bold whitespace-nowrap shadow-neon">
              ● AVAILABLE
            </div>
          </div>

          {/* Text + CTAs */}
          <div className="text-left space-y-6">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              <span className="text-foreground font-semibold">DS &amp; AIML Developer</span>{" "}
              building end-to-end systems in production. Currently shipping{" "}
              <span className="text-primary font-medium">React Native mobile</span> and{" "}
              <span className="text-primary font-medium">full-stack FinTech features</span>{" "}
              at Oronzo LLP — from auth flows and push notifications to AWS ECS infrastructure
              and Play Store deployment.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:scale-105 hover-glow transition-all duration-300"
              >
                View My Work
                <ArrowUpRight size={16} className="group-hover:rotate-45 transition-transform" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass text-foreground font-semibold text-sm hover:border-primary/60 hover-glow transition-all duration-300"
              >
                Contact Me
              </a>
              <a
                href="/Shivamani_Resume.pdf"
                download="Shivamani_Resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-muted-foreground font-semibold text-sm hover:text-foreground hover:border-primary/40 transition-all duration-300"
              >
                Resume ↓
              </a>
            </div>
          </div>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-20 pt-10 border-t border-border grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 + i * 0.07 }}
              className="text-left"
            >
              <div className="font-display font-extrabold text-3xl md:text-4xl text-primary mb-1 leading-none">
                {s.value}
              </div>
              <div className="text-sm font-semibold text-foreground mb-0.5">{s.label}</div>
              <div className="text-xs text-muted-foreground">{s.sub}</div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
