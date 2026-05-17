'use client'

import { motion } from 'framer-motion'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border/50 py-12 px-4 bg-card">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center justify-center gap-6"
        >
          <p className="text-foreground/40 text-sm">
            © {currentYear} Ubaid Ullah Asim. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
