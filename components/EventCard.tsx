import type { Event } from "../types"
import { formatDate, getEventStatus } from "../utils/formatters"

interface EventCardProps {
  event: Event
}

const EventCard = ({ event }: EventCardProps) => {
  const status = getEventStatus(event)

  return (
    <div className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-lg bg-gray-800 transition-transform duration-300 group-hover:scale-105">
        <div className="relative">
          <img
            src={event.image || "/placeholder.svg"}
            alt={event.name}
            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

          {/* Status Badge */}
          <div className="absolute top-3 right-3">
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${status.className}`}>
              {status.label}
            </span>
          </div>

          {/* Date Badge */}
          <div className="absolute top-3 left-3">
            <div className="bg-yellow-500 text-black px-3 py-1 rounded-lg text-sm font-bold">
              {new Date(event.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
            </div>
          </div>
        </div>

        <div className="p-4">
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-yellow-500 transition-colors duration-200">
            {event.name}
          </h3>
          <div className="space-y-2 mb-3">
            <div className="flex items-center text-gray-400 text-sm">
              <i className="fas fa-calendar mr-2"></i>
              {formatDate(event.date)}
            </div>
            <div className="flex items-center text-gray-400 text-sm">
              <i className="fas fa-map-marker-alt mr-2"></i>
              {event.location}
            </div>
          </div>
          <p className="text-gray-300 text-sm line-clamp-3">{event.description}</p>
        </div>
      </div>
    </div>
  )
}

export default EventCard
