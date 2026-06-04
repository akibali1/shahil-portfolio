import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import {
  FaHandshake, FaUsers, FaChartLine, FaBullseye,
  FaUserTie, FaTrophy, FaCogs, FaProjectDiagram
} from 'react-icons/fa';

// Relevant sales icons mapped per skill
const getSkillIcon = (skillName) => {
  const iconMap = {
    "B2B & Enterprise Sales":           <FaHandshake className="text-sky-400 text-base" />,
    "Consultative Selling":             <FaUserTie className="text-sky-400 text-base" />,
    "Lead Generation & Qualification":  <FaBullseye className="text-sky-400 text-base" />,
    "Deal Closure":                     <FaTrophy className="text-sky-400 text-base" />,
    "Pipeline Management":              <FaProjectDiagram className="text-sky-400 text-base" />,
    "Key Account Management":           <FaUserTie className="text-emerald-400 text-base" />,
    "Client Retention & Expansion":     <FaHandshake className="text-emerald-400 text-base" />,
    "Wallet Share Growth":              <FaChartLine className="text-emerald-400 text-base" />,
    "Stakeholder Management":           <FaUsers className="text-emerald-400 text-base" />,
    "SLA Management":                   <FaCogs className="text-emerald-400 text-base" />,
    "Team Leadership & Coaching":       <FaUsers className="text-violet-400 text-base" />,
    "Player-Coach Management":          <FaUserTie className="text-violet-400 text-base" />,
    "Sales Training & Development":     <FaBullseye className="text-violet-400 text-base" />,
    "KPI & Performance Tracking":       <FaChartLine className="text-violet-400 text-base" />,
    "Cross-functional Collaboration":   <FaProjectDiagram className="text-violet-400 text-base" />,
    "Revenue Growth & P&L Ownership":  <FaChartLine className="text-amber-400 text-base" />,
    "Business Development":             <FaHandshake className="text-amber-400 text-base" />,
    "Strategic Planning":               <FaProjectDiagram className="text-amber-400 text-base" />,
    "Negotiation":                      <FaTrophy className="text-amber-400 text-base" />,
    "CRM & Sales Operations":           <FaCogs className="text-amber-400 text-base" />,
  };
  return iconMap[skillName] || <span className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-1" />;
};

const skillCategories = [
  {
    title: "Sales",
    key: "sales",
    accent: "hover:border-sky-500/50 hover:shadow-[0_8px_30px_rgba(56,189,248,0.12)]",
    badge: "bg-sky-500/10 text-sky-300 border-sky-700/40",
  },
  {
    title: "Account Management",
    key: "accountManagement",
    accent: "hover:border-emerald-500/50 hover:shadow-[0_8px_30px_rgba(52,211,153,0.12)]",
    badge: "bg-emerald-500/10 text-emerald-300 border-emerald-700/40",
  },
  {
    title: "Leadership",
    key: "leadership",
    accent: "hover:border-violet-500/50 hover:shadow-[0_8px_30px_rgba(167,139,250,0.12)]",
    badge: "bg-violet-500/10 text-violet-300 border-violet-700/40",
  },
  {
    title: "Strategy & Operations",
    key: "strategy",
    accent: "hover:border-amber-500/50 hover:shadow-[0_8px_30px_rgba(251,191,36,0.12)]",
    badge: "bg-amber-500/10 text-amber-300 border-amber-700/40",
  },
];

const Skills = () => {
  const skills = portfolioData.skills;

  return (
    <section id="skills" className="py-24 bg-slate-900/50 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <div className="h-px bg-slate-700 flex-grow max-w-sm" />
          <h2 className="text-3xl md:text-4xl font-bold text-white whitespace-nowrap">
            Core Skills
          </h2>
          <div className="h-px bg-slate-700 flex-grow" />
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1, type: "spring" }}
              whileHover={{
                y: -6,
                transition: { duration: 0.3, ease: "easeOut" },
              }}
              className={`bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6 transition-all duration-300 ${category.accent}`}
            >
              <h3 className="text-base font-semibold text-slate-200 mb-4 pb-3 border-b border-slate-700/60 tracking-wide uppercase">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {skills[category.key].map((skill, i) => (
                  <motion.span
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-lg border cursor-default transition-colors ${category.badge}`}
                  >
                    {getSkillIcon(skill)}
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;