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

export default function Home() {
  return (
    <main className="relative">
      <Header />
      <StatusStrip />
      <Hero />
      <ProblemSection />
      <CursorSpotlight>
        <StepsSection />
      </CursorSpotlight>
      <WorksSection />
      <WhoSection />
      <FAQ />
      <WaitlistForm />
      <Footer />
    </main>
  )
}
