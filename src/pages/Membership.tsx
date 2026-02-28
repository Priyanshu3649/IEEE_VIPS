import { Navbar, Footer } from '../components/Layout';
import { motion } from 'motion/react';
import { Sun, CheckCircle } from 'lucide-react';

export default function Membership() {
  const benefits = [
    { title: 'IEEE Xplore Digital Library', desc: 'Access to the world\'s largest technical library with over 5 million documents.' },
    { title: 'Global Networking', desc: 'Connect with over 400,000 members in 160+ countries.' },
    { title: 'Scholarships & Grants', desc: 'Exclusive access to IEEE foundation scholarships and travel grants.' },
    { title: 'Professional Development', desc: 'Certificates, leadership opportunities, and career resources.' },
    { title: 'Society Memberships', desc: 'Join specialized societies like Computer Society, Robotics, etc.' },
    { title: 'Google Workspace', desc: 'Get a professional ieee.org email address.' }
  ];

  return (
    <div className="min-h-screen selection:bg-ieee-blue/30">
      <Navbar />
      <main>
        <section className="bg-black/5 dark:bg-white/5 pt-20 pb-24">
          <div className="section-container text-center">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-display font-bold mb-6"
            >
              Join IEEE
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-foreground/60 max-w-2xl mx-auto"
            >
              Unlock a world of opportunities and advance your career.
            </motion.p>
          </div>
        </section>

        <section className="section-container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, idx) => (
              <motion.div 
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="card"
              >
                <div className="text-ieee-blue mb-4">
                  <CheckCircle size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-foreground/60 text-sm leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="bg-ieee-blue py-24 text-white">
          <div className="section-container text-center">
            <h2 className="text-3xl font-display font-bold mb-8 text-white">Ready to become a member?</h2>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a 
                href="https://www.ieee.org/membership/join/index.html" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white text-ieee-blue px-8 py-3 rounded-md font-bold hover:bg-white/90 transition-all shadow-lg"
              >
                Join Global IEEE
              </a>
              <a 
                href="https://chat.whatsapp.com/placeholder" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-ieee-blue-light text-white px-8 py-3 rounded-md font-bold hover:bg-ieee-blue-light/90 transition-all border border-white/20"
              >
                Join VIPS Community
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
