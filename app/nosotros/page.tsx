import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AboutHeroSection } from "@/components/about-hero-section"
import { VisionMissionSection } from "@/components/vision-mission-section"
import { TeamSection } from "@/components/team-section"
import { ValuesSection } from "@/components/values-section"
import { ScrollReveal } from "@/components/scroll-reveal"
import { ExpoBanner } from "@/components/expo-banner"

export default function NosotrosPage() {
  return (
    <div className="min-h-screen bg-black">
      <ExpoBanner />
      <Header />
      <main className="pt-[88px]">
        <AboutHeroSection />
        <ScrollReveal animation="fade-up" delay={100}>
          <TeamSection />
        </ScrollReveal>
        <ScrollReveal animation="slide-left" delay={150}>
          <VisionMissionSection />
        </ScrollReveal>
        <ScrollReveal animation="fade-up" delay={200}>
          <ValuesSection />
        </ScrollReveal>
      </main>
      <Footer />
    </div>
  )
}
