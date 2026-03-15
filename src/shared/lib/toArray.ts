export function toArray<T>(data: unknown): T[] {
  if (Array.isArray(data)) return data as T[]
  if (data && typeof data === 'object') {
    const obj = data as Record<string, unknown>
    const arrKey = Object.keys(obj).find((k) => Array.isArray(obj[k]))
    if (arrKey) return obj[arrKey] as T[]
    for (const k of Object.keys(obj)) {
      const val = obj[k]
      if (val && typeof val === 'object' && !Array.isArray(val)) {
        const inner = val as Record<string, unknown>
        const innerKey = Object.keys(inner).find((k2) => Array.isArray(inner[k2]))
        if (innerKey) return inner[innerKey] as T[]
      }
    }
  }
  return []
}
