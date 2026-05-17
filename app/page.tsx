'use client'

import { useEffect, useState } from 'react'
import { getPortfolioData, PortfolioData } from '@/lib/portfolio-data'
import { Navigation } from '@/components/navigation'
import { ParticleBackground } from '@/components/particle-background'
import { HeroSection } from '@/components/sections/hero'
import { ExpertiseSection } from '@/components/sections/expertise'
import { AboutSection } from '@/components/sections/about'
import { ExperienceSection } from '@/components/sections/experience'
import { SkillsSection } from '@/components/sections/skills'
import { ProjectsSection } from '@/components/sections/projects'
import { ContactSection } from '@/components/sections/contact'
import { Footer } from '@/components/footer'

export default function Home() {
  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await getPortfolioData()
        console.log('[v0] Portfolio data loaded successfully:', data)
        setPortfolioData(data)
      } catch (error) {
        console.error('[v0] Error loading portfolio data:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadData()
  }, [])

  if (isLoading || !portfolioData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4" />
          <p className="text-foreground/60">Loading portfolio...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="relative bg-background text-foreground overflow-hidden">
      {/* Particle Background */}
      <ParticleBackground />

      {/* Navigation */}
      <Navigation />

      {/* Content Sections */}
      <HeroSection data={portfolioData} />
      <ExpertiseSection data={portfolioData} />
      <AboutSection data={portfolioData} />
      {portfolioData.experience.length > 0 && <ExperienceSection data={portfolioData} />}
      {portfolioData.skills.length > 0 && <SkillsSection data={portfolioData} />}
      {portfolioData.projects.length > 0 && <ProjectsSection data={portfolioData} />}
      <ContactSection data={portfolioData} />

      {/* Footer */}
      <Footer />
    </main>
  )
}
