import { SearchParams } from "@/types/search"
import { Restaurant } from "@/types/restaurant"

function transformPlaces(places: any[]): Restaurant[] {

  return places.map(place => {
    const category = place.categories?.[0]?.name ?? undefined
    const address = place.location?.formatted_address ?? undefined

    return {
      id: place.fsq_place_id,
      name: place.name,
      address,
      category,
      rating: place.rating,
      price: place.price
    }
  })
}

export async function searchRestaurants(
  params: SearchParams
): Promise<Restaurant[]> {
  const apiKey = process.env.FOURSQUARE_API_KEY

  if (!apiKey) {
    throw new Error("Missing required env variable: FOURSQUARE_API_KEY")
  }

  const searchParams = new URLSearchParams()

  if (params.query) searchParams.append("query", params.query)
  if (params.location) searchParams.append("near", params.location)
  if (params.price) searchParams.append("max_price", params.price.toString())
  if (params.open_now) searchParams.append("open_now", "true")

  searchParams.append("limit", "10")
  searchParams.append("sort", "RELEVANCE")

  const url = `https://places-api.foursquare.com/places/search?${searchParams.toString()}`

  const res = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Accept": "application/json",
      "X-Places-Api-Version": "2025-06-17"
    }
  })

  if (!res.ok) {
    console.error("[searchRestaurants] HTTP error:", res.status, res.statusText)
    if (res.status === 400) {
      console.error("[searchRestaurants] Returning empty array fallback.")
      return []
    }
    throw new Error("Foursquare API request failed.")
  }

  const data = await res.json()
  const results = transformPlaces(data.results)
  console.log("[searchRestaurants] Results:", results)
  return results
}