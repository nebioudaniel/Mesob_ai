import { Header } from '@/app/header'
import { Footer } from '@/components/footer'
import { Hero } from '@/components/hero'
import { ProblemSection } from '@/components/problem-section'
import { StepsSection } from '@/components/steps-section'
import { CursorSpotlight } from '@/components/cursor-spotlight'
import { WorksSection } from '@/components/works-section'
import { WhoSection } from '@/components/who-section'
import { FAQ } from '@/components/faq'
import { StatusStrip } from '@/components/status-strip'
import { WaitlistForm } from '@/components/waitlist-form'
import { SideNav } from '@/components/side-nav'
import { RevealOnScroll } from '@/components/reveal-on-scroll'

export default function Home() {
  return (
    <main className="relative">
      <SideNav />
      <Header />
      <div className="md:pl-20">
        <Hero />
        <StatusStrip />
        <ProblemSection />
        <CursorSpotlight>
          <StepsSection />
        </CursorSpotlight>
        <WorksSection />
        <WhoSection />
        <FAQ />
        <WaitlistForm />
        <Footer />
      </div>
      <RevealOnScroll />
    </main>
  )
}
