import { motion } from "framer-motion";
import { Mail, Linkedin, Github, MapPin, ArrowUpRight } from "lucide-react";

const experience = [
  {
    role: "Software Engineering Intern",
    period: "May 2026 — Jun 2026",
    type: "Oronzo LLP · f-cube.io",
    desc: "Full-stack contributor on a live production FinTech app (100+ commits). Built the React Native / Expo mobile app end-to-end: OTP auth, Google & Apple OAuth, circle management, expense splits, QR invites, Expo push notifications, dark theme, biometric app lock, and Sentry monitoring. Shipped admin features on Next.js: feedback workflows, GitHub Issues sync, and CSV exports. Integrated Razorpay, Twilio OTP/WhatsApp, and the EAS build pipeline for Play Store. Architected the AWS infrastructure: ECS, ECR, ALB, ElastiCache, S3, RDS, Cognito, SQS, Secrets Manager, and GitHub Actions CI/CD.",
  },
  {
    role: "ML / Deep Learning Developer",
    period: "2024 — 2025",
    type: "Personal Projects",
    desc: "Building computer vision and recommendation systems for healthcare and consumer applications — from model training to containerized API deployment.",
  },
  {
    role: "Data Science Student",
    period: "2023 — 2027",
    type: "Woxsen University",
    desc: "Pursuing B.Tech Computer Science with a focus on AI/ML. Working on attention-based segmentation and causal inference through coursework and self-directed projects.",
  },
  {
    role: "Full-Stack Developer",
    period: "2023 — 2025",
    type: "Self-taught",
    desc: "Building React and FastAPI applications with embedded ML inference, starting from self-study alongside B.Tech coursework.",
  },
];

const education = [
  { title: "B.Tech, Computer Science", sub: "Woxsen University · 2023–2027 · CGPA 8.73/10" },
  { title: "Google Advanced Data Analytics", sub: "Google · Coursera · March 2026", href: "https://www.coursera.org/account/accomplishments/specialization/09NG6ZGDX1C1" },
  { title: "Mathematics for ML: Multivariate Calculus", sub: "Imperial College London · Coursera · 2025", href: "https://www.coursera.org/account/accomplishments/verify/5UFHPMBGUDLT" },
  { title: "Mathematics for ML: Linear Algebra", sub: "Imperial College London · Coursera · 2025", href: "https://www.coursera.org/account/accomplishments/verify/0LCUCHQXRDMM" },
  { title: "Mathematics for ML: PCA", sub: "Imperial College London · Coursera · 2025", href: "https://www.coursera.org/account/accomplishments/verify/MNU2EK7GIE6S" },
  { title: "Probability & Statistics for ML", sub: "DeepLearning.AI · Coursera · 2024", href: "https://www.coursera.org/account/accomplishments/verify/HZBB8VU9BMBW" },
  { title: "20+ Coursera Certificates", sub: "Google · IBM · Imperial · DeepLearning.AI · UC San Diego · and more" },
];

const About = () => {
  return (
    <section id="about" className="relative py-24">
      <div className="container mx-auto px-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span className="font-mono-tech text-xs uppercase tracking-wider">About Me</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <h2 className="font-display font-bold text-4xl md:text-6xl tracking-tight mb-6 leading-[0.95]">
              Passionate <span className="text-muted-foreground">&amp;</span> Driven
              <br />
              AI Developer
            </h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6 max-w-2xl">
              I'm Shivamaniteja Boini — a DS &amp; AIML Developer who ships real systems.
              I've contributed 100+ commits to a live FinTech platform — building the React
              Native mobile app, shipping web features, wiring payments and messaging, integrating
              Sentry and Expo push notifications, and deploying on AWS ECS. I also build ML
              pipelines from research to deployed API. I bridge data science, full-stack
              engineering, and cloud infrastructure end-to-end.
            </p>
            <a
              href="/Shivamani_Resume.pdf"
              download="Shivamani_Resume.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:scale-105 hover-glow transition-all"
            >
              Download My CV →
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4"
          >
            <div className="rounded-3xl overflow-hidden border border-border aspect-[4/5] relative bg-gradient-to-br from-primary/20 via-primary/5 to-background flex items-center justify-center">
              <span className="font-display font-extrabold text-8xl text-primary/30 select-none">SB</span>
              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-background to-transparent">
                <div className="font-display font-bold text-lg">Shivamaniteja Boini</div>
                <div className="text-xs text-muted-foreground">DS &amp; AIML Developer</div>
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-card p-5 space-y-3">
              <ContactRow icon={<Mail size={14} />} label="Email" value="shivamani3624@gmail.com" href="mailto:shivamani3624@gmail.com" />
              <ContactRow icon={<Linkedin size={14} />} label="LinkedIn" value="boini-shivamaniteja" href="https://www.linkedin.com/in/boini-shivamaniteja" />
              <ContactRow icon={<Github size={14} />} label="GitHub" value="ShivaManiV2" href="https://github.com/ShivaManiV2" />
              <ContactRow icon={<MapPin size={14} />} label="Based in" value="Telangana, India" />
            </div>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Experience — timeline style */}
          <div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="font-mono-tech text-xs uppercase tracking-wider">Experience</span>
            </div>
            <div className="relative pl-8">
              <div className="absolute left-[15px] top-1 bottom-1 w-px bg-border" />
              {experience.map((e, i) => (
                <motion.div
                  key={e.role}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="relative mb-5 last:mb-0"
                >
                  <div className="absolute -left-8 top-3 w-5 h-5 rounded-full border-2 border-primary bg-card flex items-center justify-center z-10">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  </div>
                  <div className="rounded-2xl border border-border bg-card p-5 hover:border-primary/40 transition-colors">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div>
                        <h4 className="font-display font-semibold text-base leading-tight">{e.role}</h4>
                        <p className="text-xs text-muted-foreground mt-0.5">{e.type}</p>
                      </div>
                      <span className="shrink-0 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-mono-tech font-bold border border-primary/20 whitespace-nowrap">
                        {e.period}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{e.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="font-mono-tech text-xs uppercase tracking-wider">Education</span>
            </div>
            <div className="space-y-3">
              {education.map((e, i) => {
                const Tag = e.href ? "a" : "div";
                return (
                <motion.div
                  key={e.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                >
                  <Tag
                    {...(e.href ? { href: e.href, target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 hover:border-primary/40 transition-colors"
                  >
                    <div>
                      <h4 className="font-display font-semibold text-base">{e.title}</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">{e.sub}</p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-mono-tech font-bold border border-primary/20 inline-flex items-center gap-1 whitespace-nowrap">
                      {e.href ? "View ↗" : "Enrolled"} <ArrowUpRight size={10} />
                    </span>
                  </Tag>
                </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactRow = ({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) => {
  const Wrapper: React.ElementType = href ? "a" : "div";
  return (
    <Wrapper
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      className="flex items-center justify-between gap-3 group"
    >
      <span className="flex items-center gap-2 text-xs text-muted-foreground">
        <span className="text-primary">{icon}</span>
        {label}
      </span>
      <span className="text-xs font-medium text-foreground truncate group-hover:text-primary transition-colors">
        {value}
      </span>
    </Wrapper>
  );
};

export default About;
