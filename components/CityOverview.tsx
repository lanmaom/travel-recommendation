'use client'

import { MapPin, Calendar, Wallet, Clock, Star } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

interface City {
  name: string
  province: string
  level: string
  tags: string[]
  best_season: string
  recommended_days: string
  budget_per_day: string
  theme: string
}

interface CityOverviewProps {
  city: City
}

export function CityOverview({ city }: CityOverviewProps) {
  const stats = [
    { icon: MapPin, label: '位置', value: city.province },
    { icon: Star, label: '级别', value: city.level },
    { icon: Calendar, label: '最佳季节', value: city.best_season },
    { icon: Clock, label: '建议天数', value: city.recommended_days },
    { icon: Wallet, label: '人均预算', value: city.budget_per_day },
  ]

  return (
    <section className="py-8 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.label} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4 flex flex-col items-center text-center">
                  <Icon className="h-6 w-6 text-orange-500 mb-2" />
                  <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
                  <p className="text-sm font-semibold text-gray-900">{stat.value}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
        
        <div className="mt-6 flex flex-wrap gap-2 justify-center">
          {city.tags.map((tag) => (
            <span
              key={tag}
              className="px-4 py-2 bg-white rounded-full text-sm font-medium text-gray-700 shadow-sm border hover:shadow-md transition-shadow cursor-pointer"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
