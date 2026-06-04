import { FiDownload } from 'react-icons/fi';

const ResumeDownload = () => {
  return (
    <a
      href="/resume.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full gradient-bg text-white text-sm font-medium hover:shadow-lg hover:shadow-purple-500/30 transition-shadow"
    >
      <FiDownload />
      <span>Download Resume</span>
    </a>
  );
};

export default ResumeDownload;

