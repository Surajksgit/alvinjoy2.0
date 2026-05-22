import {useRef, useEffect} from "react";
import gsap from "gsap";
import {ArrowUpRight} from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      
      tl.from(".reveal-item", {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power4.out"
      })
      .from(".stats-item", {
        scaleX: 0,
        transformOrigin: "left",
        duration: 0.8,
        stagger: 0.1,
        ease: "expo.out"
      }, "-=0.5");
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="pt-40 pb-20 px-6 min-h-screen flex flex-col justify-center relative overflow-hidden bg-paper">
      <div className="mask-pattern absolute inset-0 opacity-10" />
      
      {/* Background Decorative Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center select-none pointer-events-none z-0">
        <h2 className="outline-text text-[20vw] leading-none opacity-10">DATA</h2>
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        <div className="lg:col-span-12 mb-12">
          <div className="reveal-item mb-8 inline-flex items-center gap-4 bg-accent/10 border border-accent/20 px-4 py-2 rounded-full">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">Available for Data Strategy</span>
          </div>
          
          <h1 ref={titleRef} className="reveal-item font-display text-[12vw] lg:text-[10vw] font-extrabold leading-[0.8] tracking-tighter uppercase">
            PROFESSIONAL<br/>
            <span className="text-accent italic skew-element inline-block">DATA</span><br/>
            ANALYST
          </h1>
          
          <div className="reveal-item mt-12 flex flex-col lg:flex-row lg:items-end justify-between gap-12">
            <p className="max-w-md text-lg lg:text-xl text-ink/70 leading-relaxed">
              Crafting data narratives through <span className="serif-italic text-white underline decoration-accent/40 decoration-wavy">meaningful analytics</span> and high-precision modeling for global impact.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button className="bg-accent text-paper px-10 py-5 rounded-sm font-mono text-[11px] uppercase tracking-[0.2em] font-bold hover:scale-105 transition-transform">
                Explore Works
              </button>
              <a href="docs/alvin-resume.pdf" download className="px-10 py-5 border border-white/10 rounded-sm font-mono text-[11px] uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all">
                Download Resume
              </a>
            </div>
          </div>
        </div>

        {/* Feature Cards / Details */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 border border-white/10 rounded-2xl overflow-hidden mt-12">
          {[
            { tag: "FEATURED", id: "01", title: "Smart Office Assistant", category: "AI / IoT / React" },
            { tag: "NEW", id: "02", title: "Bitcoin Sentiment Model", category: "ML / NLP / Python" }
          ].map((item) => (
            <div key={item.id} className="reveal-item bg-[#111] p-8 relative overflow-hidden group hover:bg-accent/5 transition-colors">
              <div className="mask-pattern absolute inset-0 opacity-5 group-hover:opacity-10" />
              <div className="relative">
                <div className="flex justify-between items-start mb-16">
                  <span className="text-[10px] bg-accent text-black px-2 py-1 rounded font-bold uppercase tracking-widest">{item.tag}</span>
                  <span className="serif-italic text-2xl text-accent/40">{item.id}</span>
                </div>
                <h3 className="text-4xl font-bold uppercase tracking-tighter mb-4 group-hover:text-accent transition-colors">{item.title}</h3>
                <div className="h-[1px] w-full bg-white/10 my-4" />
                <div className="flex justify-between items-center text-[10px] uppercase tracking-widest opacity-50 bg-paper/50 py-2">
                  <span>{item.category}</span>
                  <span className="text-accent group-hover:translate-x-2 transition-transform cursor-pointer">Explore →</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-4 flex flex-col justify-end gap-12 h-full py-12 border-l border-white/10 pl-12 hidden lg:flex">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] opacity-40 mb-2">Location</p>
            <p className="text-sm font-display font-medium">KOCHI,KERALA, INDIA</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] opacity-40 mb-2">Current Activity</p>
            <p className="text-sm font-display font-medium uppercase text-accent">Developing AI Assistant</p>
          </div>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest opacity-40">
             {/* <a href="#" className="hover:opacity-100 hover:text-accent font-bold">Twitter</a> */}
             <a href="https://www.linkedin.com/in/alvin-joy-20268222b" className="hover:opacity-100 hover:text-accent font-bold">LinkedIn</a>
             <a href="https://github.com/Tech-bro-here" className="hover:opacity-100 hover:text-accent font-bold">GitHub</a>
             <a href="https://www.instagram.com/alvin___joy" className="hover:opacity-100 hover:text-accent font-bold">Instagram</a>
             <a href="https://wa.me/919744857364" className="hover:opacity-100 hover:text-accent font-bold">WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}
