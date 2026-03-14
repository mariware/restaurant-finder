import { parseMessage } from "@/lib/parser"

describe("parseMessage", () => {

  beforeEach(() => {
    jest.resetAllMocks()

    process.env.OPENROUTER_API_KEY = "test-key"
    process.env.OPENROUTER_API_MODEL = "test-model"
  })

  test("throws if API key is missing", async () => {
    delete process.env.OPENROUTER_API_KEY

    await expect(parseMessage("pizza near me"))
      .rejects
      .toThrow("Missing required env variables")
  })

  test("throws if API model is missing", async () => {
    delete process.env.OPENROUTER_API_MODEL

    await expect(parseMessage("pizza near me"))
      .rejects
      .toThrow("Missing required env variables")
  })

  test("throws if LLM request fails", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 500,
      statusText: "Server Error",
    } as any)

    await expect(parseMessage("pizza"))
      .rejects
      .toThrow("LLM request failed.")
  })

  test("throws if JSON is invalid", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        choices: [
          {
            message: {
              content: "this is not json"
            }
          }
        ]
      })
    } as any)

    await expect(parseMessage("pizza"))
      .rejects
      .toThrow("Invalid JSON returned by LLM.")
  })

  test("parses valid response", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        choices: [
          {
            message: {
              content: `
Here is the result:

{
  "isValid": true,
  "query": "pizza",
  "location": "New York",
  "price": 2
}
`
            }
          }
        ]
      })
    } as any)

    const result = await parseMessage("pizza in New York")

    expect(result).toEqual({
      isValid: true,
      query: "pizza",
      location: "New York",
      price: 2
    })
  })

})