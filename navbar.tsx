"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-gray-900/95 backdrop-blur-md border-b border-pink-500/20" : "bg-gray-900/80 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center overflow-hidden animate-glow shadow-lg">
              <img src="/images/tea-fi-logo.png" alt="Tea-Fi Logo" className="w-full h-full object-contain" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              Tea-Fi
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("tokenomics")}
              className="text-white hover:text-pink-400 transition-colors font-medium text-shadow"
            >
              Tokenomics
            </button>
            <button
              onClick={() => scrollToSection("roadmap")}
              className="text-white hover:text-pink-400 transition-colors font-medium text-shadow"
            >
              Roadmap
            </button>
            <button
              onClick={() => scrollToSection("testnet")}
              className="text-white hover:text-pink-400 transition-colors font-medium text-shadow"
            >
              Testnet
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className="text-white hover:text-pink-400 transition-colors font-medium text-shadow"
            >
              FAQ
            </button>
          </div>

          <Button
            className="text-white font-semibold px-6 py-2 rounded-lg transition-all duration-300 hover:scale-105 animate-glow shadow-lg"
            style={{
              background: "linear-gradient(135deg, #d43192 0%, #6820a7 100%)",
              backgroundColor: "#d43192", // fallback
            }}
            asChild
          >
            <a href="https://app.tea-fi.com/?ref=3j47rp" target="_blank" rel="noopener noreferrer">
              Join Testnet
            </a>
          </Button>
        </div>
      </div>
    </nav>
  )
}
