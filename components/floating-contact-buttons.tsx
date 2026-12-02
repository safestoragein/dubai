"use client"

import { useState, useEffect } from "react"
import { Headset, MessageCircle, Phone, X } from "lucide-react"
import { m, AnimatePresence } from "framer-motion"
import { env } from "@/lib/env"

export default function FloatingContactButtons() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <m.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="fixed hidden lg:block lg:bottom-5 lg:right-5 z-[10001]"
        >
          <div className="relative">
            {/* Expanded buttons */}
            <AnimatePresence>
              {isExpanded && (
                <m.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="absolute bottom-16 right-0 flex flex-col gap-3"
                >
                  {/* WhatsApp Button */}
                  <m.a
                    href={env.WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="flex items-center gap-3 bg-green-700 hover:bg-green-800 text-white px-4 py-3 rounded-full shadow-lg transition-colors group"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span className="font-medium">WhatsApp</span>
                  </m.a>

                  {/* Phone Button */}
                  <m.a
                    href={env.PHONE_LINK}
                    className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-full shadow-lg transition-colors group"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Phone className="h-5 w-5" />
                    <span className="font-medium">Call Now</span>
                  </m.a>
                </m.div>
              )}
            </AnimatePresence>

            {/* Main toggle button */}
            <m.button
              onClick={() => setIsExpanded(!isExpanded)}
              aria-label={isExpanded ? "Close contact options" : "Open contact options"}
              aria-expanded={isExpanded}
              className={`w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-colors ${
                isExpanded
                  ? "bg-red-600 hover:bg-red-700 text-white"
                  : "bg-dubai-gold hover:bg-dubai-darkgold text-white"
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              animate={{ rotate: isExpanded ? 180 : 0 }}
            >
              {isExpanded ? <X className="h-6 w-6" /> : <Headset className="h-6 w-6" />}
            </m.button>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
