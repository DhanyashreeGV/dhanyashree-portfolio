import { motion } from 'motion/react';
import { PROJECTS } from '../constants';
import { Github, Code2 } from 'lucide-react';

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-black/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured Projects
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A collection of my work in AI, Machine Learning, and Software
            Development.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group glass rounded-2xl overflow-hidden hover:border-brand/50 transition-all duration-300 flex flex-col"
            >
              <div className="p-6 flex-1">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-brand/10 rounded-lg text-brand">
                    <Code2 size={24} />
                  </div>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      <Github size={20} />
                    </a>
                  )}
                </div>

                <h3 className="text-xl font-bold mb-2 group-hover:text-brand transition-colors">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm mb-4">
                  {project.description}
                </p>

                {project.id === 'fake-news' && (
                  <div className="flex gap-4 mb-4">
                    <div className="glass px-3 py-2 rounded-lg text-center flex-1">
                      <div className="text-brand font-bold">92%</div>
                      <div className="text-[10px] text-gray-500 uppercase">
                        True News
                      </div>
                    </div>
                    <div className="glass px-3 py-2 rounded-lg text-center flex-1">
                      <div className="text-brand font-bold">90%</div>
                      <div className="text-[10px] text-gray-500 uppercase">
                        Fake News
                      </div>
                    </div>
                  </div>
                )}

                {project.features && (
                  <ul className="space-y-1 mb-6">
                    {project.features.map((feature, i) => (
                      <li
                        key={i}
                        className="text-xs text-gray-500 flex items-center gap-2"
                      >
                        <div className="w-1 h-1 bg-brand rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-auto pt-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 glass rounded-lg text-xs font-bold hover:bg-white/10 hover:border-brand/50 transition-colors"
                    >
                      <Github size={14} />
                      GitHub
                    </a>
                  )}
                </div>
              </div>

              <div className="px-6 py-4 border-t border-white/5 bg-white/5">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-1 bg-brand/10 text-brand text-[10px] font-bold uppercase tracking-wider rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}