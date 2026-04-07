'use client'

import { useEffect, useRef, useState } from 'react'
import { MapPin, Navigation, Utensils, Bed, Camera, Info } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { City, Attraction, Hotel, Restaurant, Route } from '@/app/data/types'

interface MapSectionProps {
  city: City
  attractions: Attraction[]
  hotels: Hotel[]
  restaurants: Restaurant[]
  routes: Route[]
}

// 地点坐标数据（简化版，实际应使用真实经纬度）
const locationCoordinates: Record<string, { x: number; y: number; type: string }> = {
  // 景点
  '广州塔（小蛮腰）': { x: 70, y: 60, type: 'attraction' },
  '陈家祠': { x: 30, y: 40, type: 'attraction' },
  '沙面岛': { x: 25, y: 55, type: 'attraction' },
  '北京路步行街': { x: 45, y: 35, type: 'attraction' },
  '上下九步行街': { x: 20, y: 50, type: 'attraction' },
  '越秀公园': { x: 40, y: 25, type: 'attraction' },
  '珠江夜游': { x: 60, y: 55, type: 'attraction' },
  '南越王墓博物馆': { x: 38, y: 28, type: 'attraction' },
  '花城广场': { x: 65, y: 55, type: 'attraction' },
  '白云山': { x: 50, y: 15, type: 'attraction' },
  // 餐厅
  '点都德（聚福楼店）': { x: 42, y: 38, type: 'restaurant' },
  '陶陶居酒家（第十甫店）': { x: 22, y: 48, type: 'restaurant' },
  '银记肠粉店（上九路店）': { x: 18, y: 52, type: 'restaurant' },
  '陈添记鱼皮（十五甫三巷店）': { x: 20, y: 48, type: 'restaurant' },
  '广州酒家（文昌总店）': { x: 24, y: 46, type: 'restaurant' },
  '南信牛奶甜品专家': { x: 21, y: 51, type: 'restaurant' },
  '炳胜品味（海印总店）': { x: 55, y: 45, type: 'restaurant' },
  '达扬原味炖品（文明路店）': { x: 48, y: 32, type: 'restaurant' },
  '莲香楼（第十甫店）': { x: 23, y: 49, type: 'restaurant' },
  '文记壹心鸡': { x: 26, y: 47, type: 'restaurant' },
  // 酒店
  '全季酒店(广州北京路步行街店)': { x: 44, y: 36, type: 'hotel' },
  '汉庭酒店(广州天河体育中心店)': { x: 58, y: 40, type: 'hotel' },
  '7天酒店(广州上下九步行街店)': { x: 19, y: 53, type: 'hotel' },
  '亚朵酒店(广州珠江新城店)': { x: 68, y: 58, type: 'hotel' },
  '如家精选(广州塔店)': { x: 72, y: 62, type: 'hotel' },
  '维也纳酒店(广州南站店)': { x: 15, y: 80, type: 'hotel' },
  '桔子酒店(广州沙面店)': { x: 27, y: 56, type: 'hotel' },
  '锦江之星(广州火车站店)': { x: 35, y: 20, type: 'hotel' },
  '麗枫酒店(广州琶洲会展中心店)': { x: 75, y: 55, type: 'hotel' },
  '速8酒店(广州陈家祠店)': { x: 32, y: 42, type: 'hotel' },
}

// 路线节点
const routePaths: Record<string, string[]> = {
  '美食文化线': ['上下九步行街', '北京路步行街', '沙面岛', '珠江夜游'],
  '历史人文线': ['陈家祠', '越秀公园', '南越王墓博物馆', '沙面岛'],
  '现代都市线': ['广州塔（小蛮腰）', '花城广场', '珠江夜游'],
}

export function MapSection({ city, attractions, hotels, restaurants, routes }: MapSectionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [selectedRoute, setSelectedRoute] = useState<string>('美食文化线')
  const [hoveredLocation, setHoveredLocation] = useState<string | null>(null)
  const [showLabels, setShowLabels] = useState(true)

  // 绘制手绘风格地图
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // 设置画布大小
    canvas.width = canvas.offsetWidth * 2
    canvas.height = canvas.offsetHeight * 2
    ctx.scale(2, 2)

    const width = canvas.offsetWidth
    const height = canvas.offsetHeight

    // 清空画布
    ctx.clearRect(0, 0, width, height)

    // 绘制背景
    ctx.fillStyle = '#fefce8'
    ctx.fillRect(0, 0, width, height)

    // 绘制手绘风格网格
    ctx.strokeStyle = '#fde68a'
    ctx.lineWidth = 0.5
    ctx.setLineDash([5, 5])
    
    for (let i = 0; i < width; i += 40) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, height)
      ctx.stroke()
    }
    for (let i = 0; i < height; i += 40) {
      ctx.beginPath()
      ctx.moveTo(0, i)
      ctx.lineTo(width, i)
      ctx.stroke()
    }
    ctx.setLineDash([])

    // 绘制珠江（曲线）
    ctx.strokeStyle = '#60a5fa'
    ctx.lineWidth = 8
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(width * 0.1, height * 0.7)
    ctx.quadraticCurveTo(width * 0.3, height * 0.6, width * 0.5, height * 0.65)
    ctx.quadraticCurveTo(width * 0.7, height * 0.7, width * 0.9, height * 0.55)
    ctx.stroke()

    // 绘制路线
    const pathNodes = routePaths[selectedRoute] || []
    if (pathNodes.length > 1) {
      ctx.strokeStyle = routes.find(r => r.name === selectedRoute)?.color || '#f97316'
      ctx.lineWidth = 4
      ctx.setLineDash([8, 4])
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      
      ctx.beginPath()
      pathNodes.forEach((nodeName, index) => {
        const coord = locationCoordinates[nodeName]
        if (coord) {
          const x = (coord.x / 100) * width
          const y = (coord.y / 100) * height
          if (index === 0) {
            ctx.moveTo(x, y)
          } else {
            // 添加一些随机偏移，模拟手绘效果
            const offsetX = (Math.random() - 0.5) * 4
            const offsetY = (Math.random() - 0.5) * 4
            ctx.lineTo(x + offsetX, y + offsetY)
          }
        }
      })
      ctx.stroke()
      ctx.setLineDash([])

      // 绘制路线箭头
      pathNodes.forEach((nodeName, index) => {
        if (index < pathNodes.length - 1) {
          const coord1 = locationCoordinates[nodeName]
          const coord2 = locationCoordinates[pathNodes[index + 1]]
          if (coord1 && coord2) {
            const x1 = (coord1.x / 100) * width
            const y1 = (coord1.y / 100) * height
            const x2 = (coord2.x / 100) * width
            const y2 = (coord2.y / 100) * height
            
            // 绘制序号
            const midX = (x1 + x2) / 2
            const midY = (y1 + y2) / 2
            ctx.fillStyle = routes.find(r => r.name === selectedRoute)?.color || '#f97316'
            ctx.beginPath()
            ctx.arc(midX, midY, 10, 0, Math.PI * 2)
            ctx.fill()
            ctx.fillStyle = 'white'
            ctx.font = 'bold 10px sans-serif'
            ctx.textAlign = 'center'
            ctx.textBaseline = 'middle'
            ctx.fillText(String(index + 1), midX, midY)
          }
        }
      })
    }

    // 绘制地点标记
    Object.entries(locationCoordinates).forEach(([name, coord]) => {
      const x = (coord.x / 100) * width
      const y = (coord.y / 100) * height
      const isHovered = hoveredLocation === name
      const isInRoute = pathNodes.includes(name)

      // 绘制标记点
      ctx.beginPath()
      ctx.arc(x, y, isHovered ? 10 : 6, 0, Math.PI * 2)
      
      if (coord.type === 'attraction') {
        ctx.fillStyle = isInRoute ? '#f97316' : '#3b82f6'
      } else if (coord.type === 'restaurant') {
        ctx.fillStyle = isInRoute ? '#f97316' : '#ef4444'
      } else {
        ctx.fillStyle = isInRoute ? '#f97316' : '#10b981'
      }
      ctx.fill()
      
      // 绘制边框
      ctx.strokeStyle = 'white'
      ctx.lineWidth = 2
      ctx.stroke()

      // 绘制标签
      if (showLabels || isHovered || isInRoute) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)'
        ctx.font = isHovered ? 'bold 12px sans-serif' : '10px sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(name.split('（')[0], x, y - 12)
      }
    })

    // 绘制图例
    const legendY = height - 80
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)'
    ctx.fillRect(10, legendY, 140, 70)
    ctx.strokeStyle = '#e5e7eb'
    ctx.lineWidth = 1
    ctx.strokeRect(10, legendY, 140, 70)

    const legendItems = [
      { color: '#3b82f6', label: '景点' },
      { color: '#ef4444', label: '餐厅' },
      { color: '#10b981', label: '酒店' },
    ]
    legendItems.forEach((item, index) => {
      const y = legendY + 20 + index * 20
      ctx.beginPath()
      ctx.arc(25, y, 5, 0, Math.PI * 2)
      ctx.fillStyle = item.color
      ctx.fill()
      ctx.fillStyle = '#374151'
      ctx.font = '11px sans-serif'
      ctx.textAlign = 'left'
      ctx.fillText(item.label, 38, y + 3)
    })
  }, [selectedRoute, hoveredLocation, showLabels, routes])

  const getLocationIcon = (type: string) => {
    switch (type) {
      case 'attraction': return <Camera className="h-4 w-4 text-blue-500" />
      case 'restaurant': return <Utensils className="h-4 w-4 text-red-500" />
      case 'hotel': return <Bed className="h-4 w-4 text-green-500" />
      default: return <MapPin className="h-4 w-4 text-gray-500" />
    }
  }

  return (
    <section className="py-12 bg-gradient-to-b from-orange-50 to-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-3 mb-6">
          <Navigation className="h-6 w-6 text-orange-500" />
          <h2 className="text-2xl font-bold text-gray-900">路线地图</h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* 地图画布 */}
          <Card className="lg:col-span-2 overflow-hidden">
            <CardContent className="p-0">
              <div className="relative">
                <canvas
                  ref={canvasRef}
                  className="w-full h-[400px] cursor-crosshair"
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect()
                    const x = ((e.clientX - rect.left) / rect.width) * 100
                    const y = ((e.clientY - rect.top) / rect.height) * 100
                    
                    // 查找最近的地点
                    let closest: string | null = null
                    let minDist = Infinity
                    
                    Object.entries(locationCoordinates).forEach(([name, coord]) => {
                      const dist = Math.sqrt(Math.pow(coord.x - x, 2) + Math.pow(coord.y - y, 2))
                      if (dist < 5 && dist < minDist) {
                        minDist = dist
                        closest = name
                      }
                    })
                    
                    setHoveredLocation(closest)
                  }}
                  onMouseLeave={() => setHoveredLocation(null)}
                />
                
                {/* 悬浮信息 */}
                {hoveredLocation && (
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg border">
                    <div className="flex items-center gap-2">
                      {getLocationIcon(locationCoordinates[hoveredLocation]?.type || '')}
                      <span className="font-medium text-sm">{hoveredLocation}</span>
                    </div>
                  </div>
                )}

                {/* 控制按钮 */}
                <div className="absolute bottom-4 right-4 flex gap-2">
                  <button
                    onClick={() => setShowLabels(!showLabels)}
                    className="bg-white/90 backdrop-blur-sm p-2 rounded-lg shadow hover:bg-white transition-colors"
                    title="切换标签显示"
                  >
                    <Info className="h-4 w-4 text-gray-600" />
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 路线选择 */}
          <div className="space-y-4">
            <Tabs value={selectedRoute} onValueChange={setSelectedRoute}>
              <TabsList className="grid w-full grid-cols-1">
                {routes.map((route) => (
                  <TabsTrigger 
                    key={route.id} 
                    value={route.name}
                    className="justify-start text-left"
                    style={{ 
                      borderLeft: `4px solid ${route.color}`,
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: route.color }}
                      />
                      <span>{route.name}</span>
                    </div>
                  </TabsTrigger>
                ))}
              </TabsList>

              {routes.map((route) => (
                <TabsContent key={route.id} value={route.name}>
                  <Card>
                    <CardContent className="p-4">
                      <div 
                        className="w-full h-2 rounded-full mb-4"
                        style={{ backgroundColor: route.color }}
                      />
                      <p className="text-sm text-gray-600 mb-4">{route.description}</p>
                      
                      <div className="space-y-3">
                        <div>
                          <h4 className="text-sm font-semibold text-gray-900 mb-2">途径景点</h4>
                          <div className="flex flex-wrap gap-2">
                            {route.attractions.map((attr, i) => (
                              <Badge key={i} variant="secondary" className="text-xs">
                                {i + 1}. {attr}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="text-sm font-semibold text-gray-900 mb-2">推荐餐厅</h4>
                          <div className="flex flex-wrap gap-2">
                            {route.restaurants.map((rest, i) => (
                              <Badge key={i} variant="outline" className="text-xs">
                                {rest}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="pt-3 border-t">
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <span>适合人群:</span>
                            <span>{route.target_audience}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>

            {/* 高德地图链接 */}
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                    <Navigation className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">在地图中打开</h4>
                    <p className="text-xs text-gray-600">使用高德地图导航完整路线</p>
                  </div>
                  <a 
                    href={`https://ditu.amap.com/search?query=${encodeURIComponent(city.name + selectedRoute)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    打开
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
