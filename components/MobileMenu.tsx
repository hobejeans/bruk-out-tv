"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
  navLinks: { href: string; label: string }[]
  searchQuery: string
  setSearchQuery: (query: string) => void
  onSearch: (e: React.FormEvent) => void
}

const MobileMenu = ({ isOpen, onClose, navLinks, searchQuery, setSearchQuery, onSearch }: MobileMenuProps) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose} />

      {/* Menu Content */}
      <div className="absolute inset-y-0 right-0 w-80 max-w-full bg-gray-900 shadow-xl">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-800">
            <h2 className="text-xl font-bold rasta-gradient">BRUK OUT TV</h2>
            <Button variant="ghost" size="sm" onClick={onClose} className="text-white">
              <i className="fas fa-times text-xl"></i>
            </Button>
          </div>

          {/* Search */}
          <div className="p-4 border-b border-gray-800">
            <form onSubmit={onSearch} className="flex space-x-2">
              <Input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-gray-800 border-gray-700 text-white placeholder-gray-400"
              />
              <Button type="submit" size="sm" className="bg-yellow-500 hover:bg-yellow-600 text-black">
                <i className="fas fa-search"></i>
              </Button>
            </form>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 p-4">
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={onClose}
                    className="block text-lg text-gray-300 hover:text-yellow-500 transition-colors duration-200 py-2"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social Links */}
          <div className="p-4 border-t border-gray-800">
            <div className="flex justify-center space-x-4">
              {["facebook", "instagram", "youtube", "tiktok", "twitter"].map((social) => (
                <a key={social} href="#" className="text-gray-400 hover:text-yellow-500 transition-colors duration-200">
                  <i className={`fab fa-${social} text-xl`}></i>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MobileMenu
