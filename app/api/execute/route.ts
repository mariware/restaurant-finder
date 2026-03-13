import { NextRequest, NextResponse } from "next/server"
import { validateCode, validateMessage } from "@/lib/validation"
import { parseMessage } from "@/lib/parser"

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
    if (params.isValid) {
      return NextResponse.json({
        message: JSON.stringify(params)
      })
    } else {
      return NextResponse.json({
        message: "Please provide a valid restaurant query."
      })
    }

  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    )
  }
}