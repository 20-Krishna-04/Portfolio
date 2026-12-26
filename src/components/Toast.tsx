import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

interface ToastProps {
  message: string | null
}

export function Toast({ message }: ToastProps) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-4"
    >
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#7F1DFF]/40 bg-[#1A1A1D]/95 px-4 py-2.5 font-mono text-xs text-[#FAFAFA] shadow-[0_18px_50px_rgba(0,0,0,0.65)] backdrop-blur-xl"
          >
            <CheckCircle2 className="h-4 w-4 text-[#D46F88]" />
            <span>{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
