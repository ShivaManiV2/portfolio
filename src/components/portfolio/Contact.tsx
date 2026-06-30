import { Mail, Github, Linkedin, Send } from "lucide-react";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";

const EMAILJS_SERVICE_ID = "service_mc0okah";
const EMAILJS_TEMPLATE_ID = "template_5qk3a2m";
const EMAILJS_PUBLIC_KEY = "-0izMkG2GELbm-w0M";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill all fields");
      return;
    }
    setSending(true);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
          reply_to: form.email,
          to_email: "shivamani3624@gmail.com",
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      toast.success("Message sent! I'll get back to you soon.");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("EmailJS error:", err);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2rem] border border-border bg-card p-8 md:p-14"
        >
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-primary/20 rounded-full blur-[100px]" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-primary/15 rounded-full blur-[100px]" />

          <div className="relative grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span className="font-mono-tech text-xs uppercase tracking-wider">Get in touch</span>
              </div>
              <h2 className="font-display font-bold text-4xl md:text-6xl tracking-tight leading-[0.95] mb-6">
                Surround yourself<br />
                with an <span className="text-primary">expert</span>
              </h2>
              <p className="text-muted-foreground text-base md:text-lg mb-8 max-w-md">
                Let's build something intelligent together — from research idea to deployed
                product.
              </p>

              <div className="space-y-3">
                <a
                  href="mailto:shivamani3624@gmail.com"
                  className="flex items-center gap-3 text-sm text-foreground hover:text-primary transition-colors"
                >
                  <Mail size={16} className="text-primary" /> shivamani3624@gmail.com
                </a>
                <a
                  href="https://github.com/ShivaManiV2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-foreground hover:text-primary transition-colors"
                >
                  <Github size={16} className="text-primary" /> github.com/ShivaManiV2
                </a>
                <a
                  href="https://www.linkedin.com/in/boini-shivamaniteja"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-foreground hover:text-primary transition-colors"
                >
                  <Linkedin size={16} className="text-primary" /> /in/boini-shivamaniteja
                </a>
              </div>
            </div>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-mono-tech text-[10px] uppercase tracking-wider text-muted-foreground mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:border-primary transition-all text-sm"
                />
              </div>
              <div>
                <label className="block font-mono-tech text-[10px] uppercase tracking-wider text-muted-foreground mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:border-primary transition-all text-sm"
                />
              </div>
              <div>
                <label className="block font-mono-tech text-[10px] uppercase tracking-wider text-muted-foreground mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your idea or project..."
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:border-primary transition-all text-sm resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="group w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:scale-[1.01] hover-glow transition-all disabled:opacity-60"
              >
                {sending ? "Sending..." : "Send Message"}
                <Send size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
