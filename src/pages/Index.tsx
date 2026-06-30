import { useEffect } from "react";
import Navbar from "@/components/portfolio/Navbar";
import NeuralBackground from "@/components/portfolio/NeuralBackground";
import Hero from "@/components/portfolio/Hero";
import BrandStrip from "@/components/portfolio/BrandStrip";
import About from "@/components/portfolio/About";
import Skills from "@/components/portfolio/Skills";
import Projects from "@/components/portfolio/Projects";
import Services from "@/components/portfolio/Services";
import FAQ from "@/components/portfolio/FAQ";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";

const Index = () => {
  useEffect(() => {
    document.title = "Shivamaniteja Boini — AI & ML Developer";
    const setMeta = (name: string, content: string) => {
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", name);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };
    setMeta(
      "description",
      "Shivamaniteja Boini — DS & AIML Developer specializing in Medical Computer Vision, FinTech Backend, and AWS deployments. Research to production."
    );
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", window.location.origin + "/");
  }, []);

  return (
    <main className="relative min-h-screen bg-background overflow-x-hidden">
      <NeuralBackground />
      <Navbar />
      <Hero />
      <BrandStrip />
      <About />
      <Skills />
      <Projects />
      <Services />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
