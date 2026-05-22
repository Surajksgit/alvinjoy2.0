import {ArrowUpRight} from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Customer Churn Model",
      category: "Machine Learning",
      description: "Developed a predictive machine learning model to identify potential telecom customers likely to churn.",
      image: "images/6155818.jpg",
      tags: ["Python", "TensorFlow", "Pandas"]
    },
    {
      title: "Rainfall Prediction Model",
      category: "Data Visualization",
      description: "Built a robust binary classification model to forecast rainfall using Python and Scikit-learn.",
      image: "images/rain.jpg",
      tags: ["Tableau", "SQL", "Excel"]
    }
  ];

  return (
    <section id="projects" className="py-32 px-6 bg-[#0A0A0A] border-y border-white/5 relative overflow-hidden">
      <div className="mask-pattern absolute inset-0 opacity-5" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-32 gap-12">
          <h2 className="font-display text-7xl lg:text-9xl font-bold uppercase tracking-tighter leading-[0.8] mb-0">
            Selected <br /> <span className="outline-text">Works</span>
          </h2>
          <div className="text-right">
             <div className="flex items-center gap-4 justify-end mb-4">
                <div className="w-12 h-[1px] bg-accent" />
                <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-accent">Archive 24/25</span>
             </div>
             <p className="max-w-xs font-sans text-sm text-ink/40 leading-relaxed italic ml-auto">
               A collection of immersive data experiments and professional collaborations.
             </p>
          </div>
        </div>

        <div className="space-y-48">
          {projects.map((project, idx) => (
            <div key={idx} className="group grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
               <div className={`lg:col-span-8 ${idx % 2 !== 0 ? 'lg:order-2' : ''}`}>
                 <div className="relative overflow-hidden border border-white/10 bg-[#111] rounded-2xl group-hover:border-accent/40 transition-all duration-700">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full aspect-[16/9] object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-1000"
                    />
                    <div className="absolute inset-0 bg-paper/20 pointer-events-none" />
                    <div className="absolute top-6 left-6">
                       <span className="text-[10px] bg-accent text-black px-3 py-1 font-bold uppercase tracking-widest rounded-full">{project.category}</span>
                    </div>
                 </div>
               </div>

               <div className="lg:col-span-4 flex flex-col justify-center">
                  <span className="serif-italic text-accent text-4xl mb-6 opacity-40">0{idx + 1}</span>
                  <h3 className="font-display text-5xl font-bold uppercase mb-8 leading-tight tracking-tighter group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-lg text-ink/60 font-sans leading-relaxed mb-10">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-4 mb-12">
                    {project.tags.map(tag => (
                      <span key={tag} className="font-mono text-[9px] uppercase tracking-[0.3em] text-ink/40 border-b border-white/10 pb-1">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.5em] group/btn hover:text-accent transition-colors">
                    Case Study <span className="group-hover/btn:translate-x-2 transition-transform">→</span>
                  </button>
               </div>
            </div>
          ))}
        </div>
        
        <div className="mt-48 text-center">
           <button className="px-16 py-6 border border-white/10 rounded-full font-mono text-[11px] uppercase tracking-[0.5em] hover:bg-accent hover:text-paper hover:border-accent transition-all duration-500 font-bold">
              View All Archive
           </button>
        </div>
      </div>
    </section>
  );
}
