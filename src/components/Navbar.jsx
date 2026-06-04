import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { FiMenu, FiX } from 'react-icons/fi';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useSound } from '../hooks/useSound';
import Magnetic from './Magnetic';

const navLinks = [
  { name: 'Home', to: 'hero' },
  { name: 'About', to: 'about' },
  { name: 'Experience', to: 'experience' },
  { name: 'Projects', to: 'projects' },
  { name: 'Skills', to: 'skills' },
  { name: 'Education', to: 'education' },
  { name: 'Contact', to: 'contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { playHover, playClick } = useSound();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-darkNavy/90 backdrop-blur-md shadow-lg shadow-black/20 py-4' : 'bg-transparent py-6'
      }`}
    >
      <motion.div
        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 origin-left"
        style={{ scaleX }}
      />
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-bold font-sans tracking-tighter"
        >
          <a href="#" className="flex items-center gap-1 cursor-pointer">
            <span className="text-white">MUSTAFA</span>
            <span className="gradient-text"> SHAIKH</span>
          </a>
        </motion.div>

        {/* Desktop Nav */}
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="hidden md:flex items-center gap-8"
        >
          {navLinks.map((link) => (
            <motion.div key={link.name} whileHover={{ y: [-2, -5, -2], transition: { duration: 1.5, repeat: Infinity, ease: "easeInOut" } }}>
              <Link
                to={link.to}
                smooth={true}
                duration={500}
                spy={true}
                offset={-80}
                activeClass="text-blue-400 font-medium scale-110"
                className="text-sm font-medium text-slate-300 hover:text-white transition-all cursor-pointer block"
                onMouseEnter={playHover}
                onClick={playClick}
              >
                {link.name}
              </Link>
            </motion.div>
          ))}
          <motion.div whileHover={{ y: [-2, -6, -2], transition: { duration: 1.5, repeat: Infinity, ease: "easeInOut" } }}>
            <Magnetic>
              <Link
                to="contact"
                smooth={true}
                duration={500}
                offset={-80}
                className="cursor-pointer px-5 py-2 rounded-full gradient-bg text-white text-sm font-medium hover:shadow-lg hover:shadow-blue-500/30 transition-shadow block"
                onMouseEnter={playHover}
                onClick={playClick}
              >
                Hire Me
              </Link>
            </Magnetic>
          </motion.div>
        </motion.nav>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-slate-300 hover:text-white transition-colors focus:outline-none"
          >
            {isOpen ? <FiX size={28} /> : <FiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <motion.div
        initial={false}
        animate={isOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        className="md:hidden overflow-hidden bg-darkNavy/95 backdrop-blur-xl border-b border-slate-800"
      >
        <div className="flex flex-col items-center py-6 gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              smooth={true}
              duration={500}
              offset={-80}
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              {link.name}
            </Link>
          ))}
        </div>
      </motion.div>
    </header>
  );
};

export default Navbar;
