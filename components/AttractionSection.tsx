'use client'

import { useState } from 'react'
import { Star, Clock, MapPin, Ticket, Users } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { Attraction } from '@/app/data/types'
import { getAttractionImage } from '@/app/data/images'

interface AttractionSectionProps {
  attractions: Attraction[]
}

const typeFilters = ['全部', '地标', '历史', '自然', '购物', '美食街']
const levelColors: Record<string, string> = {
  '轻松': 'bg-green-100 text-green-700',
  '中等': 'bg-yellow-100 text-yellow-700',
  '较高': 'bg-red-100 text-red-700',
}

export function AttractionSection({ attractions }: AttractionSectionProps) {
  const [activeFilter, setActiveFilter] = useState('全部')
  
  const filteredAttractions = activeFilter === '全部' 
    ? attractions 
    : attractions.filter(a => a.type === activeFilter)

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">景点推荐</h3>
            <p className="text-gray-600">{attractions.length}个必打卡景点，玩转广州</p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {typeFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  activeFilter === filter
                    ? 'bg-blue-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredAttractions.map((attraction) => (
            <Card key={attraction.id} className="hover:shadow-lg transition-shadow overflow-hidden">
              <CardContent className="p-0">
                <div className="relative h-40 overflow-hidden">
                  <img 
                    src={attraction.image || getAttractionImage(attraction.id)}
                    alt={attraction.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full px-2 py-0.5">
                    <div className="flex items-center gap-1 text-orange-500">
                      <Star className="h-3 w-3 fill-current" />
                      <span className="text-xs font-medium">{attraction.rating}</span>
                    </div>
                  </div>
                  <div className="absolute bottom-2 left-2">
                    <Badge className="bg-black/50 text-white border-0">{attraction.type}</Badge>
                  </div>
                </div>
                
                <div className="p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">{attraction.name}</h4>
                  
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className={`text-xs ${levelColors[attraction.physical_level]}`}>
                      {attraction.physical_level}
                    </Badge>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{attraction.description}</p>
                  
                  <div className="space-y-1 text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <Ticket className="h-3 w-3" />
                      <span>{attraction.ticket_price}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{attraction.duration} · {attraction.open_time}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      <span className="line-clamp-1">{attraction.transport}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      <span>适合: {attraction.suitable_for}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
