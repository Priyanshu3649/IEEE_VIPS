import { Navbar, Footer } from '../components/Layout';
import { motion } from 'motion/react';
import { Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

interface TeamMember {
  name: string;
  designation: string;
  class: string;
  year: string;
  linkedin: string;
  email: string;
  bio: string;
}

const teamData: TeamMember[] = [
  {
    name: "Aviral Bohra",
    designation: "Chair-person",
    class: "CSE B",
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/aviralbohra/",
    email: "aviralbohra00@gmail.com",
    bio: "A visionary leader with a deep passion for community building and technological innovation. As Chairperson, Aviral steers IEEE VIPS towards excellence, fostering a culture of research and collaboration among students."
  },
  {
    name: "Aanya Aggarwal",
    designation: "Vice-Chairperson",
    class: "CSE B",
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/aanya-aggarwal/",
    email: "aanya.aggarwal.in@gmail.com",
    bio: "Driven by a commitment to technical growth, Aanya works closely with the branch leadership to implement strategic initiatives and ensure a smooth operational flow for all student activities."
  },
  {
    name: "Aditya Pratap Singh",
    designation: "Vice-Chairperson",
    class: "AI/DS-A",
    year: "3rd",
    linkedin: "https://www.linkedin.com/in/aditya-pratap-singh25/",
    email: "adityasingh.devs@gmail.com",
    bio: "Bringing experience and technical depth from the AI/DS domain, Aditya mentors junior members and helps bridge the gap between complex research and practical application."
  },
  {
    name: "Yuvraj Makani",
    designation: "General Secretary",
    class: "IIOT",
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/yuvrajmakani/",
    email: "yuvrajmakani7@gmail.com",
    bio: "With a keen eye for detail and organizational excellence, Yuvraj manages the branch's documentation and internal communication, ensuring every initiative is well-recorded and executed."
  },
  {
    name: "Bharat Goyal",
    designation: "Treasurer",
    class: "CSE AM B",
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/bharat-goyal-b1036b307/",
    email: "bharat.goyal2806@gmail.com",
    bio: "Responsible for the financial health of the branch, Bharat ensures transparent resource allocation and budget management for all workshops and events."
  },
  {
    name: "Priyanshu Pandey",
    designation: "Technical Head",
    class: "CSE-B",
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/priyanshu-pandey-0882a21b2/",
    email: "pandeypriyanshu53@gmail.com",
    bio: "A tech enthusiast focused on software development and research. Priyanshu leads the technical team in building innovative projects and conducting hands-on coding sessions."
  },
  {
    name: "Aashi Sharma",
    designation: "Technical Head",
    class: "CSE-B",
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/aashi-sharma-075a8033b/",
    email: "saashi2006@gmail.com",
    bio: "Passionate about emerging technologies, Aashi drives the technical curriculum of the branch, ensuring members stay updated with the latest industry trends and tools."
  },
  {
    name: "Manasvi Malhotra",
    designation: "Management Head",
    class: "CSE-B",
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/manasvi-malhotra-9b03ab36b/",
    email: "manasvimalhotra14@gmail.com",
    bio: "Expert in event coordination and team management, Manasvi ensures that every IEEE VIPS event is planned to perfection and executed seamlessly."
  },
  {
    name: "Palak Gupta",
    designation: "Management Head",
    class: "VLSI-A",
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/palak-gupta-557504384/",
    email: "03417716024_vlsi@vipstc.edu.in",
    bio: "Focusing on logistics and volunteer management, Palak plays a crucial role in creating an engaging and well-structured environment for all branch members."
  },
  {
    name: "Dhruv Gupta",
    designation: "Management Head",
    class: "CSE-B",
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/dhruvg308/",
    email: "dhruvg308@gmail.com",
    bio: "The creative force behind our event concepts, Dhruv works tirelessly to organize hackathons, ideathons, and seminars that inspire and challenge students."
  },
  {
    name: "Aayushi Gupta",
    designation: "Social Media Head",
    class: "IIOT",
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/aayushi-gupta-991720325/",
    email: "aayushigupta181@gmail.com",
    bio: "Managing the digital presence of IEEE VIPS, Aayushi ensures our mission and activities reach a wider audience through creative storytelling and engagement."
  },
  {
    name: "Gautam Chahar",
    designation: "Creative Head",
    class: "CSAM-B",
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/chahargautam1/",
    email: "chahargautam1@gmail.com",
    bio: "Leading the design and visual identity of the branch, Gautam brings technical concepts to life through compelling graphics and creative media."
  },
  {
    name: "Aanya Kathuria",
    designation: "Joint Secretary",
    class: "CSAM B",
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/aanya-kathuria-6071a8326/",
    email: "aanyakathuria@gmail.com",
    bio: "Supporting the administrative core, Aanya assists in coordinating between various departments and maintaining the branch's operational standards."
  },
  {
    name: "Pawni",
    designation: "Core Member",
    class: "CSAM-B",
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/pawni-nassa-b7459734b/",
    email: "pawninassa14@gmail.com",
    bio: "A dedicated contributor to the branch's initiatives, Pawni actively participates in project development and community outreach programs."
  }
];

const TeamMemberCard = ({ member, index }: { member: TeamMember; index: number; key?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.05 }}
    whileHover={{ 
      y: -8,
      borderColor: 'rgba(0, 98, 155, 0.3)',
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
    }}
    className="card group border-transparent transition-all duration-500 flex flex-col items-center text-center p-10"
  >
    <div className="flex flex-col items-center h-full w-full">
      <div className="mb-8 relative">
        <div className="w-28 h-28 rounded-full bg-gradient-to-br from-ieee-blue/10 to-ieee-blue-light/5 flex items-center justify-center text-ieee-blue text-3xl font-display font-bold mb-4 group-hover:from-ieee-blue group-hover:to-ieee-blue-light group-hover:text-white transition-all duration-700 shadow-inner overflow-hidden border-4 border-white dark:border-white/5 group-hover:border-white/20">
          {member.name.split(' ').map(n => n[0]).join('')}
        </div>
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-2 right-2 w-5 h-5 bg-ieee-accent rounded-full border-2 border-white dark:border-bg-dark shadow-sm"
        />
      </div>
      
      <div className="mb-6">
        <h3 className="text-2xl font-display font-bold mb-2 group-hover:text-ieee-blue transition-colors duration-300">{member.name}</h3>
        <div className="inline-flex items-center px-4 py-1 bg-ieee-blue/5 dark:bg-white/5 rounded-full mb-3 border border-ieee-blue/10">
          <p className="text-ieee-blue dark:text-ieee-blue-light font-bold text-[10px] tracking-[0.15em] uppercase">{member.designation}</p>
        </div>
        <p className="text-foreground/40 text-[10px] uppercase tracking-[0.25em] font-bold block">
          {member.class} <span className="mx-2 opacity-30">|</span> {member.year} Year
        </p>
      </div>
      
      <p className="text-foreground/60 text-sm mb-10 flex-grow leading-relaxed font-sans font-medium italic opacity-80 group-hover:opacity-100 transition-opacity">
        "{member.bio}"
      </p>
      
      <div className="flex items-center gap-8 pt-8 border-t border-black/5 dark:border-white/10 w-full justify-center">
        <a 
          href={member.linkedin} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-foreground/30 hover:text-ieee-blue transition-all transform hover:scale-125 hover:-translate-y-1"
          title="LinkedIn"
        >
          <Linkedin size={22} />
        </a>
        <a 
          href={`mailto:${member.email}`}
          className="text-foreground/30 hover:text-ieee-blue transition-all transform hover:scale-125 hover:-translate-y-1"
          title="Email"
        >
          <Mail size={22} />
        </a>
      </div>
    </div>
  </motion.div>
);

export default function Team() {
  return (
    <div className="min-h-screen selection:bg-ieee-blue/30">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative bg-black/5 dark:bg-white/5 pt-32 pb-24 overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
          </div>
          <div className="section-container text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1 bg-ieee-blue/10 text-ieee-blue rounded-full text-[10px] font-bold tracking-[0.2em] uppercase mb-6">
                Our Leadership
              </span>
              <h1 className="text-5xl md:text-7xl font-display font-bold mb-8 tracking-tight">
                Meet the <span className="text-ieee-blue">Team</span>
              </h1>
              <p className="text-xl text-foreground/60 max-w-2xl mx-auto font-medium leading-relaxed">
                A diverse group of innovators and researchers dedicated to advancing technology for humanity at IEEE VIPS.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Branch Counselor Section */}
        <section className="section-container py-24">
          <div className="flex flex-col items-center mb-16">
            <h2 className="text-3xl font-display font-bold mb-4">Branch Counselors</h2>
            <div className="w-12 h-1 bg-ieee-blue rounded-full"></div>
          </div>
          <div className="max-w-5xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="card flex flex-col md:flex-row gap-16 items-center p-12 md:p-16 border-ieee-blue/10 bg-gradient-to-br from-white to-ieee-blue/[0.02] dark:from-bg-dark dark:to-ieee-blue/[0.05]"
            >
              <div className="relative flex-shrink-0">
                <div className="w-56 h-56 rounded-3xl bg-ieee-blue/10 flex items-center justify-center text-ieee-blue text-5xl font-display font-bold border-2 border-ieee-blue/20 shadow-xl transform -rotate-3 group-hover:rotate-0 transition-transform duration-500">
                  BC
                </div>
                <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-ieee-blue rounded-2xl flex items-center justify-center text-white shadow-lg">
                  <Mail size={20} />
                </div>
              </div>
              <div className="flex-grow">
                <div className="inline-block px-3 py-1 bg-ieee-blue/10 rounded-lg mb-4">
                  <p className="text-ieee-blue font-bold text-xs tracking-widest uppercase">Faculty Mentor</p>
                </div>
                <h3 className="text-3xl font-display font-bold mb-3">Branch Counselor</h3>
                <p className="text-ieee-blue font-semibold mb-6">IEEE VIPS Student Branch</p>
                <p className="text-foreground/70 leading-relaxed mb-8 text-lg font-medium italic border-l-4 border-ieee-blue/30 pl-6">
                  "Our mission is to empower students with the tools and mentorship they need to become global leaders in technology. IEEE VIPS is a testament to the hard work and innovation of our student community."
                </p>
                <div className="flex gap-6">
                   <div className="w-10 h-10 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-ieee-blue/10 transition-colors cursor-pointer flex items-center justify-center text-foreground/40 hover:text-ieee-blue">
                     <Linkedin size={20} />
                   </div>
                   <div className="w-10 h-10 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-ieee-blue/10 transition-colors cursor-pointer flex items-center justify-center text-foreground/40 hover:text-ieee-blue">
                     <Mail size={20} />
                   </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Core Committee Section */}
        <section className="bg-black/[0.02] dark:bg-white/[0.02] py-24">
          <div className="section-container">
            <div className="flex flex-col items-center mb-20">
              <h2 className="text-3xl font-display font-bold mb-4">Core Committee</h2>
              <div className="w-12 h-1 bg-ieee-blue rounded-full"></div>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {teamData.map((member, idx) => (
                <TeamMemberCard key={member.name} member={member} index={idx} />
              ))}
            </div>
          </div>
        </section>

        {/* Volunteers Section */}
        <section className="section-container py-32 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl font-display font-bold mb-6">Our Volunteers</h2>
            <p className="text-foreground/60 text-lg mb-10 leading-relaxed">
              Our branch is powered by the dedication of our student volunteers. We are currently updating our volunteer directory for the current session.
            </p>
            <div className="inline-block p-8 bg-ieee-blue/5 dark:bg-white/5 rounded-[2rem] border border-ieee-blue/10">
              <p className="text-ieee-blue font-bold mb-4 tracking-widest uppercase text-sm">Want to contribute?</p>
              <h3 className="text-2xl font-bold mb-6">Join the IEEE VIPS Volunteer Force</h3>
              <Link to="/membership" className="btn-primary">
                Get Involved
              </Link>
            </div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
