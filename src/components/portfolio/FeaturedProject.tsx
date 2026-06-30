import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const FeaturedProject = () => {
  return (
    <section className="relative py-16">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span className="font-mono-tech text-xs uppercase tracking-wider">Recent Project</span>
          </div>
          <a
            href="#projects"
            className="text-xs font-mono-tech uppercase tracking-wider text-primary hover:underline inline-flex items-center gap-1"
          >
            View All Projects <ArrowUpRight size={12} />
          </a>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden border border-border bg-secondary/40 group"
        >
          <div className="aspect-[16/9] md:aspect-[16/8] relative bg-gradient-to-br from-primary/20 via-background to-background" style={{backgroundImage:"radial-gradient(circle at 30% 50%, hsl(210 65% 62% / 0.15) 0%, transparent 60%), radial-gradient(circle at 70% 20%, hsl(210 65% 62% / 0.08) 0%, transparent 50%)"}}>
            <div className="absolute inset-0 dot-bg opacity-30" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

            <div className="absolute top-6 left-6 md:top-10 md:left-10 max-w-md">
              <h3 className="font-display font-bold text-3xl md:text-5xl tracking-tight">
                Medical AI<br />
                <span className="text-primary">Diagnosis Suite</span>
              </h3>
            </div>

            <a
              href="https://github.com/ShivaManiV2"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:scale-110 hover-glow transition-all shadow-neon"
            >
              View Project →
            </a>

            <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10">
              <div className="font-display font-extrabold text-3xl md:text-5xl text-foreground/90">
                MedVision<span className="text-primary">.AI</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProject;
