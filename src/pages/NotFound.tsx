import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground">
    <span className="font-mono-tech text-primary text-sm uppercase tracking-widest mb-4">404</span>
    <h1 className="font-display font-bold text-5xl mb-4">Page not found</h1>
    <p className="text-muted-foreground mb-8">This page doesn't exist.</p>
    <Link
      to="/"
      className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:scale-105 transition-all"
    >
      ← Back home
    </Link>
  </div>
);

export default NotFound;
