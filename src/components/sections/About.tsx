import {User, Target, Zap} from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-32 px-6 bg-[#0A0A0A] border-t border-white/5 relative overflow-hidden">
      <div className="mask-pattern absolute inset-0 opacity-5" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row gap-20">
          <div className="lg:w-1/3">
            <h2 className="font-display text-5xl font-bold uppercase tracking-tighter mb-8 text-accent">
              Information
            </h2>
            <div className="space-y-8">
              {[
                {title: "Perspective", text: "With a keen eye for patterns and a problem-solving mindset, I thrive on uncovering trends, building predictive models, and crafting visual stories from complex datasets."},
                {title: "Objective", text: "I specialize in transforming raw data into meaningful insights that drive business value and strategic decisions... I'm eager to contribute to data-driven strategies and deliver solutions that make a measurable impact."},
                {title: "Status", text: "I'm a passionate Data Analyst with a solid foundation in programming, statistics, and machine learning. My skill set includes Python, SQL, Excel, Power BI, Tableau, Pandas, Scikit-learn, and other tools that support robust data analysis, model development, and data visualization."}
              ].map(({title, text}) => (
                <div key={title} className="group border-l border-white/10 pl-6 hover:border-accent transition-colors">
                  <h4 className="font-mono font-bold uppercase text-[10px] mb-2 tracking-[0.3em] text-accent/60 group-hover:text-accent">{title}</h4>
                  <p className="text-sm text-ink/70 leading-relaxed font-sans">{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-2/3">
             <div className="relative">
               <span className="serif-italic text-accent text-6xl absolute -top-12 -left-8 opacity-20 italic">"</span>
               <p className="text-3xl lg:text-5xl leading-[0.95] font-display font-bold text-ink mb-12 uppercase tracking-tighter">
                Extracting deep <span className="serif-italic text-accent">narratives</span> from <span className="outline-text">complex</span> data landscapes.
               </p>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-12 font-sans text-base text-ink/60 leading-relaxed">
                  <p>
                    Precision isn't just about the numbers; it's about the clarity of the result. I specialize in building the infrastructure of insight—where ETL pipelines meet predictive intelligence.
                  </p>
                  <p>
                    Every visualization is a tactical interface. I design dashboards that don't just display data, but guide decisive action through high-fidelity visual communication.
                  </p>
               </div>

               <div className="mt-20 pt-10 border-t border-white/10 flex flex-wrap gap-12">
                  {["Python", "SQL / NoSQL", "ML Structures", "Tensorflow"].map(tag => (
                    <span key={tag} className="font-mono text-[10px] uppercase tracking-[0.4em] opacity-40 hover:opacity-100 hover:text-accent cursor-default transition-all">
                      {tag}
                    </span>
                  ))}
               </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
