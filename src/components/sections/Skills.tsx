import {Database, Code, BarChart, Server, Cpu, Layers} from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      title: "Core Analytics",
      description: "Extracting insights and statistical significance from raw data landscapes.",
      skills: ["Python", "Pandas", "NumPy", "Statistics"],
      Icon: BarChart
    },
    {
      title: "Data Engineering",
      description: "Building resilient structures for high-velocity data retrieval.",
      skills: ["SQL", "MySQL", "SQLite", "PostgreSQL"],
      Icon: Database
    },
    {
      title: "Visualization",
      description: "Visual storytelling through precision interactive interfaces.",
      skills: ["Tableau", "Power BI", "Excel", "Matplotlib"],
      Icon: Layers
    },
    {
      title: "Machine Learning",
      description: "Predictive modeling and neural network architectures.",
      skills: ["Scikit-learn", "TensorFlow", "Keras", "K-Means"],
      Icon: Cpu
    }
  ];

  return (
    <section id="skills" className="py-32 px-6 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <div className="max-w-2xl">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.4em] text-accent mb-4">Domain Expertise</h3>
            <h2 className="font-display text-6xl lg:text-8xl font-bold uppercase tracking-tighter">
              The <span className="outline-text">Technical</span> Stack
            </h2>
          </div>
          <p className="max-w-xs font-mono text-[10px] uppercase tracking-widest text-ink/40 leading-relaxed border-l border-white/10 pl-6">
            Optimized for performance and insight accuracy — <br/> Active Research 2025.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((cat, idx) => (
            <div key={idx} className="group relative border border-white/5 bg-[#111] p-8 rounded-xl hover:border-accent/40 transition-all duration-500 overflow-hidden">
               <div className="mask-pattern absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity" />
               <div className="relative z-10 h-full flex flex-col">
                 <div className="flex justify-between items-start mb-12">
                   <div className="w-12 h-12 border border-white/10 flex items-center justify-center group-hover:border-accent group-hover:text-accent transition-all rounded-lg">
                      <cat.Icon size={22} />
                   </div>
                   <span className="serif-italic text-3xl opacity-10 group-hover:opacity-100 group-hover:text-accent transition-all">0{idx + 1}</span>
                 </div>
                 
                 <h3 className="font-display text-2xl font-bold uppercase mb-4 tracking-tight group-hover:text-accent transition-colors">{cat.title}</h3>
                 <p className="font-sans text-sm text-ink/50 mb-8 leading-relaxed group-hover:text-ink/80 transition-colors">
                    {cat.description}
                 </p>
                 
                 <div className="mt-auto flex flex-wrap gap-2 pt-6 border-t border-white/5">
                   {cat.skills.map(skill => (
                     <span key={skill} className="px-2 py-1 bg-paper/50 border border-white/5 rounded font-mono text-[9px] uppercase tracking-widest text-ink/40 group-hover:text-ink/70">
                       {skill}
                     </span>
                   ))}
                 </div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
