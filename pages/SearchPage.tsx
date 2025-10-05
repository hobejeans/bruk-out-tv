"use client"

import React from "react"
import PageWrapper from "@/components/PageWrapper"
import VideoCard from "@/components/VideoCard"
import EventCard from "@/components/EventCard"
import Hero from "@/components/Hero"
import { useState, useEffect } from "react"
import { getVideos, getEvents } from "@/services/dataService"
import type { Video, Event } from "../types"

interface SearchResults {
  videos: Video[];
  events: Event[];
}

const SearchPage = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [videos, setVideos] = useState<Video[]>([])
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(false)
  const [searchResults, setSearchResults] = useState<SearchResults>({ videos: [], events: [] })

  useEffect(() => {
    // Get the search term from URL query parameters
    try {
      const hash = window.location.hash
      const queryString = hash.split("?")[1] || ""
      const params = new URLSearchParams(queryString)
      const query = params.get("q") || ""
      setSearchTerm(query)
    } catch (error) {
      console.error("Error parsing search query:", error)
    }

    // Load data
    const fetchData = async () => {
      setLoading(true)
      try {
        const [videosData, eventsData] = await Promise.all([
          getVideos(),
          getEvents()
        ])
        setVideos(videosData)
        setEvents(eventsData)
      } catch (error) {
        console.error("Error fetching search data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  useEffect(() => {
    if (!searchTerm) {
      setSearchResults({ videos: [], events: [] })
      return
    }

    const term = searchTerm.toLowerCase()
    
    // Filter videos and events based on search term
    const filteredVideos = videos.filter(video => 
      video.title.toLowerCase().includes(term) || 
      video.description.toLowerCase().includes(term) ||
      (video as any).artist?.toLowerCase().includes(term)
    )
    
    const filteredEvents = events.filter(event => 
      event.name.toLowerCase().includes(term) || 
      event.description.toLowerCase().includes(term) ||
      event.location.toLowerCase().includes(term)
    )

    setSearchResults({
      videos: filteredVideos,
      events: filteredEvents
    })
  }, [searchTerm, videos, events])

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value)
    
    // Update URL with search term
    try {
      const hash = window.location.hash.split("?")[0]
      const newUrl = `${hash}?q=${encodeURIComponent(e.target.value)}`
      window.history.replaceState(null, "", newUrl)
    } catch (error) {
      console.error("Error updating URL:", error)
    }
  }

  return (
    <PageWrapper>
      <Hero 
        title="Search"
        subtitle="Find videos, events, and content across Bruk Out TV."
      />
      
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Search videos, events, artists..."
            className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
          />
        </div>
        
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div>
            {searchTerm && (
              <p className="text-lg mb-4">
                Found {searchResults.videos.length + searchResults.events.length} results for "{searchTerm}"
              </p>
            )}
            
            {searchResults.videos.length > 0 && (
              <div className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">Videos</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {searchResults.videos.map((video, index) => (
                    <VideoCard key={index} video={video} />
                  ))}
                </div>
              </div>
            )}
            
            {searchResults.events.length > 0 && (
              <div className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">Events</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {searchResults.events.map((event, index) => (
                    <EventCard key={index} event={event} />
                  ))}
                </div>
              </div>
            )}
            
            {searchTerm && searchResults.videos.length === 0 && searchResults.events.length === 0 && (
              <div className="text-center py-12">
                <p className="text-xl">No results found for "{searchTerm}"</p>
                <p className="text-gray-500 mt-2">Try different keywords or browse our content instead.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </PageWrapper>
  )
}

export default SearchPage