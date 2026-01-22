import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Trophy, Medal, Code, Laptop } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const iconMap: Record<string, typeof Trophy> = {
  trophy: Trophy,
  medal: Medal,
  code: Code,
  laptop: Laptop,
};

export default function Achievements() {
  const { achievements } = portfolioData;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="achievements" className="py-20 lg:py-32 relative">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/4 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl" />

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
            Achievements & <span className="text-gradient">Highlights</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Recognition and milestones that mark my journey as a developer
          </p>
        </motion.div>

        {/* Achievements Grid */}
        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => {
            const Icon = iconMap[achievement.icon] || Trophy;

            return (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative glass rounded-2xl p-6 text-center overflow-hidden"
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-indigo-500/10 group-hover:via-purple-500/5 group-hover:to-pink-500/10 transition-all duration-500" />

                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 mb-4"
                >
                  <Icon className="w-8 h-8 text-indigo-400" />

                  {/* Decorative sparkle */}
                  <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full"
                  />
                </motion.div>

                {/* Content */}
                <h3 className="relative text-lg font-semibold text-white mb-2 group-hover:text-gradient transition-all">
                  {achievement.title}
                </h3>
                <p className="relative text-sm text-gray-400 leading-relaxed">
                  {achievement.description}
                </p>

                {/* Bottom accent line */}
                <motion.div
                  initial={{ width: 0 }}
                  animate={isInView ? { width: '50%' } : { width: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                />
              </motion.div>
            );
          })}
        </div>

        {/* Coding Profiles */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16"
        >
          <h3 className="text-center text-xl font-semibold text-white mb-8">
            Coding Profiles
          </h3>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              {
                name: 'LeetCode',
                url: portfolioData.social.leetcode,
                stat: '100+ Problems',
                color: 'from-amber-500 to-orange-500',
              },
              {
                name: 'Skillrack',
                url: portfolioData.social.skillrack,
                stat: '1750+ Problems',
                color: 'from-emerald-500 to-teal-500',
              },
              {
                name: 'GitHub',
                url: portfolioData.social.github,
                stat: 'View Projects',
                color: 'from-gray-500 to-gray-700',
              },
            ].map((profile, index) => (
              <motion.a
                key={profile.name}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="group flex items-center gap-4 glass rounded-full px-6 py-3 hover:border-indigo-500/50 transition-colors"
              >
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${profile.color} flex items-center justify-center font-bold text-white`}
                >
                  {profile.name.charAt(0)}
                </div>
                <div className="text-left">
                  <div className="text-white font-medium group-hover:text-gradient transition-all">
                    {profile.name}
                  </div>
                  <div className="text-sm text-gray-400">{profile.stat}</div>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
