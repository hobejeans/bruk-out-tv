import type { Artist } from "../types"

interface ArtistCardProps {
  artist: Artist
}

const ArtistCard = ({ artist }: ArtistCardProps) => {
  return (
    <div className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-lg bg-gray-800 transition-transform duration-300 group-hover:scale-105">
        <img
          src={artist.image || "/placeholder.svg"}
          alt={artist.name}
          className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="text-xl font-bold text-white mb-2">{artist.name}</h3>
          <p className="text-gray-300 text-sm line-clamp-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {artist.description}
          </p>
        </div>
      </div>
    </div>
  )
}

export default ArtistCard
