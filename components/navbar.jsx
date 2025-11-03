import Link from 'next/link';
import { FaGithub, FaLinkedinIn, FaDribbble, FaTwitter } from 'react-icons/fa'; 

const Navbar = () => {
  return (
    <nav className="fixed w-full z-10 bg-white bg-opacity-90 backdrop-blur-sm shadow-sm py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        
        <Link href="/" className="text-2xl font-bold text-gray-800 hover:text-indigo-600 transition-colors">
            KF
        </Link>

        <div className="hidden md:flex flex-grow justify-center space-x-8">
          <Link href="#home" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">
              Home
          </Link>
          <Link href="#about" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">
              About
          </Link>
          <Link href="#projects" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">
              Projects
          </Link>
          <Link href="#articles" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">
              Articles
          </Link>
        </div>

        <div className="flex items-center space-x-4">
          <a href="https://github.com/KarelFelixJuanito" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-800 transition-colors">
            <FaGithub className="w-6 h-6" />
          </a>
          <a href="https://linkedin.com/in/KarelFelixJuanito" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-600 transition-colors">
            <FaLinkedinIn className="w-6 h-6" />
          </a>
          <a href="https://dribbble.com/KarelFelix" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-pink-500 transition-colors">
            <FaDribbble className="w-6 h-6" />
          </a>
          <a href="https://twitter.com/felll" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-400 transition-colors">
            <FaTwitter className="w-6 h-6" />
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;