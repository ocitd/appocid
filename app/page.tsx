import CallToAction from '@/components/call-to-action'
import ContentSection from '@/components/content-7'
import FeaturesSection from '@/components/features-6'
import FooterSection from '@/components/footer'
import HeroSection from '@/components/hero-section'
import IntegrationsSection from '@/components/integrations-7'
import LogoCloud from '@/components/logo-cloud'
import Pricing from '@/components/pricing'
import TeamSection from '@/components/team'
import WallOfLoveSection from '@/components/testimonials'
import React from 'react'

export default function page() {
  return (
    <div>
      <HeroSection />
      <LogoCloud />
      <FeaturesSection />
      <IntegrationsSection />
      <ContentSection />
      <TeamSection />
      <WallOfLoveSection />
      <CallToAction />
      <FooterSection />
      <Pricing />
    </div>
  )
}
