"use client"

import { useState } from "react"
import { Facebook, MessageCircle, Phone, X, Bell } from "lucide-react"

export default function FloatingNotifications() {
  const [isExpanded, setIsExpanded] = useState(true)

  if (!isExpanded) {
    return (
      <div className="fixed right-2 sm:right-4 bottom-4 sm:bottom-6 z-50">
        <button
          onClick={() => setIsExpanded(true)}
          className="w-10 h-10 sm:w-12 sm:h-12 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-110 border-2 border-white"
          title="Open notifications"
        >
          <Bell className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
        </button>
      </div>
    )
  }

  return (
    <div className="fixed right-2 sm:right-4 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2 sm:gap-3">
      {/* Facebook Button */}
      <a
        href="https://web.facebook.com/MetGames"
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-110"
        title="Facebook"
      >
        <Facebook className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
      </a>

      {/* Telegram/Message Button */}
      <a
        href="https://t.me/metgame_net"
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 sm:w-12 sm:h-12 bg-cyan-500 hover:bg-cyan-600 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-110"
        title="Telegram"
      >
        <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
      </a>

      {/* Phone Button */}
      <a
        href="tel:023686868"
        className="w-10 h-10 sm:w-12 sm:h-12 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-110"
        title="Call: 023 686 8688"
      >
        <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
      </a>

      {/* Close Button */}
      <button
        onClick={() => setIsExpanded(false)}
        className="w-10 h-10 sm:w-12 sm:h-12 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-110"
        title="Close notifications"
      >
        <X className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
      </button>
    </div>
  )
}
