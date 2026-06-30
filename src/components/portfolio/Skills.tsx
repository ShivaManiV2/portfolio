import { motion } from "framer-motion";
import { Brain, Eye, Code2, Server, Cloud, Cpu } from "lucide-react";

const categories = [
  {
    icon: Brain,
    title: "AI & Machine Learning",
    skills: ["PyTorch", "TensorFlow", "Scikit-learn", "XGBoost", "Pandas", "NumPy"],
  },
  {
    icon: Eye,
    title: "Computer Vision",
    skills: ["Image Classification", "Segmentation", "Attention Models", "Albumentations", "OpenCV", "EasyOCR"],
  },
  {
    icon: Code2,
    title: "Web & Mobile",
    skills: ["React.js", "Next.js", "React Native / Expo", "TypeScript", "Node.js"],
  },
  {
    icon: Server,
    title: "Backend & APIs",
    skills: ["FastAPI", "Flask", "Next.js API Routes", "Redis", "Supabase", "REST APIs"],
  },
  {
    icon: Cloud,
    title: "DevOps & Cloud",
    skills: ["Docker", "AWS ECS / ECR", "ElastiCache", "S3", "RDS", "Cognito", "SQS", "Secrets Manager", "GitHub Actions", "CI / CD"],
  },
  {
    icon: Cpu,
    title: "Tools & Integrations",
    skills: ["Python", "Git / GitHub", "SQL", "Twilio", "Razorpay", "Linux"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="relative py-24">
      <div className="container mx-auto px-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span className="font-mono-tech text-xs uppercase tracking-wider">My Skills</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <h2 className="font-display font-bold text-4xl md:text-6xl tracking-tight leading-[0.95] max-w-3xl">
            Technologies that<br />
            power my <span className="text-primary">work</span>
          </h2>
          <p className="text-muted-foreground max-w-md text-base">
            A spectrum of frameworks and tools I use to design, train and deploy intelligent
            systems end-to-end.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="rounded-3xl border border-border bg-card p-6 hover:border-primary/40 transition-all group"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors border border-primary/20">
                    <Icon size={18} />
                  </div>
                  <span className="font-mono-tech text-[10px] text-muted-foreground/50 uppercase tracking-widest">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-base mb-1">{cat.title}</h3>
                <p className="text-[11px] text-muted-foreground mb-4">{cat.skills.length} technologies</p>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 rounded-md bg-secondary/60 text-[11px] font-mono-tech text-foreground/70 border border-border/60 hover:border-primary/40 hover:text-foreground transition-colors"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
