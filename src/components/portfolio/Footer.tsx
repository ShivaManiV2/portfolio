const cols = [
  {
    title: "Navigate",
    links: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Skills", href: "#skills" },
      { label: "Projects", href: "#projects" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "ML & CV", href: "#services" },
      { label: "AI Web Apps", href: "#services" },
      { label: "Backend & APIs", href: "#services" },
      { label: "Cloud & DevOps", href: "#services" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Email", href: "mailto:shivamani3624@gmail.com" },
      { label: "GitHub", href: "https://github.com/ShivaManiV2" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/boini-shivamaniteja" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="relative pt-16 pb-8 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 mb-12">
          <div>
            <div className="font-display font-bold text-2xl mb-3">
              <span className="text-primary">◆</span> Shivamaniteja
            </div>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              DS &amp; AIML Developer building production systems — Medical Computer Vision,
              FinTech backends, and AWS infrastructure end-to-end.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <div className="font-mono-tech text-[10px] uppercase tracking-wider text-muted-foreground mb-4">
                {c.title}
              </div>
              <ul className="space-y-2">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target={l.href.startsWith("http") ? "_blank" : undefined}
                      rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-sm text-foreground/80 hover:text-primary transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono-tech text-[11px] text-muted-foreground">
            © {new Date().getFullYear()} Shivamaniteja Boini · All rights reserved
          </p>
          <p className="font-mono-tech text-[11px] text-muted-foreground">
            Crafted with React · Tailwind · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
