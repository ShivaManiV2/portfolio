import { motion } from "framer-motion";
import { Star } from "lucide-react";

const items = [
  {
    name: "Dr. R. Mehta",
    role: "Healthcare AI Researcher",
    text: "Shivamaniteja's segmentation pipeline accelerated our diagnostic prototyping by weeks. Rare combination of research depth and engineering rigor.",
    initials: "RM",
  },
  {
    name: "Aarav Sharma",
    role: "Founder · Indie SaaS",
    text: "He built a recommendation engine that scaled out of the box. Code quality and communication were both exceptional.",
    initials: "AS",
  },
  {
    name: "Prof. K. Iyer",
    role: "Faculty Mentor",
    text: "One of the most driven student developers I've worked with. He turns ideas into shipped products with production-grade thinking.",
    initials: "KI",
  },
];

const Testimonials = () => {
  return (
    <section className="relative py-28 overflow-hidden border-y border-border">
      <div
        aria-hidden
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 ticker-text font-extrabold text-[24vw] md:text-[18vw] lg:text-[16rem] leading-none whitespace-nowrap text-center select-none pointer-events-none"
      >
        TESTIMONIALS
      </div>

      <div className="container mx-auto px-6 relative">
        <div className="grid md:grid-cols-3 gap-4 mt-16">
          {items.map((it, i) => (
            <motion.div
              key={it.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-3xl border border-border bg-card/80 backdrop-blur p-6"
            >
              <div className="flex gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} size={12} className="fill-primary text-primary" />
                ))}
              </div>
              <p className="text-sm text-foreground/90 leading-relaxed mb-5">"{it.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                  {it.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold">{it.name}</div>
                  <div className="text-[11px] text-muted-foreground">{it.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
