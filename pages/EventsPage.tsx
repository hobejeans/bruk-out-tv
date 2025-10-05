"use client"

import React from "react"
import PageWrapper from "@/components/PageWrapper"
import EventCard from "@/components/EventCard"
import Hero from "@/components/Hero"
import { useState, useEffect } from "react"
import { getEvents } from "@/services/dataService"
import type { Event } from "../types"

const EventsPage = () => {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const eventsData = await getEvents()
        setEvents(eventsData)
      } catch (error) {
        console.error("Error fetching events:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [])

  return (
    <PageWrapper>
      <Hero 
        title="Events"
        subtitle="Stay updated with the latest Caribbean music events, concerts, and festivals."
        backgroundImage="/reggae-sunrise-performance.jpg"
      />
      
      <div className="container mx-auto px-4 py-12">
        
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <EventCard key={index} event={event} />
            ))}
          </div>
        )}
      </div>
    </PageWrapper>
  )
}

export default EventsPage