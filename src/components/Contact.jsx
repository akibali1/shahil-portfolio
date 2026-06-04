import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { FiMail, FiLinkedin, FiPhone } from 'react-icons/fi';


const Contact = () => {
  const { phone, email, linkedin, github } = portfolioData.contact;

  return (
    <section id="contact" className="py-24 bg-slate-900/50 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Get In Touch</h2>
          <p className="text-lg text-slate-400 mb-12 max-w-xl mx-auto leading-relaxed">
           I am currently exploring new opportunities in Business Development and Enterprise Sales.
Whether you have a partnership proposal, a business opportunity, or just want to connect — my inbox is always open!
          </p>

          <div className="flex flex-wrap justify-center gap-6 md:gap-8 mb-16">
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-3 text-slate-300 hover:text-blue-400 transition-colors group"
            >
              <div className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center group-hover:border-blue-400 group-hover:bg-blue-500/10 transition-all">
                <FiMail size={20} />
              </div>
              <span className="font-medium hidden sm:block">{email}</span>
            </a>

            <a
              href={`tel:${phone}`}
              className="flex items-center gap-3 text-slate-300 hover:text-purple-400 transition-colors group"
            >
              <div className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center group-hover:border-purple-400 group-hover:bg-purple-500/10 transition-all">
                <FiPhone size={20} />
              </div>
              <span className="font-medium hidden sm:block">{phone}</span>
            </a>
          </div>

          <div className="flex justify-center gap-6">
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-blue-500 hover:-translate-y-1 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={28} />
            </a>
          </div>
          
          <div className="mt-8">

            <h3 className="text-2xl font-bold text-white mb-6">Drop a Message</h3>
            <form 
              action="https://api.web3forms.com/submit" 
              method="POST" 
              className="bg-slate-800/30 p-8 rounded-2xl border border-slate-700/50 text-left max-w-xl mx-auto backdrop-blur-sm"
            >
<input type="hidden" name="access_key" value={import.meta.env.VITE_WEB3FORMS_ACCESS_KEY} />
              
              <div className="mb-6">
                <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-2">Name</label>
                <input type="text" id="name" name="name" required className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors" placeholder="Your Full Name" />
              </div>
              
              <div className="mb-6">
                <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                <input type="email" id="email" name="email" required className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors" placeholder="hello@company.com" />
              </div>
              
              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                <textarea id="message" name="message" rows="4" required className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors resize-none" placeholder="Provide some project details or just say hi..."></textarea>
              </div>
              
              <button type="submit" className="w-full py-4 rounded-xl gradient-bg text-white font-bold hover:shadow-lg hover:shadow-purple-500/25 transition-all outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-darkNavy focus:ring-purple-500 group flex justify-center items-center gap-2">
                Send Message
                <FiMail className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <p className="text-sm text-center text-slate-500 mt-6 font-medium">
                I typically respond within 24 hours.
              </p>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
