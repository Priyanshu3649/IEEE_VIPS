import { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Linkedin, Mail, Github, Instagram } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'dark';
    }
    return 'dark';
  });

  const location = useLocation();

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Events', href: '/events' },
    { name: 'Team', href: '/team' },
    { name: 'Membership', href: '/membership' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 dark:bg-bg-dark/80 backdrop-blur-md border-b border-black/5 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-display font-bold text-ieee-blue">IEEE VIPS</Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.href 
                    ? 'text-ieee-blue' 
                    : 'text-foreground/70 hover:text-ieee-blue'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>

          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-foreground/70"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-white dark:bg-bg-dark border-b border-black/5 dark:border-white/10"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="block px-3 py-2 rounded-md text-base font-medium text-foreground/70 hover:text-ieee-blue hover:bg-black/5 dark:hover:bg-white/5"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const Footer = () => (
  <footer className="bg-white dark:bg-bg-dark border-t border-black/5 dark:border-white/10 pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <span className="text-2xl font-display font-bold text-ieee-blue mb-4 block">IEEE VIPS</span>
          <p className="text-foreground/60 max-w-sm mb-6">
            Advancing Technology for Humanity. The IEEE Student Branch at VIPS is committed to technical excellence and professional growth.
          </p>
          <div className="flex space-x-4">
            <a href="https://www.instagram.com/ieee.vips?igsh=bjF4MGhycTJ3NW9s" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-black/5 dark:bg-white/5 hover:text-ieee-blue transition-colors"><Instagram size={20} /></a>
            <a href="https://www.linkedin.com/company/ieee-vips/posts/?feedView=all" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-black/5 dark:bg-white/5 hover:text-ieee-blue transition-colors"><Linkedin size={20} /></a>
            <a href="mailto:ieee@vips.edu" className="p-2 rounded-full bg-black/5 dark:bg-white/5 hover:text-ieee-blue transition-colors"><Mail size={20} /></a>
          </div>
        </div>
        <div>
          <h4 className="font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-foreground/60 text-sm">
            <li><Link to="/about" className="hover:text-ieee-blue transition-colors">About Us</Link></li>
            <li><Link to="/events" className="hover:text-ieee-blue transition-colors">Events</Link></li>
            <li><Link to="/membership" className="hover:text-ieee-blue transition-colors">Membership</Link></li>
            <li><Link to="/contact" className="hover:text-ieee-blue transition-colors">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6">Contact Us</h4>
          <ul className="space-y-4 text-foreground/60 text-sm">
            <li>Vivekananda Institute of Professional Studies</li>
            <li>AU Block, Pitampura, New Delhi</li>
            <li>Email: ieee@vips.edu</li>
            <li>Phone: +91 9313686893</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-black/5 dark:border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-foreground/40">
        <p>© {new Date().getFullYear()} IEEE VIPS Student Branch. All Rights Reserved.</p>
        <div className="flex items-center gap-2">
          <span>Made with</span>
          <Sun size={14} className="text-ieee-accent" />
          <span>for the Community</span>
        </div>
      </div>
    </div>
  </footer>
);
