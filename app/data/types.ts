// 数据类型定义

export interface City {
  id: string
  name: string
  province: string
  level: string
  tags: string[]
  slogan: string
  best_season: string
  recommended_days: string
  budget_per_day: string
  theme: string
  description: string
  image?: string
  coordinates?: {
    lng: number
    lat: number
  }
}

export interface Hotel {
  id: string
  name: string
  category: string
  price_range: string
  price_min: number
  price_max: number
  district: string
  highlights: string
  rating: number
  distance_to_metro: string
  has_breakfast: boolean
  image?: string
  coordinates?: {
    lng: number
    lat: number
  }
}

export interface Attraction {
  id: string
  name: string
  type: string
  ticket_price: string
  price_value: number
  duration: string
  open_time: string
  rating: number
  description: string
  transport: string
  suitable_for: string
  physical_level: string
  image?: string
  coordinates?: {
    lng: number
    lat: number
  }
}

export interface Restaurant {
  id: string
  name: string
  cuisine: string
  avg_price: string
  price_value: number
  signature_dishes: string
  open_time: string
  rating: number
  district: string
  description: string
  meal_type: string
  need_queue: string
  image?: string
  coordinates?: {
    lng: number
    lat: number
  }
}

export interface Route {
  id: string
  name: string
  theme: string
  target_audience: string
  attractions: string[]
  restaurants: string[]
  description: string
  color: string
  path?: {
    lng: number
    lat: number
  }[]
}

export interface DayPlan {
  day: number
  morning: Activity
  afternoon: Activity
  evening: Activity
  transport_tips: string
  estimated_cost: string
  packing_list: string[]
}

export interface Activity {
  name: string
  type: 'attraction' | 'restaurant' | 'hotel'
  description: string
  duration: string
}

export interface Itinerary {
  days: number
  day_plans: DayPlan[]
}

export interface TravelData {
  city: City
  hotels: Hotel[]
  attractions: Attraction[]
  restaurants: Restaurant[]
  routes: Route[]
  itineraries: Record<number, Itinerary>
}

// 筛选条件类型
export interface FilterState {
  province: string
  theme: string
  season: string
  budget: string
  days: string
  audience: string
}

// 历史推荐类型
export interface HistoricalRecommendation {
  id: string
  date: string
  city: City
  theme: string
  image: string
  summary: string
}
