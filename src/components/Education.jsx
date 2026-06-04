import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const Education = () => {
  return (
    <section id="education" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-12"
        >
          <div className="h-px bg-slate-700 w-12 md:w-24"></div>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Education</h2>
          <div className="h-px bg-slate-700 flex-grow"></div>
        </motion.div>

        <div className="space-y-8">
          {portfolioData.education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6 md:p-8 hover:bg-slate-800/60 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{edu.degree}</h3>
                  <p className="text-blue-400 font-medium">{edu.institution}</p>
                </div>
                <div className="flex flex-col md:items-end gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    edu.status === 'Ongoing' ? 'bg-purple-500/20 text-purple-400' : 'bg-blue-500/20 text-blue-400'
                  }`}>
                    {edu.status}
                  </span>
                  {edu.score && (
                    <span className="text-sm font-medium text-slate-400">
                      {edu.score}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
