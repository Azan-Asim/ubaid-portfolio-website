'use client'

import { motion } from 'framer-motion'
import { PortfolioData, Project } from '@/lib/portfolio-data'
import { useInView } from 'framer-motion'
import { useRef, useState, useMemo } from 'react'
import { ExternalLink, Github } from 'lucide-react'
import { InteractiveCard } from '@/components/interactive-card'

export function ProjectsSection({ data }: { data: PortfolioData }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const categories = useMemo(
    () => Array.from(new Set(data.projects.map((p) => p.category))),
    [data.projects]
  )

  const filteredProjects = useMemo(
    () =>
      selectedCategory
        ? data.projects.filter((p) => p.category === selectedCategory)
        : data.projects,
    [selectedCategory, data.projects]
  )

  return (
    <section
      id="projects"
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
            Featured <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
        </motion.div>

        {/* Category Filter */}
        {categories.length > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex flex-wrap gap-3 mb-12"
          >
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-full transition-all font-medium ${
                selectedCategory === null
                  ? 'bg-gradient-to-r from-primary to-accent text-accent-foreground'
                  : 'bg-card border border-border/50 text-foreground/70 hover:border-primary/50'
              }`}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full transition-all font-medium ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-primary to-accent text-accent-foreground'
                    : 'bg-card border border-border/50 text-foreground/70 hover:border-primary/50'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        )}

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <InteractiveCard
              key={project.id}
              className="h-full p-0 rounded-2xl bg-card border border-border/50 flex flex-col overflow-hidden hover:border-primary/50 transition-colors duration-300"
              glowColor="rgba(88, 166, 255, 0.25)"
              enableTilt={true}
            >
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="h-full flex flex-col"
              >
                {/* Project Image/Placeholder */}
                {project.image && (
                  <div className="relative h-48 overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />
                  </div>
                )}

                <div className="flex-1 p-6">
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>

                  <p className="text-foreground/70 text-sm mb-5 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <motion.span
                        key={tag}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                        className="px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-medium border border-primary/30 hover:border-primary/60 hover:bg-primary/25 transition-all"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="flex gap-3 px-6 pb-6 border-t border-border/30">
                  {project.link && (
                    <motion.a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 text-primary hover:text-accent transition-colors text-sm font-semibold flex-1 py-2 rounded-md hover:bg-primary/10"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ExternalLink size={16} />
                      Live
                    </motion.a>
                  )}
                  {project.github && (
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 text-primary hover:text-accent transition-colors text-sm font-semibold flex-1 py-2 rounded-md hover:bg-primary/10"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github size={16} />
                      Code
                    </motion.a>
                  )}
                </div>
              </motion.div>
            </InteractiveCard>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-foreground/60">No projects found in this category.</p>
          </motion.div>
        )}
      </div>
    </section>
  )
}
