import { useState } from "react"
import type { Video } from "../types"
import { formatViews, getTimeAgo } from "../utils/formatters"

interface VideoCardProps {
  video: Video
}

const VideoCard = ({ video }: VideoCardProps) => {
  const [isPlayerOpen, setIsPlayerOpen] = useState(false)

  const getTypeIcon = (type: Video["type"]) => {
    switch (type) {
      case "music-video":
        return "fas fa-music"
      case "interview":
        return "fas fa-microphone"
      case "live-performance":
        return "fas fa-guitar"
      case "sound-clash":
        return "fas fa-volume-up"
      default:
        return "fas fa-play"
    }
  }

  const getTypeLabel = (type: Video["type"]) => {
    switch (type) {
      case "music-video":
        return "Music Video"
      case "interview":
        return "Interview"
      case "live-performance":
        return "Live Performance"
      case "sound-clash":
        return "Sound Clash"
      default:
        return "Video"
    }
  }

  const openPlayer = () => setIsPlayerOpen(true)
  const closePlayer = () => setIsPlayerOpen(false)

  return (
    <div className="group cursor-pointer" onClick={openPlayer}>
      <div className="relative overflow-hidden rounded-lg bg-gray-800 transition-transform duration-300 group-hover:scale-105">
        {isPlayerOpen ? (
          <div className="relative" style={{ paddingTop: "56.25%" }}>
            <iframe
              src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
              title={video.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute top-0 left-0 w-full h-full"
            />
            <button
              onClick={(e) => {
                e.stopPropagation()
                closePlayer()
              }}
              className="absolute top-2 right-2 z-10 p-2 bg-black/50 text-white rounded-full hover:bg-black/80"
            >
              Close
            </button>
          </div>
        ) : (
          <div className="relative">
            <img
              src={`https://img.youtube.com/vi/${video.youtubeId}/maxresdefault.jpg`}
              alt={video.title}
              className="w-full h-48 object-cover"
              onError={(e) => {
                e.currentTarget.src = `/placeholder.svg?height=200&width=350&text=${encodeURIComponent(
                  video.title,
                )}`
              }}
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center">
                <i className="fas fa-play text-2xl text-black" />
              </div>
            </div>
            <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
              {getTypeLabel(video.type)}
            </div>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-white mb-2 line-clamp-2 group-hover:text-yellow-500 transition-colors duration-200">
          {video.title}
        </h3>
        <p className="text-gray-400 text-sm mb-3 line-clamp-2">
          {video.description}
        </p>
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span className="flex items-center">
            <i className="fas fa-eye mr-1" />
            {formatViews(video.views)} views
          </span>
          <span>{getTimeAgo(video.uploadDate)}</span>
        </div>
      </div>
    </div>
  )
}

export default VideoCard
