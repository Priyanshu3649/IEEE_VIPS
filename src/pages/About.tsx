import { Navbar, Footer } from '../components/Layout';
import { motion } from 'motion/react';

export default function About() {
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
              About IEEE VIPS
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-foreground/60 max-w-2xl mx-auto"
            >
              Global Vision. Local Impact.
            </motion.p>
          </div>
        </section>

        {/* What is IEEE? */}
        <section className="section-container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-display font-bold mb-6">What is IEEE?</h2>
              <p className="text-foreground/70 mb-4 leading-relaxed">
                IEEE is the world's largest technical professional organization dedicated to advancing technology for the benefit of humanity.
              </p>
              <p className="text-foreground/70 leading-relaxed">
                With more than 400,000 members in over 160 countries, IEEE is a trusted voice for engineering, computing, and technology information around the globe.
              </p>
            </div>
            <div className="card bg-ieee-blue/5 border-ieee-blue/20">
               <p className="text-ieee-blue font-medium italic">"Advancing Technology for Humanity"</p>
            </div>
          </div>
        </section>

        {/* IEEE at VIPS */}
        <section className="bg-black/5 dark:bg-white/5 py-24">
          <div className="section-container">
            <h2 className="text-3xl font-display font-bold mb-8 text-center">IEEE at VIPS</h2>
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-foreground/70 mb-6 leading-relaxed">
                The IEEE Student Branch at Vivekananda Institute of Professional Studies focuses on fostering a culture of research, innovation, and technical growth. We organize ideathons, workshops, and research programs to prepare students for global challenges.
              </p>
              <p className="text-ieee-blue font-semibold">Coming Soon: Future Initiatives & Projects</p>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="section-container">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card">
              <h3 className="text-2xl font-bold mb-4 text-ieee-blue">Our Vision</h3>
              <ul className="space-y-3 text-foreground/70">
                <li>• Foster a research-driven student culture</li>
                <li>• Promote sustainable technology solutions</li>
                <li>• Build a strong technical community</li>
              </ul>
            </div>
            <div className="card">
              <h3 className="text-2xl font-bold mb-4 text-ieee-blue">Our Mission</h3>
              <ul className="space-y-3 text-foreground/70">
                <li>• Conduct workshops, ideathons, and research programs</li>
                <li>• Encourage IEEE publications and project development</li>
                <li>• Enable industry and academic collaboration</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Chapters & Affinity Groups */}
        <section className="section-container">
          <h2 className="text-3xl font-display font-bold mb-12 text-center">Chapters & Affinity Groups</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'IEEE Computer Society', desc: 'Focusing on computing and information processing.' },
              { title: 'IEEE WIE', desc: 'Women in Engineering affinity group.' },
              { title: 'IEEE Sustainability', desc: 'Initiatives for green technology.' }
            ].map(group => (
              <div key={group.title} className="card text-center">
                <h4 className="font-bold mb-2">{group.title}</h4>
                <p className="text-sm text-foreground/60 mb-4">{group.desc}</p>
                <span className="text-xs font-bold text-ieee-blue/50 uppercase">Coming Soon</span>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
