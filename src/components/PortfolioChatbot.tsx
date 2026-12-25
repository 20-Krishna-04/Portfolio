import { AnimatePresence, motion } from 'framer-motion'
import { Bot, MessageSquare, Send, Sparkles, X } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import {
  ADDITIONAL_BUILDS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  FEATURED_PROJECTS,
  PROFILE,
  STACK_COLUMNS,
} from '../data/portfolio'

interface ChatMessage {
  id: string
  role: 'bot' | 'user'
  text: string
}

const QUICK_PROMPTS = [
  'Projects',
  'Skills & Stack',
  'Experience',
  'Education',
  'Contact Info',
]

function buildReply(query: string): string {
  const q = query.toLowerCase().trim()

  if (q.includes('eminence') || q.includes('fleet') || q.includes('tempo') || q.includes('test') || q.includes('qa')) {
    return (
      'Eminence is a tempo transport & fleet logistics platform (React, Node.js, TypeScript, QA Automation). ' +
      'Krishna validated the backend with 160 passing tests across 15 suites, 25 web app tests across 8 files, fixed security & AI voice booking bugs, and added rate limiting + an admin fleet panel.\n' +
      'GitHub: https://github.com/20-Krishna-04/Eminence\n' +
      'Live Demo: https://eminence-five.vercel.app'
    )
  }

  if (q.includes('smart dash') || q.includes('smart-bi') || q.includes('bi') || q.includes('dashboard') || q.includes('excel') || q.includes('csv')) {
    return (
      'Smart Dash is a no-code Business Intelligence platform (React, Node.js, Express.js, MySQL, Firebase) that turns CSV & Excel uploads into interactive charts with Zero-SQL. Built in a 4-member team.\n' +
      'GitHub: https://github.com/20-Krishna-04/Smart-BI'
    )
  }

  if (q.includes('tomato') || q.includes('leaf') || q.includes('cnn') || q.includes('vision') || q.includes('mobilenet')) {
    return (
      'Tomato Leaf Disease Detection is a 10-class deep learning classifier (9 diseases + 1 healthy class) built with Python, TensorFlow, Keras, and MobileNetV2. It supports live video inference using two-phase transfer learning, HSV leaf presence pre-checks, and Test-Time Augmentation (TTA).'
    )
  }

  if (q.includes('sentiment') || q.includes('nlp') || q.includes('textblob')) {
    return (
      'Sentiment Analysis & NLP Trend Pipeline (Python, TextBlob, Pandas, EDA) automates text preprocessing, computes polarity & subjectivity scores, and generates visual trend reports.\n' +
      'GitHub: https://github.com/20-Krishna-04/Sentiment-Analysis'
    )
  }

  if (q.includes('project') || q.includes('work') || q.includes('build') || q.includes('portfolio')) {
    const featured = FEATURED_PROJECTS.map((p) => `• ${p.title}`).join('\n')
    const more = ADDITIONAL_BUILDS.map((b) => `• ${b.title}`).join('\n')
    return `Featured Projects:\n${featured}\n\nAdditional Builds:\n${more}\n\nAsk me about any specific project for details!`
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('tech') || q.includes('python') || q.includes('react') || q.includes('sql')) {
    return STACK_COLUMNS.map((c) => `${c.title}:\n${c.skills.join(', ')}`).join('\n\n')
  }

  if (q.includes('experience') || q.includes('intern') || q.includes('work history') || q.includes('job') || q.includes('uptoskills') || q.includes('art therapy')) {
    return EXPERIENCE.map((e) => `• ${e.role} — ${e.company} (${e.period})\n  ${e.summary}`).join('\n\n')
  }

  if (q.includes('education') || q.includes('college') || q.includes('university') || q.includes('degree') || q.includes('despu') || q.includes('diploma')) {
    const edu = EDUCATION.map((e) => `• ${e.degree} — ${e.institution} (${e.period})`).join('\n')
    const certs = CERTIFICATIONS.map((c) => `• ${c.title} (${c.issuer})`).join('\n')
    return `Education:\n${edu}\n\nCertifications:\n${certs}`
  }

  if (q.includes('cert')) {
    return CERTIFICATIONS.map((c) => `• ${c.title} (${c.issuer})`).join('\n')
  }

  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('hire') || q.includes('linkedin') || q.includes('github') || q.includes('reach')) {
    return (
      `You can reach Krishna directly:\n` +
      `• Email: ${PROFILE.email}\n` +
      `• Phone: ${PROFILE.phone}\n` +
      `• Location: ${PROFILE.location}\n` +
      `• GitHub: ${PROFILE.githubUrl}\n` +
      `• LinkedIn: ${PROFILE.linkedinUrl}`
    )
  }

  if (q.includes('resume') || q.includes('cv')) {
    return 'You can download Krishna’s resume using the "DOWNLOAD CV" button in the Hero section (links to /Krishna_Dhamdhere_Resume.pdf).'
  }

  if (q.includes('hi') || q.includes('hello') || q.includes('hey')) {
    return `Hey! I'm Krishna's portfolio assistant. Ask me about his projects (Smart Dash, Eminence, Tomato Leaf CV, Sentiment NLP), tech stack, internships, education, or contact details.`
  }

  return (
    "I can tell you about Krishna's projects, tech stack, experience, education, certifications, or contact details. Try tapping one of the quick buttons below!"
  )
}

export function PortfolioChatbot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'bot',
      text: "Hi! I'm Krishna's portfolio assistant. Ask me anything about his projects, skills, experience, or how to get in touch.",
    },
  ])
  const scrollRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, open])

  const sendMessage = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    }
    const botMsg: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      role: 'bot',
      text: buildReply(trimmed),
    }

    setMessages((prev) => [...prev, userMsg, botMsg])
    setInput('')
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    sendMessage(input)
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.section
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Portfolio assistant chat"
            className="flex h-[460px] w-[calc(100vw-2.5rem)] max-w-[360px] flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#121216]/95 shadow-[0_24px_80px_rgba(0,0,0,0.75)] backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#09090B]/80 px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981]">
                  <Bot className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold text-[#FAFAFA]">
                    Krishna
                  </p>
                  <p className="flex items-center gap-1.5 font-mono text-[10px] text-[#10B981]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                    ONLINE
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chatbot"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-[#FAFAFA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px] ${
                      msg.role === 'user'
                        ? 'bg-[#10B981] font-medium text-[#09090B]'
                        : 'border border-white/10 bg-[#09090B]/80 text-[#FAFAFA]/90'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Prompts */}
            <div className="flex gap-1.5 overflow-x-auto border-t border-white/10 px-3 py-2.5">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="shrink-0 rounded-full border border-white/10 bg-[#09090B] px-3 py-1 font-mono text-[10px] text-[#A1A1AA] transition-colors hover:border-[#06B6D4]/50 hover:text-[#06B6D4]"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-white/10 bg-[#09090B]/70 p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills..."
                className="flex-1 rounded-xl border border-white/10 bg-[#121216] px-3.5 py-2 text-xs text-[#FAFAFA] placeholder:text-[#A1A1AA]/70 focus:border-[#10B981]/50 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FAFAFA] text-[#09090B] transition-colors hover:bg-[#10B981]"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close portfolio chatbot' : 'Open portfolio chatbot'}
        className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#121216]/95 px-4 py-3 font-mono text-xs font-semibold text-[#FAFAFA] shadow-[0_16px_50px_rgba(0,0,0,0.65)] backdrop-blur-xl transition-all hover:border-[#10B981]/50 hover:shadow-[0_0_32px_rgba(16,185,129,0.2)] active:scale-[0.98]"
      >
        {open ? (
          <X className="h-4 w-4 text-[#10B981]" />
        ) : (
          <>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
            </span>
            <MessageSquare className="h-4 w-4 text-[#06B6D4]" />
            <span className="hidden sm:inline">Ask</span>
            <Sparkles className="h-3.5 w-3.5 text-[#10B981]" />
          </>
        )}
      </button>
    </div>
  )
}
