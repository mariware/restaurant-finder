import { SearchParams } from "@/types/search"
import { z } from "zod"

const nullableToUndefined = <T extends z.ZodTypeAny>(schema: T) => schema.nullable().transform(val => val ?? undefined)

export const SearchParamsSchema = z.object({
  isValid: z.boolean(),
  query: nullableToUndefined(z.string()).optional(),
  location: nullableToUndefined(z.string()).optional(),
  price: nullableToUndefined(z.number().min(1).max(4)).optional(),
  open_now: nullableToUndefined(z.boolean()).optional()
})

export async function parseMessage(message: string): Promise<SearchParams> {
  const prompt = `Extract restaurant search fields from the user sentence below.
Reply with **only** a JSON object:

{
  "isValid": boolean,
  "query": <food/place keywords>,
  "location": <city/area or "">,
  "price": 1 | 2 | 3 | 4,
  "open_now": boolean
}

Rules
- isValid = false if the request is NOT about restaurants, food, or dining.
- Price map: 1 = cheap, 2 = moderate, 3 = expensive, 4 = very expensive.
- Omit any key that is not mentioned.
- Omit the key if the value is missing instead of using null.

Sentence: "${message}"
`

  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.OPENROUTER_API_MODEL,
      messages: [{ role: "user", content: prompt }],
    }),
  })

  if (!res.ok) {
    console.error("[PARSER] HTTP error:", res.status, res.statusText)
    throw new Error("LLM request failed.")
  }

  const data = await res.json()
  const rawContent = data.choices[0].message.content
  console.log("[parseMessage] Raw LLM response:", rawContent)

  const parsed = JSON.parse(rawContent)
  console.log("[parseMessage] JSON.parse result:", parsed)

  const validated = SearchParamsSchema.parse(parsed)
  console.log("[parseMessage] Final validated object:", validated)

  return validated
}