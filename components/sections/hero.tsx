'use client'

import { motion } from 'framer-motion'
import { PortfolioData } from '@/lib/portfolio-data'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'

export function HeroSection({ data }: { data: PortfolioData }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center pt-20 pb-20 px-4 relative overflow-hidden"
    >
      {/* Decorative background elements - subtle */}
      <div className="absolute top-32 left-20 w-64 h-64 bg-accent/8 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-20 w-72 h-72 bg-secondary/6 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto w-full z-10 relative">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left: Text Content */}
          <motion.div className="space-y-5">
            <motion.div variants={itemVariants}>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-snug">
                <span className="block text-foreground">Hey, I&apos;m a</span>
                <span className="block text-primary font-bold">{data.personal.title}</span>
              </h1>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base text-foreground/65 leading-relaxed max-w-md font-light tracking-wide"
            >
              {data.personal.bio}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-3 pt-1"
            >
              <motion.a
                href="#projects"
                className="px-5 py-2.5 rounded-md bg-primary text-primary-foreground font-medium text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:shadow-md hover:shadow-primary/25 transition-all duration-300"
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.97 }}
              >
                Subscribe <ArrowRight size={15} />
              </motion.a>

              <motion.a
                href={`mailto:${data.personal.email}`}
                className="px-5 py-2.5 rounded-md border border-primary text-foreground font-medium text-xs uppercase tracking-wider hover:bg-primary/8 transition-all duration-300"
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.97 }}
              >
                Let&apos;s Talk
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="flex gap-5 pt-5 border-t border-border/20"
            >
              {data.personal.github && (
                <motion.a
                  href={data.personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/50 hover:text-primary transition-colors duration-300 text-xs uppercase tracking-wide"
                  whileHover={{ y: -2 }}
                >
                  GitHub
                </motion.a>
              )}
              {data.personal.linkedin && (
                <motion.a
                  href={data.personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/50 hover:text-primary transition-colors duration-300 text-xs uppercase tracking-wide"
                  whileHover={{ y: -2 }}
                >
                  LinkedIn
                </motion.a>
              )}
              {data.personal.twitter && (
                <motion.a
                  href={data.personal.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/50 hover:text-primary transition-colors duration-300 text-xs uppercase tracking-wide"
                  whileHover={{ y: -2 }}
                >
                  Twitter
                </motion.a>
              )}
            </motion.div>
          </motion.div>

          {/* Right: Professional Image */}
          <motion.div
            variants={itemVariants}
            className="relative flex justify-center"
          >
            {/* Circular light blue background */}
            <div className="relative w-full max-w-md aspect-square">
              {/* Large circular gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/40 to-accent/15 rounded-full" />
              
              {/* Decorative dot pattern */}
              <svg 
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 400 400"
                fill="none"
              >
                <circle cx="60" cy="60" r="7" fill="currentColor" className="text-accent/30" />
                <circle cx="140" cy="90" r="6" fill="currentColor" className="text-accent/25" />
                <circle cx="200" cy="70" r="5" fill="currentColor" className="text-accent/20" />
                <circle cx="100" cy="170" r="6" fill="currentColor" className="text-accent/25" />
                <circle cx="240" cy="240" r="7" fill="currentColor" className="text-accent/30" />
                <circle cx="70" cy="300" r="6" fill="currentColor" className="text-accent/25" />
                <circle cx="330" cy="120" r="5" fill="currentColor" className="text-accent/20" />
                <circle cx="360" cy="250" r="6" fill="currentColor" className="text-accent/25" />
              </svg>

              {/* Profile Image in circular frame */}
              <div className="absolute inset-12 rounded-full overflow-hidden border-4 border-white/60 shadow-2xl">
                <Image
                  src="/profile.png"
                  alt={data.personal.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Animated accent circles */}
            <motion.div
              className="absolute -top-8 -right-8 w-40 h-40 border-2 border-secondary/30 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute -bottom-12 -left-12 w-48 h-48 border-2 border-accent/20 rounded-full"
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex items-start justify-center pt-2">
          <div className="w-1 h-3 bg-foreground/60 rounded-full" />
        </div>
      </motion.div>
    </section>
  )
}
