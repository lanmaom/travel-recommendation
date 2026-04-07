'use client'

import { useState } from 'react'
import { Filter, MapPin, Leaf, Sun, Wallet, Clock, Users } from 'lucide-react'

const filters = [
  {
    id: 'province',
    label: '省份',
    icon: MapPin,
    options: ['全部', '广东', '广西', '贵州', '山东', '辽宁'],
  },
  {
    id: 'theme',
    label: '主题',
    icon: Leaf,
    options: ['全部', '美食', '历史', '海滨', '山水', '都市'],
  },
  {
    id: 'season',
    label: '季节',
    icon: Sun,
    options: ['全部', '春季', '夏季', '秋季', '冬季', '全年'],
  },
  {
    id: 'budget',
    label: '预算',
    icon: Wallet,
    options: ['全部', '¥300以下', '¥300-500', '¥500-800', '¥800以上'],
  },
  {
    id: 'days',
    label: '天数',
    icon: Clock,
    options: ['全部', '2天', '3天', '4天', '5天'],
  },
  {
    id: 'audience',
    label: '人群',
    icon: Users,
    options: ['全部', '亲子', '情侣', '朋友', '独行'],
  },
]

export function FilterBar() {
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({
    province: '广东',
    theme: '全部',
    season: '全部',
    budget: '全部',
    days: '全部',
    audience: '全部',
  })

  const handleFilterChange = (filterId: string, value: string) => {
    setActiveFilters(prev => ({ ...prev, [filterId]: value }))
  }

  return (
    <section className="sticky top-16 z-40 bg-white border-b shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-2 mb-3">
          <Filter className="h-4 w-4 text-gray-500" />
          <span className="text-sm font-medium text-gray-700">筛选条件</span>
        </div>
        
        <div className="flex flex-wrap gap-4">
          {filters.map((filter) => {
            const Icon = filter.icon
            return (
              <div key={filter.id} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-gray-400" />
                <select
                  value={activeFilters[filter.id]}
                  onChange={(e) => handleFilterChange(filter.id, e.target.value)}
                  className="text-sm border rounded-lg px-3 py-1.5 bg-gray-50 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  {filter.options.map((option) => (
                    <option key={option} value={option}>
                      {filter.label === '省份' && option !== '全部' ? option + '省' : option}
                    </option>
                  ))}
                </select>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
