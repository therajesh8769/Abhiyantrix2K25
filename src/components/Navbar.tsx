"use client"

import { useState, useEffect } from "react"
import { Home, Info, Calendar, Users, Menu, X, Banknote, Clock, Wrench, HelpCircle, LogIn, User } from "lucide-react"
import { Link } from "react-router-dom"
import { TeamModal } from "./team-modal"
import { teams } from "../data/teams"
import { useAuth } from "../contexts/AuthContext"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false)
  const { user, loading } = useAuth()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const menuItems = [
    { icon: <Home className="w-4 h-4" />, label: "Home" },
    { icon: <Info className="w-4 h-4" />, label: "About" },
    { icon: <Calendar className="w-4 h-4" />, label: "Events" },
    { icon: <Clock className="w-4 h-4" />, label: "Schedule" },
    { icon: <Wrench className="w-4 h-4" />, label: "Workshops" },
    { icon: <Banknote className="w-4 h-4" />, label: "Sponsors" },
    { icon: <HelpCircle className="w-4 h-4" />, label: "FAQ" },
    { icon: <Users className="w-4 h-4" />, label: "Teams", action: () => setIsTeamModalOpen(true) },
  ]

  const scrollToSection = (section: string, action?: () => void) => {
    if (action) {
      action()
    } else {
      const element = document.getElementById(section.toLowerCase())
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }

    setIsMobileMenuOpen(false)
  }

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-black/80 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-2">
        <div className="flex items-center justify-between h-14 md:h-16">
          <div className="flex-shrink-0">
            <img
              src="/images/abhiyantrix2027.png"
              alt="Abhiyantrix 2027"
              className="w-auto h-10 md:h-12"
              style={{ filter: "drop-shadow(0 0 10px rgba(96,165,250,0.3))" }}
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.label, item.action)}
                className="text-gray-300 hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium flex items-center space-x-2 transition-colors"
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}

            {/* Auth Button */}
            {!loading && (
              user ? (
                <Link
                  to="/profile"
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white text-sm font-semibold rounded-lg transition-all"
                >
                  <User className="w-4 h-4" />
                  <span>Profile</span>
                </Link>
              ) : (
                <Link
                  to="/login"
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white text-sm font-semibold rounded-lg transition-all"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Login</span>
                </Link>
              )
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-300 hover:text-white p-2"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-lg">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.label, item.action)}
                className="text-gray-300 hover:text-blue-400 block px-3 py-2.5 rounded-md text-base font-medium w-full text-left flex items-center space-x-2"
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}

            {/* Mobile Auth Button */}
            {!loading && (
              user ? (
                <Link
                  to="/profile"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center space-x-2 px-3 py-2.5 text-blue-400 hover:text-blue-300 w-full text-left text-base font-medium"
                >
                  <User className="w-4 h-4" />
                  <span>My Profile</span>
                </Link>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center space-x-2 px-3 py-2.5 text-blue-400 hover:text-blue-300 w-full text-left text-base font-medium"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Login / Register</span>
                </Link>
              )
            )}
          </div>
        </div>
      )}

      {/* Team Modal */}
      {isTeamModalOpen && (
        <TeamModal isOpen={isTeamModalOpen} onClose={() => setIsTeamModalOpen(false)} teams={teams} />
      )}
    </nav>
  )
}
