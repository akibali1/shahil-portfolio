import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { FaTrophy, FaMedal, FaAward, FaStar } from 'react-icons/fa';

const awardStats = [
  {
    icon: <FaTrophy className="text-amber-400 text-2xl mb-3" />,
    value: "6+",
    label: "Awards Won",
  },
  {
    icon: <FaMedal className="text-sky-400 text-2xl mb-3" />,
    value: "#2",
    label: "National BDE Rank",
  },
  {
    icon: <FaStar className="text-violet-400 text-2xl mb-3" />,
    value: "126%",
    label: "Avg Target Achievement",
  },
  {
    icon: <FaAward className="text-emerald-400 text-2xl mb-3" />,
    value: "CROWN",
    label: "CLAP Program – Q1 FY26",
  },
];

const Awards = () => {
  return (
    <section id="awards" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <div className="h-px bg-slate-700 flex-grow max-w-sm" />
          <h2 className="text-3xl md:text-4xl font-bold text-white whitespace-nowrap">
            Awards & Recognition
          </h2>
          <div className="h-px bg-slate-700 flex-grow" />
        </motion.div>

        {/* Top stat cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14"
        >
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
              {stat.icon}
              <span className="text-2xl font-bold text-white mb-1">{stat.value}</span>
              <span className="text-xs text-slate-500 uppercase tracking-widest font-semibold">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Award list */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {portfolioData.awards.map((award, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ x: 6, transition: { duration: 0.2 } }}
              className="flex items-start gap-4 bg-slate-800/20 border border-slate-700/50 rounded-xl p-5 hover:border-amber-500/40 hover:bg-slate-800/40 transition-all duration-300"
            >
              <div className="mt-0.5 flex-shrink-0 w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                <FaTrophy className="text-amber-400 text-sm" />
              </div>
              <div>
                <p className="text-slate-200 font-medium text-sm leading-snug">
                  {award.title}
                </p>
                <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest">
                  {award.period}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Awards;