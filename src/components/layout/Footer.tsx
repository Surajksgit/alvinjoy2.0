import {Github, Linkedin, Instagram, Twitter} from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-paper pt-32 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-32">
          <div className="lg:col-span-6">
            <h2 className="font-display text-5xl lg:text-8xl font-bold tracking-tighter mb-12 uppercase leading-[0.85]">
              Turning <br />
              <span className="outline-text">Data</span> Into <br />
              <span className="text-accent serif-italic skew-element inline-block">Intelligence</span>
            </h2>
            <p className="max-w-sm text-ink/50 font-sans leading-relaxed text-sm">
              Crafting immersive digital narratives through minimalist aesthetics and functional precision for global brands.
            </p>
          </div>
          
          <div className="lg:col-span-2 lg:col-start-8">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent mb-8">Directory</h3>
            <ul className="space-y-4">
              {["Home", "About", "Skills", "Projects", "Contact"].map((item) => (
                <li key={item}>
                  <a href={`/${item.toLowerCase()}`} className="font-display font-medium uppercase text-base hover:text-accent transition-all tracking-tighter">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent mb-8">Social</h3>
            <div className="flex flex-col gap-4">
              {[
                {href: "https://github.com/Tech-bro-here", label: "G-HUB Repository"},
                {href: "https://www.linkedin.com/in/alvin-joy-20268222b", label: "LinkedIn Pro"},
                {href: "https://www.instagram.com/alvin___joy", label: "Instagram Archive"},
                {href: "https://wa.me/919744857364", label: "WhatsApp Chat"},
              ].map(({href, label}) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-display font-bold uppercase text-lg tracking-tighter hover:text-accent group flex justify-between items-center border-b border-white/5 pb-2 transition-all"
                >
                  {label}
                  <span className="text-xs group-hover:translate-x-2 transition-transform">→</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-end gap-12 border-t border-white/5 pt-12">
          <div className="flex gap-16">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] opacity-40 mb-2">Location</p>
              <p className="text-sm font-display font-medium">KOCHI, KERALA, INDIA</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] opacity-40 mb-2">Time Zone</p>
              <p className="text-sm font-mono text-accent">IST [GMT+5:30]</p>
            </div>
          </div>
          
          <div className="text-right">
            <div className="flex items-center gap-4 justify-end mb-4">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold">ALVIN JOY © 2025</span>
            </div>
            <p className="font-mono text-[9px] uppercase tracking-[0.4em] opacity-20">
              REDEFINING THE DATA INTERFACE — SINCE 2018
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
