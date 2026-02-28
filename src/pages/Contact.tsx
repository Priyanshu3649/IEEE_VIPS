import { Navbar, Footer } from '../components/Layout';
import { motion } from 'motion/react';
import { Mail, MapPin, Globe, Linkedin, Instagram } from 'lucide-react';

export default function Contact() {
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
              Get in Touch
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-foreground/60 max-w-2xl mx-auto"
            >
              Have questions? We're here to help you on your technical journey.
            </motion.p>
          </div>
        </section>

        <section className="section-container">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="card">
              <h2 className="text-2xl font-bold mb-8">Send us a Message</h2>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-md bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 focus:border-ieee-blue outline-none transition-colors"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 rounded-md bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 focus:border-ieee-blue outline-none transition-colors"
                    placeholder="Enter your email address"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea 
                    rows={4}
                    className="w-full px-4 py-3 rounded-md bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 focus:border-ieee-blue outline-none transition-colors"
                    placeholder="Type your message here..."
                  ></textarea>
                </div>
                <button className="btn-primary w-full">Send Message</button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-8">Contact Information</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-ieee-blue/10 rounded-lg text-ieee-blue">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold">Location</h4>
                      <p className="text-foreground/60 text-sm">Vivekananda Institute of Professional Studies, AU Block, Pitampura, New Delhi - 110034</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-ieee-blue/10 rounded-lg text-ieee-blue">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold">Email</h4>
                      <p className="text-foreground/60 text-sm">ieee@vips.edu</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-ieee-blue/10 rounded-lg text-ieee-blue">
                      <Globe size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold">Official Support</h4>
                      <p className="text-foreground/60 text-sm">+91 9313686893</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-bold mb-4">Follow Us</h4>
                <div className="flex gap-4">
                  <a href="https://www.linkedin.com/company/ieee-vips/posts/?feedView=all" target="_blank" rel="noopener noreferrer" className="p-3 bg-black/5 dark:bg-white/5 rounded-lg hover:text-ieee-blue transition-colors"><Linkedin size={20} /></a>
                  <a href="https://www.instagram.com/ieee.vips?igsh=bjF4MGhycTJ3NW9s" target="_blank" rel="noopener noreferrer" className="p-3 bg-black/5 dark:bg-white/5 rounded-lg hover:text-ieee-blue transition-colors"><Instagram size={20} /></a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
