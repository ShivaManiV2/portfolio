const items = [
  "PyTorch", "TensorFlow", "FastAPI", "Docker", "AWS ECS",
  "Next.js", "React Native / Expo", "scikit-learn", "Redis",
  "Twilio", "Supabase", "GitHub Actions", "XGBoost", "OpenCV",
  "Razorpay", "ElastiCache", "TypeScript", "Hugging Face",
  "Multi-Agent RL", "Coursera · 20+ Certs",
];

const BrandStrip = () => {
  const doubled = [...items, ...items];
  return (
    <section aria-label="Tech stack" className="relative py-6 border-y border-border bg-card/30 overflow-hidden">
      <div
        className="flex gap-12 w-max"
        style={{ animation: "marquee 35s linear infinite" }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="font-mono-tech text-sm text-muted-foreground whitespace-nowrap inline-flex items-center gap-2.5"
          >
            <span className="w-1 h-1 rounded-full bg-primary/70 inline-block shrink-0" />
            {item}
          </span>
        ))}
      </div>
    </section>
  );
};

export default BrandStrip;
