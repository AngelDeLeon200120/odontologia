import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const steps = [20, 45, 70, 88, 100]
    let i = 0
    const run = () => {
      if (i < steps.length) {
        setTimeout(() => {
          setProgress(steps[i])
          i++
          run()
        }, 300 + i * 120)
      } else {
        setTimeout(() => {
          setDone(true)
          setTimeout(onComplete, 700)
        }, 400)
      }
    }
    run()
  }, [onComplete])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white"
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.7, ease: [0.43, 0.13, 0.23, 0.96] }}
        >
          {/* Background subtle gradient */}
          <div className="absolute inset-0 animated-gradient opacity-40" />

          {/* Floating particles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-sky-400/20"
              style={{
                width: 6 + i * 4,
                height: 6 + i * 4,
                left: `${15 + i * 14}%`,
                top: `${20 + (i % 3) * 25}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 2.5 + i * 0.4,
                repeat: Infinity,
                delay: i * 0.3,
                ease: 'easeInOut',
              }}
            />
          ))}

          <div className="relative z-10 flex flex-col items-center gap-8">
            {/* Logo SVG animado */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
              className="relative"
            >
              <div className="relative w-24 h-24 flex items-center justify-center">
                {/* Outer ring spin */}
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-sky-200"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                />
                <motion.div
                  className="absolute inset-2 rounded-full border border-sky-400/40"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                />
                {/* Tooth icon SVG */}
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <motion.path
                    d="M24 4C18 4 12 8 12 14C12 18 10 22 9 26C8 30 8 36 12 38C15 39.5 17 37 18 34C19 31 20 28 24 28C28 28 29 31 30 34C31 37 33 39.5 36 38C40 36 40 30 39 26C38 22 36 18 36 14C36 8 30 4 24 4Z"
                    stroke="#0ea5e9"
                    strokeWidth="1.5"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, ease: 'easeInOut' }}
                  />
                  <motion.circle
                    cx="19"
                    cy="14"
                    r="2.5"
                    fill="#0ea5e9"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.8, duration: 0.4 }}
                  />
                  <motion.circle
                    cx="29"
                    cy="14"
                    r="2.5"
                    fill="#38bdf8"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1, duration: 0.4 }}
                  />
                </svg>
              </div>
              {/* Pulse glow */}
              <motion.div
                className="absolute inset-0 rounded-full bg-sky-400/10"
                animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>

            {/* Clinic name */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-center"
            >
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                <span className="gradient-text">DentaLux</span>
              </h1>
              <p className="text-xs text-slate-400 tracking-[0.2em] uppercase mt-1">
                Clínica Dental Premium
              </p>
            </motion.div>

            {/* Progress bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="w-48"
            >
              <div className="relative h-0.5 bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-sky-600 to-sky-400 rounded-full"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                />
                {/* Shimmer */}
                <motion.div
                  className="absolute inset-y-0 w-12 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                  animate={{ x: ['-48px', '192px'] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>
              <p className="text-right text-xs text-slate-400 mt-2 font-mono">{progress}%</p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
