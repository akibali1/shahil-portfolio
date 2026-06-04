import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { portfolioData } from '../data/portfolioData';
import { FiDownload, FiArrowRight } from 'react-icons/fi';
import { TypeAnimation } from 'react-type-animation';
import Magnetic from './Magnetic';

const Hero = () => {
  const { name, title, tagline, subtext } = portfolioData.hero;
  
  const titlePart1 = title.split('|')[0].trim();
  const titlePart2 = title.split('|')[1].trim();

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50, damping: 15 } },
  };

  return (
    <section id="hero" className="min-h-screen flex items-center pt-20 relative overflow-hidden">
      {/* Background decoration */}
      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px] pointer-events-none"
      ></motion.div>
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px] pointer-events-none"
      ></motion.div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          className="max-w-4xl"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={itemVariants}>
            <p className="text-blue-400 font-medium tracking-wide mb-4 text-lg">Hi, my name is</p>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-4">
              {name}.
            </h1>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-400 mb-6 min-h-[120px] md:min-h-0">
              <TypeAnimation
                sequence={[
                  titlePart1,
                  1500,
                  `| ${titlePart2}`,
                  1500,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="gradient-text inline-block"
              />
            </h2>
          </motion.div>

          <motion.div variants={itemVariants}>
            <p className="text-xl md:text-2xl text-slate-300 mb-6 font-light leading-relaxed max-w-2xl">
              {tagline}
            </p>
            <p className="text-lg text-slate-400 mb-10 max-w-2xl leading-relaxed">
              {subtext}
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Magnetic>
                <a
href="/Mustafa_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center gap-2 px-8 py-4 rounded-full gradient-bg text-white font-bold hover:shadow-lg hover:shadow-purple-500/25 transition-all"
                >
                  Download Resume
                  <FiDownload className="group-hover:-translate-y-1 transition-transform" />
                </a>
              </Magnetic>
              
              <Magnetic>
                <Link
                  to="projects"
                  smooth={true}
                  duration={500}
                  offset={-80}
                  className="group cursor-pointer flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-slate-800/80 text-white font-bold hover:bg-slate-700 transition-all border border-slate-700"
                >
                  View Work
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </Magnetic>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
