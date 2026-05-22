import {Link, useLocation} from "react-router-dom";
import {cn} from "@/src/lib/utils";
import {motion} from "motion/react";

export default function Navbar() {
  const location = useLocation();

  const navLinks = [
    {href: "/", label: "Home"},
    {href: "/about", label: "About"},
    {href: "/skills", label: "Skills"},
    {href: "/projects", label: "Projects"},
    {href: "/contact", label: "Contact"},
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-paper/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex flex-col group">
          <span className="text-[10px] tracking-[0.3em] uppercase opacity-50 mb-1 group-hover:text-accent transition-colors">Portfolio</span>
          <span className="font-display font-bold text-xl tracking-tighter uppercase leading-none">
            Alvin<br/><span className="text-accent">Joy</span>
          </span>
        </Link>
        
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                "font-mono text-[11px] uppercase tracking-widest transition-colors hover:text-accent",
                location.pathname === link.href ? "text-accent font-bold" : "text-ink/60"
              )}
            >
              {link.label}
              {location.pathname === link.href && (
                <motion.div
                  layoutId="nav-underline"
                  className="h-[1px] bg-accent mt-1"
                  initial={false}
                />
              )}
            </Link>
          ))}
        </div>

        <Link to="/contact">
          <button className="px-6 py-2 border border-white/20 rounded-full font-mono text-[10px] uppercase tracking-widest hover:bg-accent hover:text-paper hover:border-accent transition-all duration-300">
            Contact
          </button>
        </Link>
      </div>
    </nav>
  );
}
