import { SiteHeader } from '@/components/profile/site-header'
import { HeroSection } from '@/components/profile/hero-section'
import { InterestsSection } from '@/components/profile/interests-section'
import { ContactSection } from '@/components/profile/contact-section'
import { SiteFooter } from '@/components/profile/site-footer'

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="absolute -left-[9999px] z-[60] bg-background px-3 py-2 focus:left-4 focus:top-4"
      >
        본문으로 건너뛰기
      </a>
      <SiteHeader />
      <main id="main">
        <HeroSection />
        <InterestsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
