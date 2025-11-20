import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Layout = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="min-h-screen flex flex-col bg-primary text-text-primary">
      {/* Header */}
      <header className="fixed w-full top-0 z-50 bg-primary/80 backdrop-blur-md border-b border-white/10">
        <div className="container-custom flex items-center justify-between h-16">
          <Link to="/" className="text-xl font-bold tracking-tight text-white">
            Edoardo<span className="text-accent">.dev</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="/#about" className="text-sm font-medium text-text-secondary hover:text-accent transition-colors">About</a>
            <a href="/#experience" className="text-sm font-medium text-text-secondary hover:text-accent transition-colors">Experience</a>
            <a href="/#skills" className="text-sm font-medium text-text-secondary hover:text-accent transition-colors">Skills</a>
            <a href="/#contact" className="text-sm font-medium text-text-secondary hover:text-accent transition-colors">Contact</a>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 text-text-secondary hover:text-white" onClick={toggleMenu}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-secondary border-b border-white/10 overflow-hidden"
            >
              <nav className="flex flex-col p-4 space-y-4">
                <a href="/#about" className="text-base font-medium text-text-secondary hover:text-accent" onClick={toggleMenu}>About</a>
                <a href="/#experience" className="text-base font-medium text-text-secondary hover:text-accent" onClick={toggleMenu}>Experience</a>
                <a href="/#skills" className="text-base font-medium text-text-secondary hover:text-accent" onClick={toggleMenu}>Skills</a>
                <a href="/#contact" className="text-base font-medium text-text-secondary hover:text-accent" onClick={toggleMenu}>Contact</a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-16">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-secondary py-12 border-t border-white/10">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <Link to="/" className="text-xl font-bold text-white">
                Edoardo<span className="text-accent">.dev</span>
              </Link>
              <p className="mt-2 text-sm text-text-secondary">
                Building digital experiences with passion and precision.
              </p>
            </div>

            <div className="flex space-x-6 mb-6 md:mb-0">
              <a href="#" className="text-text-secondary hover:text-accent transition-colors">
                <Github size={20} />
              </a>
              <a href="#" className="text-text-secondary hover:text-accent transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="mailto:contact@edoardo.dev" className="text-text-secondary hover:text-accent transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-text-secondary">
            <p>&copy; {new Date().getFullYear()} Edoardo Menicucci. All rights reserved.</p>
            <div className="mt-4 md:mt-0 space-x-6">
              <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
