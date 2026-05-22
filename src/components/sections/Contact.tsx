import {Mail, Phone, MapPin, Send} from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 bg-paper relative overflow-hidden">
      <div className="mask-pattern absolute inset-0 opacity-10 pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
          <div>
            <h3 className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent mb-6">Inquiries</h3>
            <h2 className="font-display text-7xl lg:text-9xl font-bold uppercase tracking-tighter mb-16 leading-[0.8]">
              Let's <br /> <span className="outline-text">Create</span> <br /> <span className="text-accent italic serif-italic">Value</span>
            </h2>
            
            <div className="space-y-16">
              <div className="group cursor-pointer">
                <span className="block font-mono text-[10px] uppercase tracking-[0.4em] text-ink/40 mb-3 group-hover:text-accent group-hover:translate-x-2 transition-all">Direct Communication</span>
                <p className="font-display font-medium text-2xl lg:text-3xl uppercase tracking-tighter">alvinjoypalathingal@gmail.com</p>
              </div>

              <div className="group cursor-pointer">
                <span className="block font-mono text-[10px] uppercase tracking-[0.4em] text-ink/40 mb-3 group-hover:text-accent group-hover:translate-x-2 transition-all">Instant Connection</span>
                <p className="font-display font-medium text-2xl lg:text-3xl uppercase tracking-tighter">+91 9744857364</p>
              </div>

              <div className="group">
                <span className="block font-mono text-[10px] uppercase tracking-[0.4em] text-ink/40 mb-3">Operational Base</span>
                <p className="font-display font-medium text-2xl lg:text-3xl uppercase tracking-tighter">KOCHI, KERALA, IND</p>
              </div>
            </div>
          </div>

          <div className="bg-[#111] p-12 border border-white/5 relative rounded-2xl group hover:border-accent/20 transition-all duration-700">
             <div className="mask-pattern absolute inset-0 opacity-5 pointer-events-none" />
             <form className="relative space-y-12">
                <div className="grid grid-cols-1 gap-12">
                  <div className="space-y-4">
                    <label className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/40">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="ENTER NAME"
                      className="w-full bg-transparent border-b border-white/10 focus:border-accent py-4 font-display uppercase text-lg outline-none transition-all placeholder:opacity-20"
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/40">Email Protocol</label>
                    <input 
                      type="email" 
                      placeholder="ENTER EMAIL"
                      className="w-full bg-transparent border-b border-white/10 focus:border-accent py-4 font-display uppercase text-lg outline-none transition-all placeholder:opacity-20"
                    />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <label className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/40">Inquiry Subject</label>
                  <input 
                    type="text" 
                    placeholder="WHAT IS THE SCOPE?"
                    className="w-full bg-transparent border-b border-white/10 focus:border-accent py-4 font-display uppercase text-lg outline-none transition-all placeholder:opacity-20"
                  />
                </div>

                <div className="space-y-4">
                  <label className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/40">Narrative</label>
                  <textarea 
                    rows={4}
                    placeholder="DESCRIBE THE DATA PROBLEM"
                    className="w-full bg-transparent border-b border-white/10 focus:border-accent py-4 font-display uppercase text-lg outline-none transition-all resize-none placeholder:opacity-20"
                  />
                </div>

                <button className="w-full bg-accent text-paper py-8 flex items-center justify-center gap-4 font-display font-bold uppercase tracking-[0.3em] text-sm hover:scale-[1.02] active:scale-[0.98] transition-all">
                  Initiate Project <span className="text-xl">→</span>
                </button>
             </form>
          </div>
        </div>
      </div>
    </section>
  );
}
