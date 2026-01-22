import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Server, Layout, Code2, Wrench } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const categoryConfig = {
  backend: {
    title: 'Backend',
    icon: Server,
    gradient: 'from-indigo-500 to-blue-500',
    bgGradient: 'from-indigo-500/10 to-blue-500/10',
  },
  frontend: {
    title: 'Frontend',
    icon: Layout,
    gradient: 'from-purple-500 to-pink-500',
    bgGradient: 'from-purple-500/10 to-pink-500/10',
  },
  programming: {
    title: 'Programming',
    icon: Code2,
    gradient: 'from-emerald-500 to-teal-500',
    bgGradient: 'from-emerald-500/10 to-teal-500/10',
  },
  tools: {
    title: 'Tools & Others',
    icon: Wrench,
    gradient: 'from-orange-500 to-amber-500',
    bgGradient: 'from-orange-500/10 to-amber-500/10',
  },
};

interface SkillBarProps {
  name: string;
  level: number;
  gradient: string;
  delay: number;
  isInView: boolean;
}

function SkillBar({ name, level, gradient, delay, isInView }: SkillBarProps) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-gray-300 font-medium">{name}</span>
        <span className="text-gray-500 text-sm">{level}%</span>
      </div>
      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: 'easeOut' }}
          className={`h-full rounded-full bg-gradient-to-r ${gradient}`}
        />
      </div>
    </div>
  );
}

interface SkillCategoryProps {
  category: keyof typeof categoryConfig;
  skills: { name: string; level: number }[];
  index: number;
  isInView: boolean;
}

function SkillCategory({ category, skills, index, isInView }: SkillCategoryProps) {
  const config = categoryConfig[category];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="glass rounded-2xl p-6 card-hover"
    >
      {/* Category Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className={`p-3 rounded-xl bg-gradient-to-br ${config.bgGradient}`}>
          <Icon className={`w-6 h-6 text-gradient bg-gradient-to-r ${config.gradient}`} style={{ WebkitBackgroundClip: 'text', backgroundClip: 'text' }} />
        </div>
        <h3 className="text-xl font-semibold text-white">{config.title}</h3>
      </div>

      {/* Skills List */}
      <div className="space-y-4">
        {skills.map((skill, skillIndex) => (
          <SkillBar
            key={skill.name}
            name={skill.name}
            level={skill.level}
            gradient={config.gradient}
            delay={0.3 + index * 0.1 + skillIndex * 0.1}
            isInView={isInView}
          />
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const { skills } = portfolioData;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const categories = Object.keys(skills) as (keyof typeof skills)[];

  return (
    <section id="skills" className="py-20 lg:py-32 relative">
      {/* Background decoration */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl" />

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
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise and proficiency levels
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div ref={ref} className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {categories.map((category, index) => (
            <SkillCategory
              key={category}
              category={category}
              skills={skills[category]}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>

        {/* Additional Skills Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12"
        >
          <h4 className="text-center text-lg font-semibold text-gray-400 mb-6">
            Also Familiar With
          </h4>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'REST APIs',
              'MongoDB',
              'PostgreSQL',
              'Docker',
              'Linux',
              'Agile',
              'Problem Solving',
              'DSA',
              'OOP',
              'System Design',
            ].map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.6 + index * 0.05 }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="px-4 py-2 glass rounded-full text-sm text-gray-300 hover:text-white hover:border-indigo-500/50 transition-colors cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
