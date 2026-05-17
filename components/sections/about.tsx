'use client'

import { motion } from 'framer-motion'
import { PortfolioData } from '@/lib/portfolio-data'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { InteractiveCard } from '@/components/interactive-card'

export function AboutSection({ data }: { data: PortfolioData }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="about"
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
            About <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="prose prose-invert max-w-none">
              {data.about?.description && (
                <p className="text-lg text-foreground/70 leading-relaxed mb-6">
                  {data.about.description}
                </p>
              )}

              {data.education && data.education.length > 0 && (
                <div className="mt-8">
                  <h3 className="text-xl font-semibold mb-4">Education</h3>
                  {data.education.map((edu, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="mb-4 pb-4 border-b border-border/50 last:border-b-0"
                    >
                      <p className="font-semibold text-foreground">{edu.degree}</p>
                      <p className="text-foreground/60">{edu.school} • {edu.period}</p>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Projects', value: '50+' },
                { label: 'Years Experience', value: '5+' },
                { label: 'Tech Stack', value: '20+' },
                { label: 'Clients', value: '30+' },
              ].map((stat, index) => (
                <InteractiveCard
                  key={index}
                  className="p-6 rounded-xl bg-card border border-border/50 text-center cursor-pointer"
                  glowColor="rgba(88, 166, 255, 0.2)"
                  enableTilt={true}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    <p className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      {stat.value}
                    </p>
                    <p className="text-foreground/60 text-sm mt-2">{stat.label}</p>
                  </motion.div>
                </InteractiveCard>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
