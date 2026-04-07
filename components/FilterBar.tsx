'use client'

import { Filter, MapPin, Leaf, Sun, Wallet, Clock, Users, RotateCcw } from 'lucide-react'
import { useFilters } from '@/app/context/FilterContext'
import { Badge } from '@/components/ui/badge'

const filters = [
  {
    id: 'province' as const,
    label: '省份',
    icon: MapPin,
    options: ['全部', '广东', '广西', '贵州', '山东', '辽宁'],
  },
  {
    id: 'theme' as const,
    label: '主题',
    icon: Leaf,
    options: ['全部', '美食', '历史', '海滨', '山水', '都市'],
  },
  {
    id: 'season' as const,
    label: '季节',
    icon: Sun,
    options: ['全部', '春季', '夏季', '秋季', '冬季', '全年'],
  },
  {
    id: 'budget' as const,
    label: '预算',
    icon: Wallet,
    options: ['全部', '¥300以下', '¥300-500', '¥500-800', '¥800以上'],
  },
  {
    id: 'days' as const,
    label: '天数',
    icon: Clock,
    options: ['全部', '2天', '3天', '4天', '5天'],
  },
  {
    id: 'audience' as const,
    label: '人群',
    icon: Users,
    options: ['全部', '亲子', '情侣', '朋友', '独行'],
  },
]

export function FilterBar() {
  const { filters: activeFilters, setFilter, resetFilters, isFilterActive, filteredData } = useFilters()

  const handleFilterChange = (filterId: keyof typeof activeFilters, value: string) => {
    setFilter(filterId, value)
  }

  // 统计筛选结果数量
  const totalResults = filteredData.hotels.length + filteredData.attractions.length + filteredData.restaurants.length

  return (
    <section className="sticky top-16 z-40 bg-white border-b shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">筛选条件</span>
            {isFilterActive && (
              <Badge variant="secondary" className="text-xs">
                已筛选 {totalResults} 个结果
              </Badge>
            )}
          </div>
          {isFilterActive && (
            <button
              onClick={resetFilters}
              className="flex items-center gap-1 text-xs text-orange-600 hover:text-orange-700 transition-colors"
            >
              <RotateCcw className="h-3 w-3" />
              重置筛选
            </button>
          )}
        </div>
        
        <div className="flex flex-wrap gap-4">
          {filters.map((filter) => {
            const Icon = filter.icon
            const isActive = activeFilters[filter.id] !== '全部'
            return (
              <div key={filter.id} className="flex items-center gap-2">
                <Icon className={`h-4 w-4 ${isActive ? 'text-orange-500' : 'text-gray-400'}`} />
                <select
                  value={activeFilters[filter.id]}
                  onChange={(e) => handleFilterChange(filter.id, e.target.value)}
                  className={`text-sm border rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-colors ${
                    isActive 
                      ? 'bg-orange-50 border-orange-300 text-orange-700' 
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}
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

        {/* 筛选结果统计 */}
        {isFilterActive && (
          <div className="mt-3 pt-3 border-t flex gap-4 text-xs text-gray-600">
            <span>酒店: <strong className="text-orange-600">{filteredData.hotels.length}</strong> 家</span>
            <span>景点: <strong className="text-orange-600">{filteredData.attractions.length}</strong> 个</span>
            <span>餐厅: <strong className="text-orange-600">{filteredData.restaurants.length}</strong> 家</span>
          </div>
        )}
      </div>
    </section>
  )
}
