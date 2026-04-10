import { motion } from 'motion/react';
import { INTERNSHIPS } from '../constants';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

export default function Internship() {
  return (
    <section id="experience" className="py-24 bg-black/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold mb-12 text-center">Internship Experience</h2>
        <div className="max-w-4xl mx-auto space-y-8">
          {INTERNSHIPS.map((intern, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-2xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <Briefcase size={120} />
              </div>
              
              <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-brand">{intern.company}</h3>
                  <p className="text-xl text-gray-300 font-medium">{intern.role}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                    <Calendar size={14} />
                    {intern.period}
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <MapPin size={14} />
                    {intern.location}
                  </div>
                </div>
              </div>

              <ul className="space-y-3">
                {intern.description.map((item, i) => (
                  <li key={i} className="flex gap-3 text-gray-400 leading-relaxed">
                    <div className="mt-2 w-1.5 h-1.5 bg-brand rounded-full flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
