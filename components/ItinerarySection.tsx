'use client'

import { useState } from 'react'
import { Clock, MapPin, Wallet, Backpack, Sun, Moon, Sunrise } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface Activity {
  name: string
  type: 'attraction' | 'restaurant' | 'hotel' | 'transport'
  description: string
  duration: string
}

interface DayPlan {
  day: number
  morning: Activity
  afternoon: Activity
  evening: Activity
  transport_tips: string
  estimated_cost: string
  packing_list: string[]
}

interface ItinerarySectionProps {
  itineraries: Record<number, { days: number; day_plans: DayPlan[] }>
}

const typeColors: Record<string, string> = {
  attraction: 'bg-blue-100 text-blue-700',
  restaurant: 'bg-orange-100 text-orange-700',
  hotel: 'bg-green-100 text-green-700',
  transport: 'bg-gray-100 text-gray-700',
}

const typeLabels: Record<string, string> = {
  attraction: '景点',
  restaurant: '餐饮',
  hotel: '住宿',
  transport: '交通',
}

export function ItinerarySection({ itineraries }: ItinerarySectionProps) {
  const [activeDays, setActiveDays] = useState(2)
  const itinerary = itineraries[activeDays]

  if (!itinerary) return null

  return (
    <section className="py-12 bg-gradient-to-b from-white to-orange-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">行程规划</h3>
          <p className="text-gray-600">根据你的时间，选择最适合的游玩方案</p>
        </div>

        <Tabs value={String(activeDays)} onValueChange={(v) => setActiveDays(Number(v))}>
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="2">2天精华游</TabsTrigger>
            <TabsTrigger value="3">3天深度游</TabsTrigger>
          </TabsList>

          <TabsContent value={String(activeDays)}>
            <div className="space-y-6">
              {itinerary.day_plans.map((dayPlan) => (
                <Card key={dayPlan.day} className="overflow-hidden">
                  <CardContent className="p-0">
                    {/* 日期标题 */}
                    <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-4">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xl font-bold">Day {dayPlan.day}</h4>
                        <div className="flex items-center gap-2 text-sm">
                          <Wallet className="h-4 w-4" />
                          <span>预估: {dayPlan.estimated_cost}</span>
                        </div>
                      </div>
                    </div>

                    {/* 行程内容 */}
                    <div className="p-6">
                      <div className="grid md:grid-cols-3 gap-6">
                        {/* 上午 */}
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-orange-600">
                            <Sunrise className="h-5 w-5" />
                            <span className="font-semibold">上午</span>
                          </div>
                          <ActivityCard activity={dayPlan.morning} />
                        </div>

                        {/* 下午 */}
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-blue-600">
                            <Sun className="h-5 w-5" />
                            <span className="font-semibold">下午</span>
                          </div>
                          <ActivityCard activity={dayPlan.afternoon} />
                        </div>

                        {/* 晚上 */}
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-purple-600">
                            <Moon className="h-5 w-5" />
                            <span className="font-semibold">晚上</span>
                          </div>
                          <ActivityCard activity={dayPlan.evening} />
                        </div>
                      </div>

                      {/* 交通贴士和携带物品 */}
                      <div className="mt-6 pt-6 border-t grid md:grid-cols-2 gap-4">
                        <div className="flex items-start gap-2">
                          <MapPin className="h-4 w-4 text-gray-400 mt-1" />
                          <div>
                            <span className="text-sm font-medium text-gray-700">交通贴士:</span>
                            <p className="text-sm text-gray-600">{dayPlan.transport_tips}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <Backpack className="h-4 w-4 text-gray-400 mt-1" />
                          <div>
                            <span className="text-sm font-medium text-gray-700">推荐携带:</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {dayPlan.packing_list.map((item, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs">
                                  {item}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}

function ActivityCard({ activity }: { activity: Activity }) {
  return (
    <div className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
      <Badge className={`mb-2 ${typeColors[activity.type]}`}>
        {typeLabels[activity.type]}
      </Badge>
      <h5 className="font-semibold text-gray-900 mb-1">{activity.name}</h5>
      <p className="text-sm text-gray-600 mb-2">{activity.description}</p>
      <div className="flex items-center gap-1 text-xs text-gray-400">
        <Clock className="h-3 w-3" />
        <span>{activity.duration}</span>
      </div>
    </div>
  )
}
