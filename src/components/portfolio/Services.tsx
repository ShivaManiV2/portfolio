import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const services = [
  {
    title: "ML & Computer Vision",
    short: "Custom Model Pipeline",
    desc: "End-to-end ML systems: classification, segmentation, recommendation engines and causal inference — designed, trained and shipped.",
    points: ["Custom Model Architecture", "Training & Optimization", "Production Deployment"],
    gradient: "from-violet-500/20 via-primary/10 to-background",
  },
  {
    title: "AI-Integrated Web Apps",
    short: "Modern React + ML",
    desc: "Beautiful React/Node products with embedded ML inference — intelligent dashboards, copilots and interactive data tools.",
    points: ["React + TypeScript", "Real-time Inference UI", "Refined UX"],
    gradient: "from-sky-500/20 via-primary/10 to-background",
  },
  {
    title: "Backend & API Development",
    short: "Scalable Model Serving",
    desc: "Production FastAPI and Flask services for serving models, handling pipelines and integrating with existing systems.",
    points: ["FastAPI / Flask", "Model Serving", "REST & Streaming APIs"],
    gradient: "from-emerald-500/20 via-primary/10 to-background",
  },
  {
    title: "Cloud Deployment & DevOps",
    short: "Docker · AWS ECS · CI/CD",
    desc: "Containerized applications deployed on AWS with ECS, ECR, ALB, ElastiCache, and Secrets Manager — with GitHub Actions CI/CD and production monitoring.",
    points: ["Docker + ECR", "AWS ECS Deployment", "GitHub Actions CI/CD"],
    gradient: "from-orange-500/20 via-primary/10 to-background",
  },
];

const Services = () => {
  const [open, setOpen] = useState(0);
  return (
    <section id="services" className="relative py-24">
      <div className="container mx-auto px-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span className="font-mono-tech text-xs uppercase tracking-wider">My Services</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 mb-12 items-end">
          <h2 className="font-display font-bold text-4xl md:text-6xl tracking-tight leading-[0.95]">
            Experience the impact of<br />
            <span className="text-primary">AI-driven engineering</span>
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-md lg:justify-self-end">
            From research prototypes to deployed products — full-spectrum AI engineering crafted
            to ship and scale.
          </p>
        </div>

        <div className="space-y-3">
          {services.map((s, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className={`rounded-3xl border transition-colors overflow-hidden ${
                  isOpen ? "bg-card border-primary/40" : "bg-card border-border hover:border-primary/30"
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="w-full flex items-center justify-between gap-6 p-6 md:p-7 text-left"
                >
                  <div className="flex-1 min-w-0">
                    <div className="font-mono-tech text-[10px] text-muted-foreground uppercase tracking-wider mb-1">
                      0{i + 1} · {s.short}
                    </div>
                    <h3 className="font-display font-semibold text-xl md:text-2xl truncate">
                      {s.title}
                    </h3>
                  </div>
                  <div
                    className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                      isOpen
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-foreground"
                    }`}
                  >
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 md:px-7 pb-7 grid md:grid-cols-[1fr_auto] gap-6 items-center">
                        <div>
                          <p className="text-muted-foreground text-sm leading-relaxed mb-4 max-w-2xl">
                            {s.desc}
                          </p>
                          <ul className="flex flex-wrap gap-2">
                            {s.points.map((p) => (
                              <li
                                key={p}
                                className="px-3 py-1.5 rounded-full bg-secondary text-xs text-foreground/80 border border-border"
                              >
                                {p}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className={`hidden md:block w-44 h-28 rounded-2xl overflow-hidden border border-border bg-gradient-to-br ${s.gradient}`} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
