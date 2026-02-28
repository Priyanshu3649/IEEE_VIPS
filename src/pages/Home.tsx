import { Navbar, Footer } from '../components/Layout';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, ArrowRight, Zap, Shield, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const images = [
    '/assets/hero/1.jpg',
    '/assets/hero/2.png',
    '/assets/hero/3.jpg',
    '/assets/hero/4.jpeg',
    '/assets/hero/5.jpeg'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentImage}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-slate-950/60 dark:bg-slate-950/80 z-10"></div>
            <img
              src={images[currentImage]}
              alt={`Slideshow ${currentImage + 1}`}
              className="w-full h-full object-cover"
              loading="eager"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="section-container relative z-20 w-full">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.span 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-ieee-accent uppercase bg-ieee-accent/10 border border-ieee-accent/20 rounded-full"
            >
              Region 10 • Delhi Section
            </motion.span>
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-display font-bold text-white mb-6 leading-tight drop-shadow-2xl">
              IEEE <span className="text-ieee-blue-light">VIPS</span>
            </h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl sm:text-2xl font-medium text-white/90 mb-8 italic tracking-wide drop-shadow-lg"
            >
              "Advancing Technology for Humanity"
            </motion.p>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-lg text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed drop-shadow-md"
            >
              The IEEE Student Branch at Vivekananda Institute of Professional Studies is a premier hub for innovation, fostering a research-driven culture and technical excellence.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row justify-center items-center gap-6"
            >
              <a 
                href="https://www.ieee.org/membership/join/index.html" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group btn-primary px-10 py-4 text-lg bg-ieee-blue hover:bg-ieee-blue-light border-none shadow-[0_0_30px_rgba(0,98,155,0.5)] w-full sm:w-auto"
              >
                Join the Community
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </a>
              <Link 
                to="/events" 
                className="btn-secondary px-10 py-4 text-lg border-white/40 text-white hover:bg-white/10 backdrop-blur-md w-full sm:w-auto transition-all"
              >
                Explore Events
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0], y: [0, 10, 0] }}
        transition={{ duration: 3, repeat: Infinity, delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white/50"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-ieee-accent rounded-full"
          />
        </div>
      </motion.div>

      {/* Progress Bar for Slideshow */}
      <div className="absolute bottom-0 left-0 h-1 bg-ieee-blue/50 z-30 transition-all duration-500" style={{ width: `${((currentImage + 1) / images.length) * 100}%` }}></div>
    </section>
  );
};

const AboutPreview = () => {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden bg-white dark:bg-slate-950">
      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <div className="inline-block p-3 bg-ieee-blue/10 rounded-2xl mb-6 text-ieee-blue">
              <Globe size={32} />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">
              Empowering the Next <br className="hidden sm:block" />
              <span className="text-ieee-blue">Generation</span> of Engineers
            </h2>
            <p className="text-foreground/70 text-lg mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
              IEEE VIPS provides students with a platform to enhance their technical skills, engage in cutting-edge research, and connect with a global network of professionals. We bridge the gap between academic theory and industry practice through hands-on learning.
            </p>
            <div className="grid sm:grid-cols-2 gap-6 md:gap-8 mb-12 text-left">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 transition-colors">
                <div className="mt-1 text-ieee-blue shrink-0"><Zap size={20} /></div>
                <div>
                  <h4 className="font-bold mb-1">Innovation First</h4>
                  <p className="text-sm text-foreground/60">Fostering a culture of creative problem solving.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 transition-colors">
                <div className="mt-1 text-ieee-blue shrink-0"><Shield size={20} /></div>
                <div>
                  <h4 className="font-bold mb-1">Global Standards</h4>
                  <p className="text-sm text-foreground/60">Aligning with international technical excellence.</p>
                </div>
              </div>
            </div>
            <Link to="/about" className="btn-primary group w-full sm:w-auto">
              Learn More About Us
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
            </Link>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative mt-12 lg:mt-0"
          >
            <div className="aspect-square sm:aspect-[4/3] lg:aspect-square rounded-3xl overflow-hidden shadow-2xl border border-black/5 dark:border-white/10 group">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" 
                alt="Collaboration" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ieee-blue/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            <motion.div 
              initial={{ x: 20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-6 -left-6 sm:-bottom-10 sm:-left-10 card p-6 sm:p-8 backdrop-blur-xl bg-white/90 dark:bg-slate-900/90 border-ieee-blue/20 shadow-xl"
            >
              <p className="text-3xl sm:text-4xl font-bold text-ieee-blue mb-1">400k+</p>
              <p className="text-sm font-medium text-foreground/60">Global Members</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-ieee-blue/5 -skew-x-12 translate-x-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-ieee-accent/5 rounded-full -translate-x-1/2 translate-y-1/2 blur-3xl pointer-events-none"></div>
    </section>
  );
};

const FocusAreas = () => {
  const areas = [
    {
      title: 'AI for Sustainability',
      description: 'Leveraging artificial intelligence to solve real-world environmental and social challenges.',
      icon: '🌱'
    },
    {
      title: 'Research & Innovation',
      description: 'Fostering a culture of inquiry through paper publications, projects, and technical exploration.',
      icon: '🔬'
    },
    {
      title: 'Technical Community',
      description: 'Building a strong network of peers and mentors to share knowledge and grow together.',
      icon: '🤝'
    }
  ];

  return (
    <section className="section-container bg-white dark:bg-slate-950">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">Our Focus Areas</h2>
          <div className="w-20 h-1 bg-ieee-blue mx-auto rounded-full"></div>
        </motion.div>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {areas.map((area, idx) => (
          <motion.div
            key={area.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.6 }}
            whileHover={{ y: -10 }}
            className="card group hover:border-ieee-blue/30 transition-all duration-300 bg-slate-50/50 dark:bg-slate-900/50"
          >
            <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-300">{area.icon}</div>
            <h3 className="text-xl font-bold mb-4 group-hover:text-ieee-blue transition-colors">{area.title}</h3>
            <p className="text-foreground/60 leading-relaxed">{area.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const EventsPreview = () => (
  <section className="bg-black/5 dark:bg-white/5">
    <div className="section-container">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
        <div>
          <h2 className="text-3xl font-display font-bold mb-2">Upcoming Events</h2>
          <p className="text-foreground/60">Stay updated with our latest activities and workshops.</p>
        </div>
        <Link to="/events" className="btn-secondary">
          View All Events
        </Link>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="card flex flex-col items-center justify-center min-h-[200px] border-dashed">
            <p className="text-foreground/40 font-medium">Coming Soon</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const MembershipCTA = () => (
  <section className="section-container bg-white dark:bg-slate-950">
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="bg-gradient-to-br from-ieee-blue to-ieee-blue-light rounded-[2rem] p-8 md:p-16 text-white overflow-hidden relative shadow-2xl"
    >
      <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-8 text-white leading-tight">Ready to Shape the Future?</h2>
          <ul className="space-y-5 mb-12">
            {[
              'Access to the world\'s largest technical library (IEEE Xplore)',
              'Networking opportunities with global industry leaders',
              'Exclusive scholarships, grants, and competition entries'
            ].map((benefit) => (
              <motion.li 
                key={benefit} 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-4"
              >
                <div className="mt-1 bg-white/20 rounded-full p-1.5 shrink-0">
                  <Sun size={16} className="text-ieee-accent" />
                </div>
                <span className="text-white/90 text-lg">{benefit}</span>
              </motion.li>
            ))}
          </ul>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="https://www.ieee.org/membership/join/index.html" target="_blank" rel="noopener noreferrer" className="bg-white text-ieee-blue hover:bg-ieee-accent hover:text-ieee-blue px-10 py-4 rounded-xl font-bold transition-all shadow-xl inline-flex items-center justify-center group">
              Join IEEE Now
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
        <div className="hidden md:block relative">
          <motion.div 
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ 
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="aspect-square rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-inner group overflow-hidden"
          >
            <span className="text-white/20 text-8xl font-bold select-none group-hover:text-white/40 transition-colors duration-500">IEEE</span>
            <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent"></div>
          </motion.div>
          {/* Floating accent elements */}
          <div className="absolute -top-6 -right-6 w-12 h-12 bg-ieee-accent rounded-full blur-xl opacity-50 animate-pulse"></div>
          <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-white rounded-full blur-2xl opacity-20"></div>
        </div>
      </div>
      
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
    </motion.div>
  </section>
);

export default function Home() {
  return (
    <div className="min-h-screen selection:bg-ieee-blue/30">
      <Navbar />
      <main>
        <Hero />
        <AboutPreview />
        <FocusAreas />
        <EventsPreview />
        <MembershipCTA />
      </main>
      <Footer />
    </div>
  );
}
