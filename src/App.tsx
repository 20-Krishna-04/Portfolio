import { MotionConfig } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { CaseStudyDrawer } from './components/CaseStudyDrawer'
import { FooterCTA } from './components/FooterCTA'
import { Hero } from './components/Hero'
import { MarqueeTicker } from './components/MarqueeTicker'
import { Navbar } from './components/Navbar'
import { PortfolioChatbot } from './components/PortfolioChatbot'
import { StackMatrix } from './components/StackMatrix'
import { TelemetryBar } from './components/TelemetryBar'
import { TimelineSection } from './components/TimelineSection'
import { Toast } from './components/Toast'
import { WorkSection } from './components/WorkSection'
import { PROFILE, type Project } from './data/portfolio'

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [copied, setCopied] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const timerRef = useRef<number | null>(null)

  const showToast = useCallback((message: string) => {
    setToastMessage(message)
    if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      setToastMessage(null)
      setCopied(false)
    }, 2600)
  }, [])

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    }
  }, [])

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = PROFILE.email
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'absolute'
      textarea.style.left = '-9999px'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopied(true)
    showToast(`Email copied: ${PROFILE.email}`)
  }, [showToast])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#09090B] text-[#FAFAFA]">
        <TelemetryBar />
        <Navbar />

        <main>
          <Hero onCopyEmail={handleCopyEmail} copied={copied} />
          <MarqueeTicker />
          <WorkSection onSelectProject={setSelectedProject} />
          <StackMatrix />
          <TimelineSection />
        </main>

        <FooterCTA onCopyEmail={handleCopyEmail} copied={copied} />

        <CaseStudyDrawer
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <Toast message={toastMessage} />
        <PortfolioChatbot />
      </div>
    </MotionConfig>
  )
}
