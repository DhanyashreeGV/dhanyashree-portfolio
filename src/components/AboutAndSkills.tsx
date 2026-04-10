import { motion } from 'motion/react';
import { SKILLS } from '../constants';
import { Cpu, Code, Database, Globe, Cloud } from 'lucide-react';

export default function AboutAndSkills() {
  return (
    <section id="about" className="py-24 bg-bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6">About Me</h2>
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                I am a B.E. student in Computer Science (Artificial Intelligence & Machine Learning) at AMC Engineering College, 
                dedicated to mastering AI/ML and building real-world intelligent systems.
              </p>
              <p>
                With a strong focus on Deep Learning, Computer Vision and NLP. I am passionate about 
                transforming complex data into actionable insights and scalable solutions.
              </p>
              <p>
                I actively contribute to the technical community as the Treasurer-ExCom Member of the 
                AMCEC IEEE Student Branch, where I manage finances and coordinate technical events.
              </p>
              <p>
                Currently seeking an AI/Software internship to apply my technical expertise and drive innovation.
              </p>
            </div>
            
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="glass p-4 rounded-xl">
                <div className="text-brand font-bold text-2xl">8.34</div>
                <div className="text-gray-500 text-sm">Current CGPA</div>
              </div>
              <div className="glass p-4 rounded-xl">
                <div className="text-brand font-bold text-2xl">2027</div>
                <div className="text-gray-500 text-sm">Graduation Year</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            id="skills"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-8">Technical Skills</h2>
            <div className="space-y-6">
              {[
                { name: 'Machine Learning & AI', icon: <Cpu className="text-brand" /> },
                { name: 'Programming', icon: <Code className="text-purple-400" /> },
                { name: 'Cloud & Tools', icon: <Cloud className="text-orange-400" /> },
                { name: 'Databases', icon: <Database className="text-green-400" /> },
                { name: 'Core CS', icon: <Globe className="text-blue-400" /> },
              ].map((cat) => (
                <div key={cat.name}>
                  <div className="flex items-center gap-2 mb-3">
                    {cat.icon}
                    <span className="font-semibold text-sm uppercase tracking-wider">{cat.name}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {SKILLS.filter(s => {
                      if (cat.name === 'Machine Learning & AI') return s.category === 'AI & ML';
                      if (cat.name === 'Programming') return s.category === 'Languages';
                      if (cat.name === 'Cloud & Tools') return ['Cloud', 'Tools'].includes(s.category) && !['MongoDB', 'MySQL', 'DBMS', 'OOP', 'DSA', 'OS', 'CN'].includes(s.name);
                      if (cat.name === 'Databases') return ['MongoDB', 'MySQL', 'DBMS'].includes(s.name);
                      if (cat.name === 'Core CS') return ['OOP', 'DSA', 'OS', 'CN'].includes(s.name);
                      return false;
                    }).map(skill => (
                      <span 
                        key={skill.name}
                        className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300 hover:border-brand/50 transition-colors"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
