import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseKey)

// 类型定义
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
  description?: string
  image_url?: string
  created_at?: string
}

export interface Hotel {
  id: string
  city_id: string
  name: string
  category: string
  price_range: string
  price_min: number
  price_max: number
  district: string
  highlights: string
  rating: number
  booking_url?: string
  distance_to_metro?: string
  has_breakfast: boolean
  image_url?: string
}

export interface Attraction {
  id: string
  city_id: string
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
  image_url?: string
}

export interface Restaurant {
  id: string
  city_id: string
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
  image_url?: string
}

export interface Route {
  id: string
  city_id: string
  name: string
  theme: string
  target_audience: string
  attractions: string[]
  restaurants: string[]
  description: string
  color: string
}

export interface Itinerary {
  id: string
  city_id: string
  days: number
  day_plans: DayPlan[]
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
  type: 'attraction' | 'restaurant' | 'hotel' | 'transport'
  description: string
  duration: string
}
