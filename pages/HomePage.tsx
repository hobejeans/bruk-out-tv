"use client"

import React, { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import PageWrapper from "@/components/PageWrapper"
import Hero from "@/components/Hero"
import VideoCard from "@/components/VideoCard"
import ArtistCard from "@/components/ArtistCard"
import EventCard from "@/components/EventCard"
import Newsletter from "@/components/Newsletter"
import { DataService } from "@/services/dataService"
import type { Video, Artist, Event } from "@/types"

const HomePage = () => {
  const [videos, setVideos] = useState<Video[]>([])
  const [artists, setArtists] = useState<Artist[]>([])
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [email, setEmail] = useState("")

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [latestVideos, featuredArtists, upcomingEvents] = await Promise.all([
          DataService.getLatestVideos(3),
          DataService.getFeaturedArtists(3),
          DataService.getUpcomingEvents(3)
        ])
        setVideos(latestVideos)
        setArtists(featuredArtists)
        setEvents(upcomingEvents)
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) {
      // Handle newsletter subscription
      console.log('Newsletter subscription:', email)
      setEmail('')
      // You can add actual newsletter subscription logic here
    }
  }

  return (
    <PageWrapper>
      <Hero 
        title="BRUK OUT TV"
        subtitle="Your Ultimate Destination for Caribbean Entertainment"
        description="Discover the hottest reggae and dancehall music videos, exclusive artist interviews, and the latest from Jamaica's vibrant music scene."
        backgroundImage="/reggae-dancehall-concert-stage-with-colorful-light.jpg"
        showButtons={true}
        primaryButtonText="Watch Videos"
        secondaryButtonText="Meet Artists"
        onPrimaryClick={() => window.location.hash = '#/videos'}
         onSecondaryClick={() => window.location.hash = '#/interviews'}
       />

      {/* Featured Videos Section */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-bruk-gradient">Featured Videos</h2>
            <p className="text-gray-300 text-lg">Check out the latest and greatest music videos from Jamaica's top artists</p>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-gray-800 rounded-lg h-80 animate-pulse"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {videos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          )}
          
          <div className="text-center mt-12">
            <Button 
              onClick={() => window.location.hash = '#/videos'}
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-8 rounded-lg"
            >
              View All Videos
              <i className="fas fa-arrow-right ml-2"></i>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Artists Section */}
      <section className="py-16 bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-bruk-gradient">Featured Artists</h2>
            <p className="text-gray-300 text-lg">Discover the voices shaping Caribbean music today</p>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-gray-700 rounded-lg h-80 animate-pulse"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {artists.map((artist) => (
                <ArtistCard key={artist.id} artist={artist} />
              ))}
            </div>
          )}
          
          <div className="text-center mt-12">
            <Button 
              onClick={() => window.location.hash = '#/interviews'}
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-8 rounded-lg"
            >
              Meet All Artists
              <i className="fas fa-arrow-right ml-2"></i>
            </Button>
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-bruk-gradient">Upcoming Events</h2>
            <p className="text-gray-300 text-lg">Don't miss out on the hottest events in Caribbean music</p>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-gray-800 rounded-lg h-80 animate-pulse"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {events.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          )}
          
          <div className="text-center mt-12">
            <Button 
              onClick={() => window.location.hash = '#/events'}
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-8 rounded-lg"
            >
              View All Events
              <i className="fas fa-arrow-right ml-2"></i>
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gradient-to-r from-yellow-500 via-red-500 to-green-500">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4 text-bruk-gradient">Ready to Bruk Out?</h2>
          <p className="text-white text-lg mb-8 max-w-2xl mx-auto">
            Get the latest updates on new videos, artist interviews, and exclusive content delivered straight to your inbox.
          </p>
          
          <Newsletter />
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-black">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-yellow-500 mb-4">Ready to Bruk Out?</h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Join the Caribbean music revolution and experience the culture like never before
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => window.location.hash = '#/contact'}
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-8 rounded-lg flex items-center gap-2"
            >
              <i className="fas fa-envelope"></i>
              Get in Touch
            </Button>
            <Button 
              onClick={() => window.location.hash = '#/gallery'}
              className="bg-transparent border-2 border-yellow-500 hover:bg-yellow-500 hover:text-black text-yellow-500 font-bold py-3 px-8 rounded-lg flex items-center gap-2"
            >
              <i className="fas fa-images"></i>
              View Gallery
            </Button>
          </div>
        </div>
      </section>
    </PageWrapper>
   )
 }
 
 export default HomePage