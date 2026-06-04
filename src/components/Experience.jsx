import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-slate-900/50 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">Experience</h2>
          <div className="h-px bg-slate-700 flex-grow"></div>
        </motion.div>

        <div className="space-y-12">
          {portfolioData.experience.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15, type: "spring", stiffness: 60 }}
              className="relative pl-8 md:pl-0 group"
            >
              {/* Timeline dot for desktop or mobile */}
              <div className="md:hidden absolute left-0 top-2 w-3 h-3 rounded-full bg-blue-500 border-4 border-darkNavy group-hover:scale-150 transition-transform"></div>
              
              <div className="flex flex-col md:flex-row gap-4 md:gap-12">
                <div className="md:w-1/4">
                  <p className="text-sm font-medium text-slate-400 mt-1">{exp.duration}</p>
                </div>
                
                <div className="md:w-3/4">
                  <h3 className="text-xl font-bold text-white mb-1">
                    {exp.role} <span className="text-blue-400">@ {exp.company}</span>
                  </h3>
                  
                  <ul className="mt-4 space-y-3">
                    {exp.details.map((detail, i) => (
                      <li key={i} className="flex items-start">
                        <span className="text-blue-500 mr-3 mt-1.5 text-xs">▹</span>
                        <span className="text-slate-400 leading-relaxed">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
