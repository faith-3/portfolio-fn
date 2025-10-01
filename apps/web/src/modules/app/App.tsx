import { Sidebar } from '../shared/Sidebar/Sidebar'
import { useReveal } from '../shared/useReveal'
import { HeroSection } from '../sections/Hero/HeroSection'
import { SecondSection } from '../sections/Second/SecondSection'
import { TechSection } from '../sections/Tech/TechSection'
import { TimelineSection } from '../sections/Timeline/TimelineSection'
import { WorksSection } from '../sections/Works/WorksSection'
import { ContactSection } from '../sections/Contact/ContactSection'
import { BlogsSection } from '../sections/Blogs/BlogsSection'

export function App() {
  useReveal()
  return (
    <div className="min-h-screen flex bg-slate-50">
      <Sidebar />
      <main className="flex-1">
        <div className="reveal"><HeroSection /></div>
        <div className="reveal"><SecondSection /></div>
        <div className="reveal"><TechSection /></div>
        <div className="reveal"><TimelineSection /></div>
        <div className="reveal"><WorksSection /></div>
        <div className="reveal"><BlogsSection /></div>
        <div className="reveal"><ContactSection /></div>
      </main>
    </div>
  )
}

