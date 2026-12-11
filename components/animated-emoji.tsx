"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

const techEmojis = [
  "⚡", "💻", "🚀", "🔥", "🌐", "🤖", "🧠",
  "{ }", "< />", "🛠️", "🔧", "⚙️", "🔩", "🧩",
  "📡", "🔬", "🧬", "📊", "📈", "🗄️", "☁️",
  "🔐", "🛡️", "🔑", "🖧", "🏗️", "🐳", "🐧",
  "📱", "🖥️", "⌨️", "🕹️", "💾", "💿",
  "✨", "🌟", "💡", "🎯", "🏆", "🎮", "🔮",
]

export function AnimatedEmoji() {
  const [currentEmojiIndex, setCurrentEmojiIndex] = useState(0)
  const [isGlitching, setIsGlitching] = useState(false)

  useEffect(() => {
    let swap = 0
    let settle = 0
    const interval = window.setInterval(() => {
      setIsGlitching(true)
      swap = window.setTimeout(() => {
        setCurrentEmojiIndex((prev) => (prev + 1) % techEmojis.length)
      }, 180)
      settle = window.setTimeout(() => setIsGlitching(false), 620)
    }, 3200)

    return () => {
      window.clearInterval(interval)
      window.clearTimeout(swap)
      window.clearTimeout(settle)
    }
  }, [])

  const glyph = techEmojis[currentEmojiIndex]

  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={currentEmojiIndex}
        data-glyph={glyph}
        initial={{ opacity: 0, y: 6, filter: "blur(4px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: -6, filter: "blur(3px)" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={() => {
          setIsGlitching(true)
          setCurrentEmojiIndex((prev) => (prev + 1) % techEmojis.length)
          window.setTimeout(() => setIsGlitching(false), 620)
        }}
        className={cn("emoji-glitch cursor-pointer select-none", isGlitching && "is-glitching")}
        style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
      >
        {glyph}
      </motion.span>
    </AnimatePresence>
  )
}
