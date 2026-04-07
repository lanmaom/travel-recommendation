'use client'

import { useState } from 'react'
import { Star, MapPin, Coffee, Train } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'
import type { Hotel } from '@/app/data/types'
import { getHotelImage } from '@/app/data/images'

interface HotelSectionProps {
  hotels: Hotel[]
}

const filters = [
  { id: 'all', label: '全部' },
  { id: '精品连锁', label: '精品连锁' },
  { id: '经济型', label: '经济型' },
]

export function HotelSection({ hotels }: HotelSectionProps) {
  const [activeFilter, setActiveFilter] = useState('all')
  
  const filteredHotels = activeFilter === 'all' 
    ? hotels 
    : hotels.filter(h => h.category === activeFilter)

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">酒店推荐</h3>
            <p className="text-gray-600">精选{hotels.length}家优质酒店，满足不同预算需求</p>
          </div>
          
          <div className="flex gap-2">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeFilter === filter.id
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <ScrollArea className="w-full whitespace-nowrap">
          <div className="flex gap-4 pb-4">
            {filteredHotels.map((hotel) => (
              <Card key={hotel.id} className="w-[300px] flex-shrink-0 hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="relative rounded-lg h-32 mb-4 overflow-hidden">
                    <img 
                      src={hotel.image || getHotelImage(hotel.id)} 
                      alt={hotel.name}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full px-2 py-0.5">
                      <div className="flex items-center gap-1 text-orange-500">
                        <Star className="h-3 w-3 fill-current" />
                        <span className="text-xs font-medium">{hotel.rating}</span>
                      </div>
                    </div>
                  </div>
                  
                  <h4 className="font-semibold text-gray-900 line-clamp-1 mb-2">{hotel.name}</h4>
                  
                  <div className="flex items-center gap-1 text-sm text-gray-500 mb-2">
                    <MapPin className="h-3 w-3" />
                    <span>{hotel.district}</span>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{hotel.highlights}</p>
                  
                  <div className="flex items-center gap-3 mb-3">
                    {hotel.has_breakfast && (
                      <div className="flex items-center gap-1 text-xs text-green-600">
                        <Coffee className="h-3 w-3" />
                        <span>含早</span>
                      </div>
                    )}
                    {hotel.distance_to_metro && (
                      <div className="flex items-center gap-1 text-xs text-blue-600">
                        <Train className="h-3 w-3" />
                        <span>近地铁</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary">{hotel.category}</Badge>
                    <span className="text-lg font-bold text-orange-600">{hotel.price_range}<span className="text-sm font-normal text-gray-500">/晚</span></span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>
    </section>
  )
}
