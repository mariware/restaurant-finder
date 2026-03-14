import { GET } from "@/app/api/execute/route"
import { NextRequest } from "next/server"

import { validateCode, validateMessage } from "@/lib/validation"
import { parseMessage } from "@/lib/parser"
import { searchRestaurants } from "@/lib/foursquare"

jest.mock("@/lib/validation")
jest.mock("@/lib/parser")
jest.mock("@/lib/foursquare")

const mockValidateCode = validateCode as jest.Mock
const mockValidateMessage = validateMessage as jest.Mock
const mockParseMessage = parseMessage as jest.Mock
const mockSearchRestaurants = searchRestaurants as jest.Mock

function createRequest(message: string | null, code: string | null) {
  const url = new URL("http://localhost/api/execute")

  if (message !== null) url.searchParams.set("message", message)
  if (code !== null) url.searchParams.set("code", code)

  return new NextRequest(url)
}

describe("GET /api/execute", () => {

  beforeEach(() => {
    jest.clearAllMocks()
  })

  test("returns 401 if code is invalid", async () => {
    mockValidateCode.mockReturnValue(false)

    const req = createRequest("pizza", "bad")

    const res = await GET(req)
    const body = await res.json()

    expect(res.status).toBe(401)
    expect(body).toEqual({ error: "Unauthorized" })
  })

  test("returns 400 if message is invalid", async () => {
    mockValidateCode.mockReturnValue(true)
    mockValidateMessage.mockReturnValue(false)

    const req = createRequest("bad", "good")

    const res = await GET(req)
    const body = await res.json()

    expect(res.status).toBe(400)
    expect(body).toEqual({ error: "Invalid Message" })
  })

  test("returns help message when query is not about restaurants", async () => {
    mockValidateCode.mockReturnValue(true)
    mockValidateMessage.mockReturnValue(true)

    mockParseMessage.mockResolvedValue({
      isValid: false
    })

    const req = createRequest("what is the weather", "good")

    const res = await GET(req)
    const body = await res.json()

    expect(body).toEqual({
      message: "I apologize but I can only help with restaurant queries. What type of restaurant are you looking for?",
      restaurants: []
    })
  })

  test("returns restaurants when search succeeds", async () => {
    mockValidateCode.mockReturnValue(true)
    mockValidateMessage.mockReturnValue(true)

    mockParseMessage.mockResolvedValue({
      isValid: true,
      query: "pizza"
    })

    mockSearchRestaurants.mockResolvedValue([
      { name: "Pizza Palace" }
    ])

    const req = createRequest("pizza", "good")

    const res = await GET(req)
    const body = await res.json()

    expect(body.message).toBe("Here are some restaurants I found:")
    expect(body.restaurants.length).toBe(1)
  })

  test("returns fallback when no restaurants found", async () => {
    mockValidateCode.mockReturnValue(true)
    mockValidateMessage.mockReturnValue(true)

    mockParseMessage.mockResolvedValue({
      isValid: true,
      query: "sushi"
    })

    mockSearchRestaurants.mockResolvedValue([])

    const req = createRequest("sushi", "good")

    const res = await GET(req)
    const body = await res.json()

    expect(body).toEqual({
      message: "Sorry, I didn't find any restaurants for this query. Please try a different type or place.",
      restaurants: []
    })
  })

  test("returns fallback if parsing fails", async () => {
    mockValidateCode.mockReturnValue(true)
    mockValidateMessage.mockReturnValue(true)

    mockParseMessage.mockRejectedValue(new Error("LLM failed"))

    const req = createRequest("pizza", "good")

    const res = await GET(req)
    const body = await res.json()

    expect(body.restaurants).toEqual([])
    expect(body.message).toMatch(/couldn't understand/i)
  })

  test("returns fallback if restaurant search fails", async () => {
    mockValidateCode.mockReturnValue(true)
    mockValidateMessage.mockReturnValue(true)

    mockParseMessage.mockResolvedValue({
      isValid: true,
      query: "pizza"
    })

    mockSearchRestaurants.mockRejectedValue(new Error("API failed"))

    const req = createRequest("pizza", "good")

    const res = await GET(req)
    const body = await res.json()

    expect(body.restaurants).toEqual([])
    expect(body.message).toMatch(/couldn't search/i)
  })

})