import { searchRestaurants } from "@/lib/foursquare"
import { SearchParams } from "@/types/search"

describe("searchRestaurants", () => {

  beforeEach(() => {
    jest.resetAllMocks()
    process.env.FOURSQUARE_API_KEY = "test-key"
  })

  test("throws if API key is missing", async () => {
    delete process.env.FOURSQUARE_API_KEY

    const params: SearchParams = {
      isValid: true,
      query: "pizza"
    }

    await expect(searchRestaurants(params))
      .rejects
      .toThrow("Missing required env variable: FOURSQUARE_API_KEY")
  })

  test("returns restaurants when API succeeds", async () => {

    const mockResponse = {
      results: [
        {
          fsq_place_id: "1",
          name: "Pizza Palace",
          categories: [{ name: "Pizza Restaurant" }],
          location: {
            formatted_address: "123 Main St"
          },
          rating: 4.5,
          price: 2
        }
      ]
    }

    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => mockResponse
    } as any)

    const params: SearchParams = {
      isValid: true,
      query: "pizza"
    }

    const result = await searchRestaurants(params)

    expect(result).toEqual([
      {
        id: "1",
        name: "Pizza Palace",
        address: "123 Main St",
        category: "Pizza Restaurant",
        rating: 4.5,
        price: 2
      }
    ])
  })

  test("handles missing optional fields in transform", async () => {

    const mockResponse = {
      results: [
        {
          fsq_place_id: "2",
          name: "Mystery Restaurant"
        }
      ]
    }

    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => mockResponse
    } as any)

    const params: SearchParams = {
      isValid: true
    }

    const result = await searchRestaurants(params)

    expect(result).toEqual([
      {
        id: "2",
        name: "Mystery Restaurant",
        address: undefined,
        category: undefined,
        rating: undefined,
        price: undefined
      }
    ])
  })

  test("returns empty array on 400 response", async () => {

    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 400,
      statusText: "Bad Request"
    } as any)

    const params: SearchParams = {
      isValid: true,
      query: "pizza"
    }

    const result = await searchRestaurants(params)

    expect(result).toEqual([])
  })

  test("throws on non-400 API errors", async () => {

    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 500,
      statusText: "Server Error"
    } as any)

    const params: SearchParams = {
      isValid: true,
      query: "pizza"
    }

    await expect(searchRestaurants(params))
      .rejects
      .toThrow("Foursquare API request failed.")
  })

})