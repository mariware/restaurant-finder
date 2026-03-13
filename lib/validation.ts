export function validateCode(code: string | null) {
  return code === "pioneerdevai"
}

export function validateMessage(message: string | null) {
  if (!message) return false
  if (message.trim().length === 0) return false
  return true
}