import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white">About Me</h2>
            <div className="h-px bg-slate-700 flex-grow max-w-xs"></div>
          </div>
          
          <div className="prose prose-lg prose-invert text-slate-400 text-lg leading-relaxed">
            <p>{portfolioData.about.description}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
