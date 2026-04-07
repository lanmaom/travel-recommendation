'use client'

import { useState } from 'react'
import { Utensils, Landmark, Building2, MapPin, Navigation } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface Route {
  id: string
  name: string
  theme: string
  target_audience: string
  attractions: string[]
  restaurants: string[]
  description: string
  color: string
}

interface RouteTabsProps {
  routes: Route[]
}

const themeIcons: Record<string, React.ElementType> = {
  '美食': Utensils,
  '历史': Landmark,
  '都市': Building2,
}

export function RouteTabs({ routes }: RouteTabsProps) {
  const [activeRoute, setActiveRoute] = useState(routes[0].id)

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">精选主题路线</h3>
          <p className="text-gray-600">3条精心规划路线，带你深度游广州</p>
        </div>

        <Tabs value={activeRoute} onValueChange={setActiveRoute} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            {routes.map((route) => {
              const Icon = themeIcons[route.theme] || MapPin
              return (
                <TabsTrigger
                  key={route.id}
                  value={route.id}
                  className="flex items-center gap-2 data-[state=active]:bg-white"
                >
                  <Icon className="h-4 w-4" style={{ color: route.color }} />
                  <span className="hidden sm:inline">{route.name}</span>
                </TabsTrigger>
              )
            })}
          </TabsList>

          {routes.map((route) => (
            <TabsContent key={route.id} value={route.id}>
              <Card className="overflow-hidden">
                <CardContent className="p-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* 路线信息 */}
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div
                          className="w-12 h-12 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: `${route.color}20` }}
                        >
                          <Navigation className="h-6 w-6" style={{ color: route.color }} />
                        </div>
                        <div>
                          <h4 className="text-xl font-bold">{route.name}</h4>
                          <p className="text-sm text-gray-500">适合: {route.target_audience}</p>
                        </div>
                      </div>
                      
                      <p className="text-gray-700 mb-6">{route.description}</p>
                      
                      <div className="space-y-4">
                        <div>
                          <h5 className="font-semibold text-gray-900 mb-2">核心景点</h5>
                          <div className="flex flex-wrap gap-2">
                            {route.attractions.map((attr, idx) => (
                              <Badge key={idx} variant="outline" className="bg-gray-50">
                                {idx + 1}. {attr}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h5 className="font-semibold text-gray-900 mb-2">推荐餐厅</h5>
                          <div className="flex flex-wrap gap-2">
                            {route.restaurants.map((rest, idx) => (
                              <Badge key={idx} variant="secondary">
                                {rest}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* 地图占位 */}
                    <div className="bg-gray-100 rounded-lg flex items-center justify-center min-h-[300px]">
                      <div className="text-center text-gray-400">
                        <MapPin className="h-12 w-12 mx-auto mb-2" />
                        <p>路线地图</p>
                        <p className="text-sm">（高德地图API接入中）</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
