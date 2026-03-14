export function validateCode(code: string | null | undefined): boolean {
  if (!code) return false
  return code === "pioneerdevai"
}

export function validateMessage(message: string | null): boolean {
  if (!message) return false
  if (message.trim().length === 0) return false
  return true
}