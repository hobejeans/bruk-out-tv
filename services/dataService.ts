import type { Artist, Video, Event, GalleryItem } from "../types"

// Import JSON data
import artistsData from "../data/artists.json"
import videosData from "../data/videos.json"
import eventsData from "../data/events.json"
import galleryData from "../data/gallery.json"

// Export standalone functions for direct import
export const getVideos = async (): Promise<Video[]> => {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return videosData as Video[]
}

export const getEvents = async (): Promise<Event[]> => {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return eventsData as Event[]
}

export const getGallery = async (): Promise<GalleryItem[]> => {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return galleryData as GalleryItem[]
}

export class DataService {
  // Artists
  static async getArtists(): Promise<Artist[]> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300))
    return artistsData as Artist[]
  }

  static async getArtistById(id: string): Promise<Artist | null> {
    const artists = await this.getArtists()
    return artists.find((artist) => artist.id === id) || null
  }

  static async getFeaturedArtists(limit = 3): Promise<Artist[]> {
    const artists = await this.getArtists()
    return artists.slice(0, limit)
  }

  // Videos
  static async getVideos(): Promise<Video[]> {
    await new Promise((resolve) => setTimeout(resolve, 300))
    return videosData as Video[]
  }

  static async getVideoById(id: string): Promise<Video | null> {
    const videos = await this.getVideos()
    return videos.find((video) => video.id === id) || null
  }

  static async getVideosByType(type: Video["type"]): Promise<Video[]> {
    const videos = await this.getVideos()
    return videos.filter((video) => video.type === type)
  }

  static async getLatestVideos(limit = 3): Promise<Video[]> {
    const videos = await this.getVideos()
    return videos.sort((a, b) => new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime()).slice(0, limit)
  }

  // Events
  static async getEvents(): Promise<Event[]> {
    await new Promise((resolve) => setTimeout(resolve, 300))
    return eventsData as Event[]
  }

  static async getEventById(id: string): Promise<Event | null> {
    const events = await this.getEvents()
    return events.find((event) => event.id === id) || null
  }

  static async getUpcomingEvents(limit?: number): Promise<Event[]> {
    const events = await this.getEvents()
    const upcoming = events
      .filter((event) => event.status === "upcoming")
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

    return limit ? upcoming.slice(0, limit) : upcoming
  }

  static async getPastEvents(): Promise<Event[]> {
    const events = await this.getEvents()
    return events
      .filter((event) => event.status === "past")
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }

  // Gallery
  static async getGalleryItems(): Promise<GalleryItem[]> {
    await new Promise((resolve) => setTimeout(resolve, 300))
    return galleryData as GalleryItem[]
  }

  static async getGalleryItemById(id: string): Promise<GalleryItem | null> {
    const items = await this.getGalleryItems()
    return items.find((item) => item.id === id) || null
  }

  // Search
  static async search(query: string): Promise<{
    artists: Artist[]
    videos: Video[]
    events: Event[]
    gallery: GalleryItem[]
  }> {
    const [artists, videos, events, gallery] = await Promise.all([
      this.getArtists(),
      this.getVideos(),
      this.getEvents(),
      this.getGalleryItems(),
    ])

    const searchTerm = query.toLowerCase()

    return {
      artists: artists.filter(
        (artist) =>
          artist.name.toLowerCase().includes(searchTerm) || artist.description.toLowerCase().includes(searchTerm),
      ),
      videos: videos.filter(
        (video) =>
          video.title.toLowerCase().includes(searchTerm) || video.description.toLowerCase().includes(searchTerm),
      ),
      events: events.filter(
        (event) =>
          event.name.toLowerCase().includes(searchTerm) ||
          event.description.toLowerCase().includes(searchTerm) ||
          event.location.toLowerCase().includes(searchTerm),
      ),
      gallery: gallery.filter((item) => item.title.toLowerCase().includes(searchTerm)),
    }
  }
}
