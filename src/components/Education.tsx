import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Calendar, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Education() {
  const { education, certifications } = portfolioData;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="education" className="py-20 lg:py-32 relative">
      {/* Background decoration */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Education & <span className="text-gradient">Certifications</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            My academic journey and professional certifications
          </p>
        </motion.div>

        <div ref={ref} className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Education Timeline */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="p-2 bg-indigo-500/10 rounded-lg">
                <GraduationCap className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-2xl font-semibold text-white">Education</h3>
            </motion.div>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-[15px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500" />

              <div className="space-y-8">
                {education.map((edu, index) => (
                  <motion.div
                    key={edu.degree}
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
                    className="relative pl-12"
                  >
                    {/* Timeline dot */}
                    <div
                      className={`absolute left-0 top-1 w-8 h-8 rounded-full flex items-center justify-center ${
                        edu.current
                          ? 'bg-indigo-500 animate-pulse-glow'
                          : 'bg-gray-800 border-2 border-gray-700'
                      }`}
                    >
                      <div
                        className={`w-3 h-3 rounded-full ${
                          edu.current ? 'bg-white' : 'bg-gray-600'
                        }`}
                      />
                    </div>

                    <div className="glass rounded-xl p-5 card-hover">
                      {edu.current && (
                        <span className="inline-block px-3 py-1 text-xs font-medium bg-indigo-500/20 text-indigo-400 rounded-full mb-3">
                          Currently Pursuing
                        </span>
                      )}

                      <h4 className="text-lg font-semibold text-white mb-2">{edu.degree}</h4>
                      <p className="text-gray-400 text-sm mb-3">{edu.institution}</p>

                      <div className="flex flex-wrap items-center gap-4 text-sm">
                        <div className="flex items-center gap-2 text-gray-500">
                          <Calendar size={14} />
                          <span>{edu.period}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Award size={14} className="text-indigo-400" />
                          <span className="text-indigo-400 font-medium">{edu.grade}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="p-2 bg-purple-500/10 rounded-lg">
                <Award className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-2xl font-semibold text-white">Certifications</h3>
            </motion.div>

            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, x: 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
                  className="glass rounded-xl p-5 card-hover group"
                >
                  <div className="flex items-start gap-4">
                    {/* Certificate Icon */}
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center group-hover:from-indigo-500/30 group-hover:to-purple-500/30 transition-colors">
                      <Award className="w-6 h-6 text-indigo-400" />
                    </div>

                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-white mb-1 group-hover:text-gradient transition-all">
                        {cert.title}
                      </h4>
                      <p className="text-gray-400 text-sm mb-2">{cert.issuer}</p>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Calendar size={14} />
                        <span>{cert.year}</span>
                      </div>
                    </div>

                    {/* Verified badge */}
                    <div className="flex-shrink-0 px-3 py-1 bg-emerald-500/10 rounded-full">
                      <span className="text-xs font-medium text-emerald-400">Verified</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-8 p-6 glass rounded-xl border border-indigo-500/20"
            >
              <h4 className="text-lg font-semibold text-white mb-3">Continuous Learning</h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                I believe in continuous improvement and regularly update my skills through
                online courses, technical blogs, and hands-on projects. Currently exploring
                advanced topics in system design and cloud technologies.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
