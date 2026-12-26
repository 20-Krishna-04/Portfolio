import { MotionConfig } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { CaseStudyDrawer } from './components/CaseStudyDrawer'
import { FooterCTA } from './components/FooterCTA'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { StackMatrix } from './components/StackMatrix'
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
    showToast(`Copied ${PROFILE.email}`)
  }, [showToast])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#131313] text-[#FAFAFA]">
        <Navbar />

        <main>
          <Hero onCopyEmail={handleCopyEmail} copied={copied} />
          <div className="[&_h2]:font-[InterDisplay,Inter,sans-serif] [&_h3]:font-[InterDisplay,Inter,sans-serif] [&_h4]:font-[InterDisplay,Inter,sans-serif] font-[InterDisplay,Inter,sans-serif]">
            <WorkSection onSelectProject={setSelectedProject} />
            <StackMatrix />
            <TimelineSection />
          </div>
        </main>

        <div className="[&_h2]:font-[InterDisplay,Inter,sans-serif] [&_h3]:font-[InterDisplay,Inter,sans-serif] font-[InterDisplay,Inter,sans-serif]">
          <FooterCTA onCopyEmail={handleCopyEmail} copied={copied} />
        </div>

        <CaseStudyDrawer
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <Toast message={toastMessage} />
      </div>
    </MotionConfig>
  )
}
