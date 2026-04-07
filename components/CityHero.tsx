'use client'

import { MapPin, Clock, Wallet } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

interface City {
  name: string
  province: string
  tags: string[]
  slogan: string
  best_season: string
  budget_per_day: string
  description?: string
}

interface CityHeroProps {
  city: City
}

export function CityHero({ city }: CityHeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 text-white">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=1920')] bg-cover bg-center opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      
      <div className="container relative mx-auto px-4 py-16 sm:py-24">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="h-5 w-5" />
            <span className="text-lg opacity-90">{city.province}</span>
          </div>
          
          <h2 className="text-5xl sm:text-7xl font-bold mb-4 tracking-tight">
            {city.name}
          </h2>
          
          <p className="text-2xl sm:text-3xl font-light mb-6 opacity-95">
            {city.slogan}
          </p>
          
          <p className="text-lg opacity-80 mb-8 max-w-2xl">
            {city.description}
          </p>
          
          <div className="flex flex-wrap gap-2 mb-8">
            {city.tags.map((tag) => (
              <Badge 
                key={tag} 
                variant="secondary" 
                className="bg-white/20 text-white border-white/30 hover:bg-white/30"
              >
                {tag}
              </Badge>
            ))}
          </div>
          
          <div className="flex flex-wrap gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 opacity-70" />
              <span>最佳季节: {city.best_season}</span>
            </div>
            <div className="flex items-center gap-2">
              <Wallet className="h-4 w-4 opacity-70" />
              <span>人均预算: {city.budget_per_day}/天</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
