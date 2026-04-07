'use client'

import { useState } from 'react'
import { Star, MapPin, Clock, Utensils, Users, AlertCircle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { Restaurant } from '@/app/data/types'
import { getRestaurantImage } from '@/app/data/images'

interface RestaurantSectionProps {
  restaurants: Restaurant[]
}

const cuisineFilters = ['全部', '粤菜/早茶', '小吃', '甜品', '火锅']

export function RestaurantSection({ restaurants }: RestaurantSectionProps) {
  const [activeFilter, setActiveFilter] = useState('全部')
  
  const filteredRestaurants = activeFilter === '全部' 
    ? restaurants 
    : restaurants.filter(r => r.cuisine.includes(activeFilter.replace('/早茶', '')))

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">美食推荐</h3>
            <p className="text-gray-600">{restaurants.length}家精选餐厅，吃遍地道广州味</p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {cuisineFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  activeFilter === filter
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredRestaurants.map((restaurant) => (
            <Card key={restaurant.id} className="hover:shadow-lg transition-shadow overflow-hidden">
              <CardContent className="p-0">
                <div className="relative h-40 overflow-hidden">
                  <img 
                    src={restaurant.image || getRestaurantImage(restaurant.id)}
                    alt={restaurant.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full px-2 py-0.5">
                    <div className="flex items-center gap-1 text-orange-500">
                      <Star className="h-3 w-3 fill-current" />
                      <span className="text-xs font-medium">{restaurant.rating}</span>
                    </div>
                  </div>
                  <div className="absolute bottom-2 left-2">
                    <Badge className="bg-orange-500 text-white border-0">{restaurant.cuisine}</Badge>
                  </div>
                </div>
                
                <div className="p-4">
                  <h4 className="font-semibold text-gray-900 line-clamp-1 mb-2">{restaurant.name}</h4>
                  
                  <div className="flex items-center gap-2 mb-2">
                    {restaurant.need_queue !== '否' && (
                      <Badge variant="secondary" className="text-xs bg-red-50 text-red-600">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        热门
                      </Badge>
                    )}
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-2 line-clamp-2">{restaurant.description}</p>
                  
                  <div className="text-xs text-gray-500 mb-3">
                    <span className="font-medium">招牌:</span> {restaurant.signature_dishes}
                  </div>
                  
                  <div className="space-y-1 text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <Utensils className="h-3 w-3" />
                      <span>{restaurant.avg_price}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{restaurant.open_time}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      <span>{restaurant.district}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      <span>适合: {restaurant.meal_type}</span>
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
