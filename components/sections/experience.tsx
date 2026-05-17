'use client'

import { motion } from 'framer-motion'
import { PortfolioData } from '@/lib/portfolio-data'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { InteractiveCard } from '@/components/interactive-card'

export function ExperienceSection({ data }: { data: PortfolioData }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="experience"
      ref={ref}
      className="py-20 px-4 relative"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Professional <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
        </motion.div>

        <div className="space-y-6">
          {data.experience.map((exp, index) => (
            <InteractiveCard
              key={exp.id}
              className="p-6 rounded-xl bg-card border border-border/50 overflow-hidden relative"
              glowColor="rgba(88, 166, 255, 0.15)"
              enableTilt={true}
            >
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="relative"
              >
                <div className="absolute -left-4 top-0 w-2 h-2 bg-primary rounded-full mt-2 hidden md:block" />

                {/* Animated background on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                        {exp.position}
                      </h3>
                      <p className="text-primary/80 font-medium">{exp.company}</p>
                    </div>
                    <p className="text-foreground/60 text-sm md:text-right mt-2 md:mt-0">
                      {exp.duration}
                    </p>
                  </div>

                  <p className="text-foreground/70 mb-4 leading-relaxed">
                    {exp.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium hover:bg-primary/30 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </InteractiveCard>
          ))}
        </div>
      </div>
    </section>
  )
}
