'use client'

import { motion } from 'framer-motion'
import { PortfolioData } from '@/lib/portfolio-data'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Mail, Phone, MapPin, Github, Linkedin, Twitter } from 'lucide-react'

export function ContactSection({ data }: { data: PortfolioData }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Create mailto link
    const mailtoLink = `mailto:${data.personal.email}?subject=From ${formData.name}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`
    window.location.href = mailtoLink
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' })
      setSubmitted(false)
    }, 2000)
  }

  const socialLinks = [
    data.personal.github && { icon: Github, href: data.personal.github, label: 'GitHub' },
    data.personal.linkedin && { icon: Linkedin, href: data.personal.linkedin, label: 'LinkedIn' },
    data.personal.twitter && { icon: Twitter, href: data.personal.twitter, label: 'Twitter' },
  ].filter(Boolean)

  return (
    <section
      id="contact"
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
            Let&apos;s <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Connect</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {/* Email */}
          <motion.a
            href={`mailto:${data.personal.email}`}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="group p-6 rounded-lg bg-card border border-border/50 hover:border-primary/50 transition-all hover:shadow-xl hover:shadow-primary/20 flex flex-col sm:flex-row lg:flex-col items-start gap-4"
            whileHover={{ y: -4 }}
          >
            <div className="p-3 rounded-lg bg-primary/20 group-hover:bg-primary/30 transition-colors flex-shrink-0">
              <Mail className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground/60">Email</p>
              <p className="font-semibold text-foreground group-hover:text-primary transition-colors break-all text-sm sm:text-base">
                {data.personal.email}
              </p>
            </div>
          </motion.a>

          {/* Phone */}
          {data.personal.phone && (
            <motion.a
              href={`tel:${data.personal.phone}`}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="group p-6 rounded-lg bg-card border border-border/50 hover:border-primary/50 transition-all hover:shadow-xl hover:shadow-primary/20 flex flex-col sm:flex-row lg:flex-col items-start gap-4"
              whileHover={{ y: -4 }}
            >
              <div className="p-3 rounded-lg bg-primary/20 group-hover:bg-primary/30 transition-colors flex-shrink-0">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground/60">Phone</p>
                <p className="font-semibold text-foreground group-hover:text-primary transition-colors text-sm sm:text-base">
                  {data.personal.phone}
                </p>
              </div>
            </motion.a>
          )}

          {/* Location */}
          {data.personal.location && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="p-6 rounded-lg bg-card border border-border/50 flex flex-col sm:flex-row lg:flex-col items-start gap-4"
            >
              <div className="p-3 rounded-lg bg-primary/20 flex-shrink-0">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground/60">Location</p>
                <p className="font-semibold text-foreground text-sm sm:text-base">{data.personal.location}</p>
              </div>
            </motion.div>
          )}
        </div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="p-8 rounded-lg bg-card border border-border/50"
        >
          <h3 className="text-2xl font-semibold mb-6">Send me a message</h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="px-4 py-3 rounded-lg bg-background border border-border/50 text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary/50 transition-colors"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="px-4 py-3 rounded-lg bg-background border border-border/50 text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary/50 transition-colors"
              />
            </div>

            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              className="w-full px-4 py-3 rounded-lg bg-background border border-border/50 text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary/50 transition-colors resize-none"
            />

            <motion.button
              type="submit"
              className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-accent-foreground font-semibold hover:shadow-lg hover:shadow-primary/50 transition-shadow"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {submitted ? 'Opening email client...' : 'Send Message'}
            </motion.button>
          </form>
        </motion.div>

        {/* Social Links */}
        {socialLinks.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-12 flex justify-center gap-6"
          >
            {socialLinks.map((link, index) => {
              const Icon = link.icon
              return (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-card border border-border/50 text-foreground hover:text-primary hover:border-primary/50 transition-all"
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  title={link.label}
                >
                  <Icon size={24} />
                </motion.a>
              )
            })}
          </motion.div>
        )}
      </div>
    </section>
  )
}
