"use client"

import { useEffect, useState } from "react"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import HomePage from "../pages/HomePage"
import VideosPage from "../pages/VideosPage"
import SoundClashPage from "../pages/SoundClashPage"
import LiveShowsPage from "../pages/LiveShowsPage"
import ArtistInterviewsPage from "../pages/ArtistInterviewsPage"
import EventsPage from "../pages/EventsPage"
import GalleryPage from "../pages/GalleryPage"
import SearchPage from "../pages/SearchPage"
import ContactPage from "../pages/ContactPage"

const App = () => {
  const [currentHash, setCurrentHash] = useState("")

  useEffect(() => {
    const handleHashChange = () => {
      try {
        setCurrentHash(window.location.hash)
      } catch (error) {
        console.warn("Hash change error:", error)
        setCurrentHash("#/")
      }
    }

    // Set initial hash with error handling
    try {
      setCurrentHash(window.location.hash || "#/")
    } catch (error) {
      console.warn("Initial hash error:", error)
      setCurrentHash("#/")
    }

    // Listen for hash changes
    window.addEventListener("hashchange", handleHashChange)

    const handleError = (event: ErrorEvent) => {
      if (event.message && event.message.includes("querySelector") && event.message.includes("#/")) {
        console.warn("Prevented querySelector error with hash route:", event.message)
        event.preventDefault()
        event.stopPropagation()
        return false
      }
    }

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      if (
        event.reason &&
        typeof event.reason === "string" &&
        event.reason.includes("querySelector") &&
        event.reason.includes("#/")
      ) {
        console.warn("Prevented querySelector promise rejection with hash route:", event.reason)
        event.preventDefault()
        return false
      }
    }

    // Override document.querySelector to prevent hash route selector errors
    const originalQuerySelector = document.querySelector.bind(document)
    document.querySelector = (selector: string) => {
      if (typeof selector === "string" && selector.startsWith("#/")) {
        console.warn("Prevented invalid querySelector with hash route:", selector)
        return null
      }
      return originalQuerySelector(selector)
    }

    const originalQuerySelectorAll = document.querySelectorAll.bind(document)
    document.querySelectorAll = (selector: string) => {
      if (typeof selector === "string" && selector.startsWith("#/")) {
        console.warn("Prevented invalid querySelectorAll with hash route:", selector)
        return document.createDocumentFragment().querySelectorAll("nothing") // Return empty NodeList
      }
      return originalQuerySelectorAll(selector)
    }

    window.addEventListener("error", handleError, true)
    window.addEventListener("unhandledrejection", handleUnhandledRejection)

    return () => {
      window.removeEventListener("hashchange", handleHashChange)
      window.removeEventListener("error", handleError, true)
      window.removeEventListener("unhandledrejection", handleUnhandledRejection)
      document.querySelector = originalQuerySelector
      document.querySelectorAll = originalQuerySelectorAll
    }
  }, [])

  const renderPage = () => {
    const hash = currentHash.split("?")[0] // Remove query params for routing

    switch (hash) {
      case "#/":
      case "":
        return <HomePage />
      case "#/live-shows":
        return <LiveShowsPage />
      case "#/sound-clash":
        return <SoundClashPage />
      case "#/interviews":
        return <ArtistInterviewsPage />
      case "#/videos":
        return <VideosPage />
      case "#/events":
        return <EventsPage />
      case "#/gallery":
        return <GalleryPage />
      case "#/contact":
        return <ContactPage />
      case "#/search":
        return <SearchPage />
      default:
        return (
          <div className="py-20 text-center">
            <h1 className="text-4xl font-bold text-white mb-4">Page Not Found</h1>
            <p className="text-gray-300">The page you're looking for doesn't exist.</p>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      <main>{renderPage()}</main>
      <Footer />
    </div>
  )
}

export default App
