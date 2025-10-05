"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import MobileMenu from "./MobileMenu"
import Logo from "./Logo"

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const navLinks = [
    { href: "#/", label: "Home" },
    { href: "#/live-shows", label: "Live Shows" },
    { href: "#/sound-clash", label: "Sound Clash" },
    { href: "#/interviews", label: "Interviews" },
    { href: "#/videos", label: "Videos" },
    { href: "#/events", label: "Events" },
    { href: "#/gallery", label: "Gallery" },
    { href: "#/contact", label: "Contact" },
  ]

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.hash = `#/search?q=${encodeURIComponent(searchQuery)}`
    }
  }

  return (
    <>
      <header className="sticky top-0 z-50 glass-effect border-b border-gray-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo and Title */}
            <Logo 
              src="/bruk-out-tv-logo.png"
              width={40}
              height={40}
              showText={true}
            />

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-gray-300 hover:text-yellow-500 transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="hidden md:flex items-center space-x-2">
              <Input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 bg-gray-800 border-gray-700 text-white placeholder-gray-400"
              />
              <Button type="submit" size="sm" className="bg-yellow-500 hover:bg-yellow-600 text-black">
                <i className="fas fa-search"></i>
              </Button>
            </form>

            {/* Mobile Menu Button */}
            <Button variant="ghost" size="sm" className="md:hidden text-white" onClick={() => setIsMenuOpen(true)}>
              <i className="fas fa-bars text-xl"></i>
            </Button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        navLinks={navLinks}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearch={handleSearch}
      />
    </>
  )
}

export default Header
