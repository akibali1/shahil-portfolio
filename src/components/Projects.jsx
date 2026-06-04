import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { FiBarChart2, FiUsers } from 'react-icons/fi';
import { FaTrophy } from 'react-icons/fa';
import Tilt from 'react-parallax-tilt';

const projectIcons = [
  <FiBarChart2 className="w-6 h-6" />,
  <FiUsers className="w-6 h-6" />,
];

const awardStats = [
  { value: "6+", label: "Awards Won", color: "text-amber-400" },
  { value: "#2", label: "National BDE Rank", color: "text-sky-400" },
  { value: "126%", label: "Avg Target Achievement", color: "text-violet-400" },
  { value: "CROWN", label: "CLAP Program – Q1 FY26", color: "text-emerald-400" },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, type: "spring", bounce: 0.3 }}
          className="flex items-center gap-4 mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Key Achievements</h2>
          <div className="h-px bg-slate-700 flex-grow max-w-sm ml-4"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portfolioData.projects.map((project, index) => (
            <Tilt
              key={project.id}
              tiltMaxAngleX={8}
              tiltMaxAngleY={8}
              perspective={1000}
              transitionSpeed={1000}
              scale={1.02}
              glareEnable={true}
              glareMaxOpacity={0.15}
              glarePosition="all"
              className="h-full rounded-2xl"
            >
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: index * 0.15, type: "spring", bounce: 0.4 }}
                whileHover={{ y: [-8, -12, -8], transition: { duration: 1.5, repeat: Infinity, ease: "easeInOut" } }}
                className="bg-slate-800/40 rounded-2xl p-8 border border-slate-700/50 hover:bg-slate-800/80 hover:border-slate-600 transition-all duration-300 group shadow-lg hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:scale-110 group-hover:bg-blue-500/20 transition-all duration-500 group-hover:-rotate-6">
                    {projectIcons[index]}
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors duration-300">
                  {project.title}
                </h3>

                <p className="text-slate-400 leading-relaxed mb-6 font-light">
                  {project.description}
                </p>

                <ul className="mb-8 space-y-3">
                  {project.features.map((feature, i) => (
                    <li key={i} className="flex gap-3 text-sm text-slate-300 items-start">
                      <span className="text-purple-500 mt-0.5">❖</span>
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-slate-700/50">
                  {project.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 text-xs font-semibold text-blue-200 bg-blue-900/30 border border-blue-800/50 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </Tilt>
          ))}
        </div>

        {/* Awards & Recognition — replaces GithubStats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto mt-12"
        >
          {/* Stat cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {awardStats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="bg-slate-800/20 border border-slate-700/50 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:bg-slate-800/40 transition-colors"
              >
                <FaTrophy className={`${stat.color} text-2xl mb-3`} />
                <span className="text-2xl font-bold text-white mb-1">{stat.value}</span>
                <span className="text-xs text-slate-500 uppercase tracking-widest font-semibold">{stat.label}</span>
              </motion.div>
            ))}
          </div>

          {/* Award list */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {portfolioData.awards.map((award, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ x: 6, transition: { duration: 0.2 } }}
                className="flex items-start gap-4 bg-slate-800/20 border border-slate-700/50 rounded-xl p-5 hover:border-amber-500/40 hover:bg-slate-800/40 transition-all duration-300"
              >
                <div className="mt-0.5 flex-shrink-0 w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                  <FaTrophy className="text-amber-400 text-sm" />
                </div>
                <div>
                  <p className="text-slate-200 font-medium text-sm leading-snug">{award.title}</p>
                  <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest">{award.period}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;