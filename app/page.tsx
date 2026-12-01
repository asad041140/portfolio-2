import Image from 'next/image'
import AboutSection from '@/components/AboutSection'
import CertificatesSection from '@/components/CertificatesSection'
import ContactSection from '@/components/ContactSection'
import EducationSection from '@/components/EducationSection'
import HeroSection from '@/components/HeroSection'
import Navbar from '@/components/Navbar'
import ParticleBackground from '@/components/ParticleBackground'
import ProjectsSection from '@/components/ProjectsSection'
import SkillsSection from '@/components/SkillsSection'
import { PROFILE } from '@/data/portfolio'


export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden text-slate-100">
      {/* Decorative background image preserved from original design */}
      <div aria-hidden="true" className="fixed inset-0 -z-30">
        <Image
          src="/hero.jpeg"
          alt=""
          fill
          priority
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-center"
        />
      </div>

      {/* Interactive particle layer with reduced-motion support */}
      <ParticleBackground />

      {/* High-contrast dark slate overlay for readability */}
      <div aria-hidden="true" className="fixed inset-0 -z-10 bg-slate-950/85" />

      <Navbar />

      <main id="main-content" className="flex flex-col items-center">
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <CertificatesSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <footer className="border-t border-slate-800/80 bg-slate-950/75 py-8 text-center text-sm text-slate-300">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p>
            © 2026 {PROFILE.name} · {PROFILE.location}
          </p>
        </div>
      </footer>
    </div>
  )
}