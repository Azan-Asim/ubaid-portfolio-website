'use client'

import { motion } from 'framer-motion'
import { PortfolioData } from '@/lib/portfolio-data'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const aiSkills = [
  { name: 'AI/ML', icon: '🤖', color: '#3b82f6' },
  { name: 'LLMs', icon: '🧠', color: '#8b5cf6' },
  { name: 'Neural Networks', icon: '⚡', color: '#ec4899' },
  { name: 'NLP', icon: '📝', color: '#f59e0b' },
  { name: 'Agent Systems', icon: '🎯', color: '#10b981' },
  { name: 'Data Engineering', icon: '📊', color: '#06b6d4' },
  { name: 'API Development', icon: '🔌', color: '#6366f1' },
  { name: 'Cloud Architecture', icon: '☁️', color: '#14b8a6' },
]

const expertiseItems = [
  {
    icon: '🤖',
    title: 'AI & Agentic Systems',
    description: 'Building intelligent agents and AI-powered applications with advanced LLM integration.',
    color: 'from-blue-500',
  },
  {
    icon: '🚀',
    title: 'Full Stack Development',
    description: 'Modern web applications with cutting-edge tech stacks and scalable architecture.',
    color: 'from-purple-500',
  },
  {
    icon: '🧠',
    title: 'Machine Learning',
    description: 'Data-driven solutions leveraging ML models and neural network architectures.',
    color: 'from-pink-500',
  },
  {
    icon: '⚙️',
    title: 'Cloud & DevOps',
    description: 'Robust cloud infrastructure, deployment pipelines, and system optimization.',
    color: 'from-cyan-500',
  },
]

export function ExpertiseSection({ data }: { data: PortfolioData }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section
      id="expertise"
      className="py-20 px-4 relative"
      ref={ref}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Core Expertise
          </h2>
          <p className="text-base text-foreground/60 max-w-2xl mx-auto">
            Specialized in AI systems, full-stack development, and building intelligent solutions
          </p>
        </motion.div>

        {/* Expertise Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {expertiseItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className={`h-full p-8 rounded-2xl border-l-4 border-b-4 border-transparent bg-card hover:shadow-lg transition-all duration-300 group-hover:scale-105`}
                style={{
                  borderLeftColor: 
                    index === 0 ? '#3b82f6' :
                    index === 1 ? '#8b5cf6' :
                    index === 2 ? '#ec4899' :
                    '#06b6d4',
                  borderBottomColor:
                    index === 0 ? '#3b82f6' :
                    index === 1 ? '#8b5cf6' :
                    index === 2 ? '#ec4899' :
                    '#06b6d4',
                }}
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-foreground/70 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Horizontal Scroll Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h3 className="text-2xl font-semibold text-foreground mb-8">Technical Skills</h3>
          
          <div className="relative">
            {/* Scroll Container */}
            <div
              ref={scrollContainerRef}
              className="overflow-x-auto pb-4 scroll-smooth"
              style={{ scrollBehavior: 'smooth' }}
            >
              <div className="flex gap-4 min-w-min px-2">
                {aiSkills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: index * 0.05 }}
                    whileHover={{ y: -8, scale: 1.05 }}
                    className="flex-shrink-0"
                  >
                    <div
                      className="w-32 h-32 rounded-2xl bg-card border border-border/50 flex flex-col items-center justify-center gap-3 hover:shadow-lg hover:border-primary/50 transition-all duration-300 cursor-pointer"
                      style={{
                        borderColor: `${skill.color}20`,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = `${skill.color}80`;
                        e.currentTarget.style.boxShadow = `0 20px 40px ${skill.color}30`;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = `${skill.color}20`;
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <div className="text-3xl">{skill.icon}</div>
                      <span className="text-sm font-semibold text-foreground text-center px-2">
                        {skill.name}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Scroll Indicator */}
            <div className="flex justify-center mt-4 gap-1">
              {Array(Math.ceil(aiSkills.length / 3))
                .fill(0)
                .map((_, i) => (
                  <div
                    key={i}
                    className="h-1 w-2 rounded-full bg-foreground/20"
                  />
                ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
