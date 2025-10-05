"use client"

import React from "react"
import PageWrapper from "@/components/PageWrapper"
import Hero from "@/components/Hero"
import { useState, useEffect } from "react"
import { getGallery } from "@/services/dataService"
import type { GalleryItem } from "../types"

const GalleryPage = () => {
  const [images, setImages] = useState<GalleryItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const galleryData = await getGallery()
        setImages(galleryData)
      } catch (error) {
        console.error("Error fetching gallery:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchGallery()
  }, [])

  return (
    <PageWrapper>
      <Hero 
        title="Gallery"
        subtitle="Browse our collection of photos from events, performances, and behind-the-scenes moments."
        backgroundImage="/tropical-island-music-video.jpg"
      />
      
      <div className="container mx-auto px-4 py-12">
        
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((image, index) => (
              <div key={index} className="relative aspect-square overflow-hidden rounded-lg">
                <img 
                  src={image.imageUrl} 
                  alt={image.title} 
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 text-white p-2">
                  <p className="text-sm font-medium">{image.title}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PageWrapper>
  )
}

export default GalleryPage