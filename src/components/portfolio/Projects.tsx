import { motion } from "framer-motion";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";

const featured = {
  title: "f-cube.io — FinTech Platform",
  tag: "Production · Internship",
  gradient: "from-primary/30 via-primary/8 to-background",
  desc: "Full-stack contributor on a live production FinTech platform (100+ commits, May–Jun 2026). Built the React Native / Expo mobile app end-to-end: auth flows (OTP, Google & Apple OAuth), circle management, expense splits, QR invites, push notifications, dark theme, and Sentry monitoring. Shipped admin features on the Next.js web app: feedback workflows, GitHub Issues sync, resolver/reviewer tracking, and CSV exports. Integrated Razorpay payments, Twilio OTP/WhatsApp, and the full EAS build pipeline for Android Play Store. Architected the AWS infrastructure: ECS, ECR, ALB, ElastiCache, S3, RDS, Cognito, SQS, Secrets Manager, and GitHub Actions CI/CD.",
  stack: ["React Native", "Expo", "Next.js", "AWS ECS", "Docker", "Supabase", "Twilio", "Razorpay"],
  repo: "https://github.com/ShivaManiV2",
};

const projects = [
  {
    title: "HuecoEnv — Multi-Agent RL",
    tag: "Hackathon · Live on HF",
    gradient: "from-emerald-500/25 via-emerald-500/5 to-background",
    desc: "Self-improving multi-agent environment where three AI agents negotiate scarce resources (Compute & Data). An Environment Brain detects plateaus and injects scarcity shocks — making the world harder recursively.",
    stack: ["Python", "Multi-Agent RL", "Hugging Face", "Colab"],
    repo: "https://huggingface.co/spaces/ShivaManiV2/TheEspada-HuecoEnv",
    live: true,
  },
  {
    title: "Skin Disease Classification",
    tag: "Medical AI",
    gradient: "from-rose-500/25 via-rose-500/5 to-background",
    desc: "ResNet18 + Attention U-Net pipeline for early skin cancer detection and segmentation. Built and trained end-to-end with PyTorch.",
    stack: ["PyTorch", "Streamlit"],
    repo: "https://github.com/ShivaManiV2/skin-disease-classification",
  },
  {
    title: "CineMatch-AI",
    tag: "Recommender",
    gradient: "from-violet-500/25 via-violet-500/5 to-background",
    desc: "Hybrid content + collaborative filtering recommendation engine. FastAPI backend with Docker containerization for easy local deployment.",
    stack: ["FastAPI", "Docker", "scikit-learn"],
    repo: "https://github.com/ShivaManiV2/CineMatch-AI-Hybrid-Movie-Recommender",
  },
  {
    title: "UpliftX — Causal ML",
    tag: "Marketing Analytics",
    gradient: "from-amber-500/25 via-amber-500/5 to-background",
    desc: "T-Learner uplift modeling to quantify true incremental marketing impact, separating causation from correlation.",
    stack: ["XGBoost", "CausalML", "Python"],
    repo: "https://github.com/ShivaManiV2/UpliftX",
  },
];

type Project = { title: string; tag: string; gradient: string; desc: string; stack: string[]; repo: string; live?: boolean };

const StackBadge = ({ label }: { label: string }) => (
  <span className="px-2.5 py-1 rounded-md bg-secondary text-[10px] font-mono-tech text-foreground/80 border border-border">
    {label}
  </span>
);

const Projects = () => {
  return (
    <section id="projects" className="relative py-24">
      <div className="container mx-auto px-6">

        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span className="font-mono-tech text-xs uppercase tracking-wider">Featured Work</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <h2 className="font-display font-bold text-4xl md:text-6xl tracking-tight leading-[0.95]">
            Real systems,<br />
            <span className="text-primary">shipped to production</span>
          </h2>
          <a
            href="https://github.com/ShivaManiV2"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:scale-105 hover-glow transition-all w-fit"
          >
            All Projects <ExternalLink size={14} />
          </a>
        </div>

        {/* Featured: f-cube (full-width horizontal) */}
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="group relative rounded-3xl overflow-hidden border border-primary/30 bg-card hover:border-primary/60 transition-all mb-5"
        >
          <div className="grid md:grid-cols-[1fr_1.4fr]">
            {/* Visual panel */}
            <div className={`relative min-h-[220px] bg-gradient-to-br ${featured.gradient} flex items-center justify-center p-10 overflow-hidden`}>
              <div className="absolute inset-0 dot-bg opacity-20" />
              <div className="relative text-center">
                <div className="font-display font-extrabold text-6xl md:text-7xl text-primary/20 select-none leading-none">FC</div>
                <div className="mt-3 font-mono-tech text-xs text-primary/50 uppercase tracking-widest">f-cube.io</div>
              </div>
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary text-primary-foreground text-[10px] font-mono-tech font-bold">
                {featured.tag}
              </span>
            </div>

            {/* Content panel */}
            <div className="p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="font-display font-bold text-2xl">{featured.title}</h3>
                  <a
                    href={featured.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 w-9 h-9 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center"
                  >
                    <ArrowUpRight size={15} />
                  </a>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">{featured.desc}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {featured.stack.map((s) => <StackBadge key={s} label={s} />)}
              </div>
            </div>
          </div>
        </motion.article>

        {/* 2×2 grid */}
        <div className="grid md:grid-cols-2 gap-5">
          {(projects as Project[]).map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative rounded-3xl overflow-hidden border border-border bg-card hover:border-primary/40 transition-all flex flex-col"
            >
              {/* Visual */}
              <div className="relative overflow-hidden h-40">
                <div className={`w-full h-full bg-gradient-to-br ${p.gradient} group-hover:scale-105 transition-transform duration-700 flex items-center justify-center`}>
                  <span className="font-display font-extrabold text-5xl text-foreground/5 select-none">
                    {p.title.slice(0, 2).toUpperCase()}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full glass-strong text-[10px] font-mono-tech uppercase tracking-wider text-primary inline-flex items-center gap-1.5">
                  {p.live && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />}
                  {p.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-display font-bold text-lg leading-tight">{p.title}</h3>
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 w-8 h-8 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center"
                  >
                    <ArrowUpRight size={13} />
                  </a>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-1">{p.desc}</p>
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {p.stack.map((s) => <StackBadge key={s} label={s} />)}
                  </div>
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-muted-foreground hover:text-primary inline-flex items-center gap-1 ml-2 shrink-0"
                  >
                    <Github size={12} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
