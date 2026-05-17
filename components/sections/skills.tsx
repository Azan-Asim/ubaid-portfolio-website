'use client'

import { motion } from 'framer-motion'
import { PortfolioData } from '@/lib/portfolio-data'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { InteractiveCard } from '@/components/interactive-card'

export function SkillsSection({ data }: { data: PortfolioData }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="skills"
      ref={ref}
      className="py-20 px-4 relative"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Skills &amp; <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Expertise</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.skills.map((skillGroup, groupIndex) => (
            <InteractiveCard
              key={skillGroup.category}
              className="p-6 rounded-xl bg-card border border-border/50 h-full"
              glowColor="rgba(88, 166, 255, 0.2)"
              enableTilt={true}
            >
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.8, delay: groupIndex * 0.15 }}
              >
                <h3 className="text-xl font-semibold mb-6 text-foreground group-hover:text-primary transition-colors">
                  {skillGroup.category}
                </h3>

                <div className="space-y-3">
                  {skillGroup.items.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ duration: 0.6, delay: (groupIndex * 0.15) + (skillIndex * 0.05) }}
                      className="flex items-center gap-3 group/item cursor-pointer"
                    >
                      <motion.div
                        className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-accent"
                        whileHover={{ scale: 1.8 }}
                        transition={{ duration: 0.2 }}
                      />
                      <span className="text-foreground/80 group-hover/item:text-foreground group-hover/item:translate-x-1 transition-all">
                        {skill}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </InteractiveCard>
          ))}
        </div>
      </div>
    </section>
  )
}
