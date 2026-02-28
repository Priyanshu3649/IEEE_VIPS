import { Navbar, Footer } from '../components/Layout';
import { motion } from 'motion/react';

export default function Events() {
  const upcomingEvents = [
    { title: 'Research Paper Writing Workshop', desc: 'Learn the art of technical writing and publication.' },
    { title: 'GitHub & Resume Bootcamp', desc: 'Build your professional profile and master version control.' },
    { title: 'IEEE Membership Orientation', desc: 'Discover the benefits of being an IEEE member.' }
  ];

  return (
    <div className="min-h-screen selection:bg-ieee-blue/30">
      <Navbar />
      <main>
        {/* Page Hero */}
        <section className="bg-black/5 dark:bg-white/5 pt-20 pb-24">
          <div className="section-container text-center">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-display font-bold mb-6"
            >
              Events & Activities
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-foreground/60 max-w-2xl mx-auto"
            >
              Learn. Build. Innovate.
            </motion.p>
          </div>
        </section>

        {/* Featured Event */}
        <section className="section-container">
          <div className="card bg-ieee-blue text-white p-8 md:p-12 overflow-hidden relative">
            <div className="relative z-10 max-w-2xl">
              <div className="flex gap-2 mb-6 flex-wrap">
                {['Ideathon', 'AI', 'Sustainability', 'Research'].map(tag => (
                  <span key={tag} className="px-3 py-1 bg-white/20 rounded-full text-xs font-bold uppercase tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-white">AI for Sustainable Development Ideathon</h2>
              <p className="text-white/80 mb-8 text-lg">
                A problem-solving competition focused on using AI to address real-world sustainability challenges.
              </p>
              <div className="grid sm:grid-cols-2 gap-6 mb-10">
                <div className="text-sm">
                  <p className="font-bold opacity-60 uppercase mb-1">Team Size</p>
                  <p>2–3 members</p>
                </div>
                <div className="text-sm">
                  <p className="font-bold opacity-60 uppercase mb-1">Entry Fee</p>
                  <p>Free for IEEE members | ₹50 for non-members</p>
                </div>
              </div>
              <button className="bg-white text-ieee-blue px-8 py-3 rounded-md font-bold hover:bg-white/90 transition-all">
                Register Now
              </button>
            </div>
            <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 -skew-x-12 translate-x-1/2"></div>
          </div>
        </section>

        {/* Upcoming Events */}
        <section className="section-container">
          <h2 className="text-3xl font-display font-bold mb-12">Upcoming Events</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {upcomingEvents.map(event => (
              <div key={event.title} className="card flex flex-col">
                <div className="mb-4">
                  <span className="px-2 py-1 bg-ieee-blue/10 text-ieee-blue text-[10px] font-bold uppercase rounded">Upcoming</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                <p className="text-foreground/60 text-sm mb-6 flex-grow">{event.desc}</p>
                <span className="text-xs font-bold text-ieee-blue/50 uppercase">Coming Soon</span>
              </div>
            ))}
          </div>
        </section>

        {/* Why Attend? */}
        <section className="bg-black/5 dark:bg-white/5 py-24">
          <div className="section-container">
            <h2 className="text-3xl font-display font-bold mb-12 text-center">Why Attend IEEE Events?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: 'Hands-on Learning', desc: 'Gain practical skills through workshops and projects.' },
                { title: 'Research Exposure', desc: 'Get guidance on writing and publishing research papers.' },
                { title: 'Networking', desc: 'Connect with mentors and peers from the global IEEE network.' }
              ].map(benefit => (
                <div key={benefit.title} className="text-center">
                  <h4 className="font-bold mb-2">{benefit.title}</h4>
                  <p className="text-sm text-foreground/60">{benefit.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
