import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { User, MapPin, Briefcase, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { personal } = portfolioData;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const stats = [
    { label: 'Projects Completed', value: '10+' },
    { label: 'Problems Solved', value: '1850+' },
    { label: 'CGPA', value: '8.61' },
    { label: 'Hackathons', value: '5+' },
  ];

  const highlights = [
    { icon: Briefcase, text: 'Backend Development Expertise' },
    { icon: GraduationCap, text: 'CSE Student @ RIT Chennai' },
    { icon: MapPin, text: 'Based in Chennai, India' },
  ];

  return (
    <section id="about" className="py-20 lg:py-32 relative">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl" />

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
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Get to know more about my background, experience, and what drives me
          </p>
        </motion.div>

        <div ref={ref} className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Image & Stats */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              {/* About Image */}
              <div className="relative glass rounded-2xl p-6 mb-8">
                <div className="relative aspect-square rounded-xl overflow-hidden bg-black flex items-center justify-center p-2 sm:p-4">
                  <img
                    src={personal.profileImage}
                    alt={personal.name}
                    className="w-full h-full object-contain rounded-xl shadow-2xl border-2 border-indigo-400 bg-black"
                    style={{ objectPosition: 'top center' }}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        parent.innerHTML = `
                          <div class='w-full h-full bg-gradient-to-br from-indigo-600/50 to-purple-600/50 flex items-center justify-center'>
                            <span class='text-8xl font-bold text-white/20'>MK</span>
                          </div>
                        `;
                      }
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Decorative corner */}
                <div className="absolute -top-2 -right-2 w-20 h-20 border-t-2 border-r-2 border-indigo-500 rounded-tr-xl" />
                <div className="absolute -bottom-2 -left-2 w-20 h-20 border-b-2 border-l-2 border-purple-500 rounded-bl-xl" />
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                    className="glass rounded-xl p-4 text-center card-hover"
                  >
                    <div className="text-2xl sm:text-3xl font-bold text-gradient mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-indigo-500/10 rounded-lg">
                <User className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-2xl font-semibold text-white">Who I Am</h3>
            </div>

            <p className="text-gray-300 leading-relaxed mb-6 text-lg">
              {personal.summary}
            </p>

            <p className="text-gray-400 leading-relaxed mb-8">
              Currently pursuing B.E. in Computer Science and Engineering at Rajalakshmi
              Institute of Technology, Chennai. I am passionate about solving complex
              problems and building applications that make a difference. With a strong
              foundation in data structures and algorithms, I consistently challenge
              myself to grow as a developer.
            </p>

            {/* Highlights */}
            <div className="space-y-4 mb-8">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-4 p-4 glass rounded-xl hover:bg-white/5 transition-colors"
                >
                  <div className="p-2 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-lg">
                    <item.icon className="w-5 h-5 text-indigo-400" />
                  </div>
                  <span className="text-gray-300 font-medium">{item.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Quick Facts */}
            <div className="glass rounded-xl p-6">
              <h4 className="text-lg font-semibold text-white mb-4">Quick Facts</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Name:</span>
                  <p className="text-gray-300">{personal.name}</p>
                </div>
                <div>
                  <span className="text-gray-500">Email:</span>
                  <p className="text-gray-300 break-all">{personal.email}</p>
                </div>
                <div>
                  <span className="text-gray-500">Location:</span>
                  <p className="text-gray-300">{personal.location}</p>
                </div>
                <div>
                  <span className="text-gray-500">Availability:</span>
                  <p className="text-green-400">Open to Opportunities</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
