'use client'

import React from "react"
import PageWrapper from "@/components/PageWrapper"
import VideoCard from "@/components/VideoCard"
import Hero from "@/components/Hero"
import { useState, useEffect } from "react"
import { getVideos } from "@/services/dataService"
import type { Video } from "../types"

const SoundClashPage = () => {
  const [videos, setVideos] = useState<Video[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const videosData = await getVideos()
        // Filter for sound clash videos only
        const soundClashVideos = videosData.filter(video => video.type === "sound-clash")
        setVideos(soundClashVideos)
      } catch (error) {
        console.error("Error fetching sound clash videos:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchVideos()
  }, [])

  return (
    <PageWrapper>
      <Hero 
        title="Sound Clash"
        subtitle="Experience the excitement of legendary sound clashes and lyrical battles."
        backgroundImage="/reggae-dancehall-concert-stage-with-colorful-light.jpg"
      />
      
      <div className="container mx-auto px-4 py-12">
        
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video, index) => (
              <VideoCard key={index} video={video} />
            ))}
          </div>
        )}
      </div>
    </PageWrapper>
  )
}

export default SoundClashPage