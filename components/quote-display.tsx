"use client"

import { useState, useEffect, useRef } from "react"
// Removed Card import to use simple divs instead
import { Quote } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const quotes = [
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
  },
  {
    text: "It does not matter how slowly you go as long as you do not stop.",
    author: "Confucius",
  },
  {
    text: "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    author: "Winston Churchill",
  },
  {
    text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt",
  },
  {
    text: "Simplicity is the ultimate sophistication.",
    author: "Leonardo da Vinci",
  },
  {
    text: "The best way to predict the future is to invent it.",
    author: "Alan Kay",
  },
  {
    text: "Innovation distinguishes between a leader and a follower.",
    author: "Steve Jobs",
  },
  {
    text: "The greatest glory in living lies not in never falling, but in rising every time we fall.",
    author: "Nelson Mandela",
  },
  {
    text: "Life is what happens when you're busy making other plans.",
    author: "John Lennon",
  },
  {
    text: "The purpose of our lives is to be happy.",
    author: "Dalai Lama",
  },
]

// Returns a stable quote index for the current hour (changes each new hour)
const getHourlyIndex = () => {
  const now = new Date()
  // Combine day-of-year + hour so it cycles through quotes across hours/days
  const dayOfYear = Math.floor(
    (now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86400000
  )
  return (dayOfYear * 24 + now.getHours()) % quotes.length
}

export function QuoteDisplay() {
  const [quoteIndex, setQuoteIndex] = useState(getHourlyIndex)
  const [currentQuote, setCurrentQuote] = useState(() => quotes[getHourlyIndex()])
  const [isVisible, setIsVisible] = useState(true)
  const intervalRef = useRef(null)

  const changeQuote = (nextIndex: number) => {
    setIsVisible(false)
    setTimeout(() => {
      setQuoteIndex(nextIndex)
      setCurrentQuote(quotes[nextIndex])
      setIsVisible(true)
    }, 500)
  }

  useEffect(() => {
    // Calculate ms until the start of the next hour, then tick every hour
    const msUntilNextHour = () => {
      const now = new Date()
      return (60 - now.getMinutes()) * 60 * 1000 - now.getSeconds() * 1000 - now.getMilliseconds()
    }

    // Fire at the top of the next hour, then every hour after
    const timeout = setTimeout(() => {
      changeQuote(getHourlyIndex())
      intervalRef.current = setInterval(() => {
        changeQuote(getHourlyIndex())
      }, 60 * 60 * 1000)
    }, msUntilNextHour())

    return () => {
      clearTimeout(timeout)
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  return (
    <div className="w-full max-w-3xl mx-auto px-1">
      <div className="rounded-2xl border border-border/70 bg-card/80 shadow-sm backdrop-blur-sm px-6 py-8 sm:px-10 sm:py-10 text-center">
        <motion.div
          className="mb-5 mx-auto w-11 h-11 rounded-full bg-primary/10 border border-primary/15 flex items-center justify-center"
          animate={{ scale: isVisible ? [1, 1.06, 1] : 1 }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        >
          <Quote className="h-5 w-5 text-primary" />
        </motion.div>

        <AnimatePresence mode="wait">
          {isVisible && (
            <motion.div
              key={quoteIndex}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="quote-container"
            >
              <blockquote className="text-lg sm:text-xl md:text-2xl font-medium leading-relaxed max-w-2xl mx-auto">
                “{currentQuote.text}”
              </blockquote>
              <cite className="mt-5 not-italic text-sm tracking-wide text-muted-foreground block">
                {currentQuote.author}
              </cite>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
