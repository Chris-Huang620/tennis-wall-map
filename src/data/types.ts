export interface Store {
  id: string
  name: string
  address: string
  neighborhood: string
  shortReview: string
  ratings: {
    surface: number     // 1–5: wall surface quality & bounce consistency
    facilities: number  // 1–5: parking, lighting, amenities
    vibe: number        // 1–5: overall environment & atmosphere
  }
  hasLights: boolean
  parking: 'free' | 'paid' | 'street' | 'none'
  wallCount: number
  isFree: boolean
  photo: string
  mapNumber: number
  lat?: number
  lng?: number
  mapCoords?: { x: number; y: number }  // manual override; takes precedence over lat/lng
  isChain?: boolean
  region?: string
}