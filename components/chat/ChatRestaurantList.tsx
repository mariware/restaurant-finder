import { Restaurant } from "@/types/restaurant"
import { useEffect, useRef, useState } from "react"

interface ChatRestaurantListProps {
  restaurants: Restaurant[]
}

export default function ChatRestaurantList({
  restaurants,
}: ChatRestaurantListProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [showScrollIndicator, setShowScrollIndicator] = useState(false)

  const checkScroll = () => {
    const el = containerRef.current
    if (!el) return

    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 2
    setShowScrollIndicator(!atBottom)
  }

  useEffect(() => {
    checkScroll()
  }, [restaurants])

  return (
    <div className="relative">
      {!showScrollIndicator && (
        <div className="pointer-events-none absolute top-0 left-0 right-0 flex justify-center bg-linear-to-b from-background from-50% to-transparent pt-2 pb-8 text-xs text-foreground">
          scroll up here for more
        </div>
      )}
      <div
        ref={containerRef}
        onScroll={checkScroll}
        className="flex flex-col bg-primary/20 rounded-xl p-2 gap-2 mt-2 max-h-60 overflow-y-scroll scrollbar-hide"
      >
        {restaurants.map((restaurant) => (
          <div
            key={restaurant.id}
            className="rounded-lg border p-2 px-4 bg-background border-foreground"
          >
            <div className="font-bold">
              {restaurant.name}
            </div>

            <div className="text-xs text-foreground/80 line-clamp-2">
              {restaurant.address}
            </div>

            {(restaurant.category || restaurant.rating || restaurant.price) && (
              <div className="text-xs text-foreground/80 mt-2 flex gap-2">
                {restaurant.category && (
                  <span>{restaurant.category}</span>
                )}

                {restaurant.rating && (
                  <span>Rating: {restaurant.rating}</span>
                )}

                {restaurant.price && (
                  <span>{"$".repeat(restaurant.price)}</span>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
      {showScrollIndicator && (
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 flex justify-center bg-linear-to-t from-background from-50% to-transparent pt-8 pb-2 text-xs text-foreground">
          scroll down here for more
        </div>
      )}
    </div>
  )
}