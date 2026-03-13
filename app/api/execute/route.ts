import { NextRequest, NextResponse } from "next/server"
import { validateCode, validateMessage } from "@/lib/validation"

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
      { error: "Invalid message" },
      { status: 400 }
    )
  }

  try {
    return NextResponse.json({
      message: "API working!",
      userQuery: message
    })
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}