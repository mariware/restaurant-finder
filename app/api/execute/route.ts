import { NextRequest, NextResponse } from "next/server"
import { validateCode, validateMessage } from "@/lib/validation"
import { parseMessage } from "@/lib/parser"
import { searchRestaurants } from "@/lib/foursquare"

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)

  const message = searchParams.get("message")
  const code = searchParams.get("code")

  if (!validateCode(code)) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    )
  }

  if (!validateMessage(message)) {
    return NextResponse.json(
      { error: "Invalid Message" },
      { status: 400 }
    )
  }

  try {
    const params = await parseMessage(message!)

    if (!params.isValid) {
      return NextResponse.json({
        message: "I apologize but I can only help with restaurant queries. What type of restaurant are you looking for?",
        restaurants: []
      })
    }

    let restaurants: any[] = []

    try {
      restaurants = await searchRestaurants(params)
    } catch (err) {
      console.error("[api.execute] Restaurant search failed:", err)

      return NextResponse.json({
        message: "Sorry, I couldn't search for restaurants right now. Please try again shortly.",
        restaurants: [],
      })
    }

    if (restaurants.length > 0) {
      return NextResponse.json({
        message: "Here are some restaurants I found:",
        restaurants
      })
    } else {
      return NextResponse.json({
        message: "Sorry, I didn't find any restaurants for this query. Please try a different type or place.",
        restaurants: []
      })
    }

  } catch (error) {
    return NextResponse.json({
      message: "Sorry, I couldn't understand this request. Could you rephrase it?",
      restaurants: [],
    })
  }
}