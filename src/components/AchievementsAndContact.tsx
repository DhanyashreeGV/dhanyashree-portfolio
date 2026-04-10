import { motion } from 'motion/react';
import { ACHIEVEMENTS } from '../constants';
import { Award, Mail, Github, Linkedin, Download } from 'lucide-react';

export default function AchievementsAndContact() {
  return (
    <div className="bg-bg-dark">
      <section id="achievements" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold mb-12 text-center">Certifications & Leadership</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-6 rounded-2xl flex flex-col gap-4 hover:border-brand/50 transition-all group"
            >
              <div className="flex items-start justify-between">
                <div className="p-3 bg-brand/10 rounded-xl text-brand group-hover:bg-brand group-hover:text-bg-dark transition-colors">
                  <Award size={24} />
                </div>
                <div className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">
                  Achievement
                </div>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1 leading-tight">{achievement.title}</h3>
                <p className="text-brand text-xs font-medium mb-3">{achievement.organization}</p>
                <p className="text-gray-500 text-xs leading-relaxed">{achievement.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="contact" className="py-24 border-t border-white/5 relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 text-green-400 rounded-full text-xs font-bold mb-8 border border-green-500/20"
          >
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            OPEN TO INTERNSHIP OPPORTUNITIES
          </motion.div>

          <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's Connect</h2>
          <p className="text-gray-400 mb-4">
            Based in <span className="text-white font-medium">Bengaluru, Karnataka</span> • <span className="text-white font-medium">dhanyashreegv206@gmail.com</span>
          </p>
          <p className="text-gray-500 mb-10 max-w-xl mx-auto text-sm">
            I'm currently looking for internship opportunities in AI/ML and Software Development. 
            Feel free to reach out for collaborations or just a friendly tech chat!
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-12">
            <a 
              href="https://mail.google.com/mail/?view=cm&fs=1&to=dhanyashreegv206@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="glass p-6 rounded-2xl hover:border-brand/50 transition-colors group"
            >
              <Mail className="mx-auto mb-3 text-gray-400 group-hover:text-brand transition-colors" size={24} />
              <div className="text-xs font-bold uppercase tracking-wider">Email</div>
            </a>
            <a 
              href="https://www.linkedin.com/in/dhanyashree-g-v-02618a291"
              target="_blank"
              className="glass p-6 rounded-2xl hover:border-brand/50 transition-colors group"
            >
              <Linkedin className="mx-auto mb-3 text-gray-400 group-hover:text-brand transition-colors" size={24} />
              <div className="text-xs font-bold uppercase tracking-wider">LinkedIn</div>
            </a>
            <a 
              href="https://github.com/DhanyashreeGV"
              target="_blank"
              className="glass p-6 rounded-2xl hover:border-brand/50 transition-colors group"
            >
              <Github className="mx-auto mb-3 text-gray-400 group-hover:text-brand transition-colors" size={24} />
              <div className="text-xs font-bold uppercase tracking-wider">GitHub</div>
            </a>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-brand text-bg-dark font-bold rounded-full hover:bg-brand-dark transition-colors flex items-center gap-2 mx-auto"
          >
            <Download size={20} />
            Download Resume
          </motion.button>
        </div>
      </section>

      <footer className="py-10 text-center text-gray-600 text-sm border-t border-white/5">
        <p>Dhanyashree G V</p>
      </footer>
    </div>
  );
}
