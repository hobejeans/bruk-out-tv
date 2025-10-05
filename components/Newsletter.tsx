"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const Newsletter = () => {
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsSubmitting(true)
    setError(null) // Clear previous errors

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (response.ok) {
        setIsSubscribed(true)
        setEmail("")
        // Reset success message after 3 seconds
        setTimeout(() => setIsSubscribed(false), 3000)
      } else {
        setError(data.error || 'Failed to subscribe. Please try again.')
      }
    } catch (error) {
      console.error('Error subscribing:', error)
      setError('Network error. Please check your connection and try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubscribed) {
    return (
      <div className="text-center py-4">
        <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
          <i className="fas fa-check text-white"></i>
        </div>
        <h4 className="text-lg font-semibold text-white mb-1">Subscribed!</h4>
        <p className="text-gray-400 text-sm">Welcome to the Bruk Out TV family!</p>
      </div>
    )
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="text-center mb-4">
        <h4 className="text-xl font-bold text-white mb-2">Stay Updated</h4>
        <p className="text-gray-400 text-sm">Get the latest reggae and dancehall news delivered to your inbox.</p>
      </div>
      
      {error && (
        <div className="mb-4 p-3 bg-red-900/50 border border-red-500 rounded-lg flex items-center">
          <i className="fas fa-exclamation-circle text-red-500 mr-2"></i>
          <span className="text-red-200 text-sm">{error}</span>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="flex space-x-2">
        <Input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="flex-1 bg-gray-800 border-gray-700 text-white placeholder-gray-400"
        />
        <Button
          type="submit"
          disabled={isSubmitting}
          className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6"
        >
          {isSubmitting ? <i className="fas fa-spinner fa-spin"></i> : "Subscribe"}
        </Button>
      </form>
    </div>
  )
}

export default Newsletter
