import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "What kind of projects do you take on?",
    a: "Healthcare AI, computer vision, recommendation systems, FinTech backends, and cloud infrastructure work. I'm comfortable from model training all the way through to AWS deployment.",
  },
  {
    q: "Are you available for internships or collaborations?",
    a: "Yes — I recently completed an internship at Oronzo LLP (f-cube.io, May–Jun 2026) and am now open to new internships, research collaborations, and full-time opportunities. Reach out via the contact form or email.",
  },
  {
    q: "What's your typical tech stack?",
    a: "PyTorch / scikit-learn for modeling, FastAPI for serving, React + Next.js for the frontend, Docker + AWS ECS for deployment. I also work with React Native / Expo for mobile.",
  },
  {
    q: "Do you have production deployment experience?",
    a: "Yes — during my internship at Oronzo LLP I built production features across the React Native mobile app and Next.js web app, integrated Razorpay and Twilio, set up Expo push notifications, and architected AWS infrastructure spanning ECS, ECR, ALB, ElastiCache, S3, RDS, Cognito, SQS, and Secrets Manager. For ML projects I containerize with Docker and serve via FastAPI.",
  },
  {
    q: "Can I see code samples?",
    a: "Personal project work is on GitHub. The internship codebase is private, but I can walk through architecture and decisions in a conversation.",
  },
];

const FAQ = () => {
  const [open, setOpen] = useState(0);
  return (
    <section className="relative py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12">
          <div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="font-mono-tech text-xs uppercase tracking-wider">FAQs</span>
            </div>
            <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight mb-4 leading-[0.95]">
              Got <span className="text-primary">questions?</span><br />
              I've got answers.
            </h2>
            <p className="text-muted-foreground text-sm md:text-base max-w-sm">
              Everything you might want to know before reaching out — from process to stack to
              collaboration.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <motion.div
                  key={f.q}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className={`rounded-2xl border bg-card overflow-hidden transition-colors ${
                    isOpen ? "border-primary/40" : "border-border hover:border-primary/30"
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left"
                  >
                    <span className="font-display font-semibold text-base md:text-lg">{f.q}</span>
                    <div
                      className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                        isOpen
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-foreground"
                      }`}
                    >
                      {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                    </div>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
