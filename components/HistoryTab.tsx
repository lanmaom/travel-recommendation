'use client'

import { useState } from 'react'
import { Calendar, ChevronRight, MapPin, Eye } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'

// 历史推荐数据
const historicalRecommendations = [
  {
    id: '1',
    date: '2026-04-07',
    city: '广州',
    province: '广东',
    theme: '美食',
    image: 'https://picsum.photos/seed/guangzhou/400/300',
    summary: '食在广州，味在西关。探索粤菜发源地，品尝正宗早茶。',
    views: 1234,
  },
  {
    id: '2',
    date: '2026-04-06',
    city: '成都',
    province: '四川',
    theme: '美食',
    image: 'https://picsum.photos/seed/chengdu/400/300',
    summary: '天府之国，麻辣诱惑。火锅、串串、川菜，一次吃个够。',
    views: 2156,
  },
  {
    id: '3',
    date: '2026-04-05',
    city: '西安',
    province: '陕西',
    theme: '历史',
    image: 'https://picsum.photos/seed/xian/400/300',
    summary: '十三朝古都，兵马俑、大雁塔、古城墙，穿越千年历史。',
    views: 1890,
  },
  {
    id: '4',
    date: '2026-04-04',
    city: '杭州',
    province: '浙江',
    theme: '山水',
    image: 'https://picsum.photos/seed/hangzhou/400/300',
    summary: '上有天堂，下有苏杭。西湖美景，龙井茶香，诗意江南。',
    views: 2341,
  },
  {
    id: '5',
    date: '2026-04-03',
    city: '厦门',
    province: '福建',
    theme: '海滨',
    image: 'https://picsum.photos/seed/xiamen/400/300',
    summary: '海上花园，鼓浪屿风情。文艺小资，海鲜美食，慢生活。',
    views: 1678,
  },
]

export function HistoryTab() {
  const [selectedRecommendation, setSelectedRecommendation] = useState<string | null>(null)

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    const month = date.getMonth() + 1
    const day = date.getDate()
    const weekDay = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][date.getDay()]
    return { month, day, weekDay }
  }

  const themeColors: Record<string, string> = {
    '美食': 'bg-orange-100 text-orange-700',
    '历史': 'bg-amber-100 text-amber-700',
    '山水': 'bg-emerald-100 text-emerald-700',
    '海滨': 'bg-blue-100 text-blue-700',
    '都市': 'bg-purple-100 text-purple-700',
  }

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Calendar className="h-6 w-6 text-orange-500" />
            <h2 className="text-2xl font-bold text-gray-900">历史推荐</h2>
          </div>
          <button className="flex items-center gap-1 text-sm text-orange-600 hover:text-orange-700 transition-colors">
            查看全部
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <ScrollArea className="w-full whitespace-nowrap">
          <div className="flex gap-4 pb-4">
            {historicalRecommendations.map((rec) => {
              const { month, day, weekDay } = formatDate(rec.date)
              return (
                <Card 
                  key={rec.id}
                  className={`flex-shrink-0 w-72 cursor-pointer transition-all duration-300 hover:shadow-lg ${
                    selectedRecommendation === rec.id ? 'ring-2 ring-orange-500' : ''
                  }`}
                  onClick={() => setSelectedRecommendation(rec.id)}
                >
                  <div className="relative h-40 overflow-hidden rounded-t-lg">
                    <img 
                      src={rec.image} 
                      alt={rec.city}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1 text-center">
                      <div className="text-lg font-bold text-orange-600">{day}</div>
                      <div className="text-xs text-gray-600">{month}月</div>
                    </div>
                    <Badge className={`absolute top-3 right-3 ${themeColors[rec.theme] || 'bg-gray-100'}`}>
                      {rec.theme}
                    </Badge>
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-1 text-sm text-gray-500 mb-2">
                      <MapPin className="h-3 w-3" />
                      {rec.province}·{rec.city}
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{rec.city}·{rec.theme}之旅</h3>
                    <p className="text-sm text-gray-600 line-clamp-2 mb-3">{rec.summary}</p>
                    <div className="flex items-center gap-1 text-xs text-gray-400">
                      <Eye className="h-3 w-3" />
                      {rec.views.toLocaleString()} 次浏览
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>

        {/* 数据统计 */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">128</div>
            <div className="text-sm text-gray-600">累计推荐城市</div>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">2.5万</div>
            <div className="text-sm text-gray-600">总浏览量</div>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-green-600">34</div>
            <div className="text-sm text-gray-600">覆盖省份</div>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">15万</div>
            <div className="text-sm text-gray-600">收藏次数</div>
          </div>
        </div>
      </div>
    </section>
  )
}
