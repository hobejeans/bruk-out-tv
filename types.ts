export interface Artist {
  id: string
  name: string
  description: string
  image: string
}

export interface Video {
  id: string
  artistId: string
  title: string
  description: string
  youtubeId: string
  type: "music-video" | "interview" | "live-performance" | "sound-clash"
  views: number
  uploadDate: string
}

export interface Event {
  id: string
  name: string
  date: string
  location: string
  description: string
  status: "upcoming" | "past" | "cancelled"
  image: string
}

export interface GalleryItem {
  id: string
  title: string
  imageUrl: string
}
