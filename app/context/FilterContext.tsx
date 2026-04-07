'use client'

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { FilterState, TravelData, Hotel, Attraction, Restaurant } from '@/app/data/types'

interface FilterContextType {
  filters: FilterState
  setFilter: (key: keyof FilterState, value: string) => void
  resetFilters: () => void
  filteredData: {
    hotels: Hotel[]
    attractions: Attraction[]
    restaurants: Restaurant[]
  }
  setSourceData: (data: TravelData) => void
  isFilterActive: boolean
}

const defaultFilters: FilterState = {
  province: '全部',
  theme: '全部',
  season: '全部',
  budget: '全部',
  days: '全部',
  audience: '全部',
}

const FilterContext = createContext<FilterContextType | undefined>(undefined)

export function FilterProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<FilterState>(defaultFilters)
  const [sourceData, setSourceData] = useState<TravelData | null>(null)

  const setFilter = useCallback((key: keyof FilterState, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }, [])

  const resetFilters = useCallback(() => {
    setFilters(defaultFilters)
  }, [])

  const setSourceDataCallback = useCallback((data: TravelData) => {
    setSourceData(data)
  }, [])

  // 筛选逻辑
  const filteredData = (() => {
    if (!sourceData) {
      return { hotels: [], attractions: [], restaurants: [] }
    }

    let hotels = [...sourceData.hotels]
    let attractions = [...sourceData.attractions]
    let restaurants = [...sourceData.restaurants]

    // 省份筛选
    if (filters.province !== '全部') {
      const provinceKey = filters.province.replace('省', '').replace('市', '')
      // 酒店按区域筛选
      hotels = hotels.filter(h => {
        const districtMap: Record<string, string[]> = {
          '广东': ['越秀区', '荔湾区', '天河区', '海珠区', '番禺区'],
        }
        return districtMap[provinceKey]?.some(d => h.district.includes(d)) ?? true
      })
    }

    // 主题筛选
    if (filters.theme !== '全部') {
      const themeMap: Record<string, string[]> = {
        '美食': ['美食街', '粤菜', '早茶', '小吃', '甜品'],
        '历史': ['历史'],
        '都市': ['地标', '购物'],
        '山水': ['自然'],
      }
      
      // 景点按类型筛选
      attractions = attractions.filter(a => {
        const types = themeMap[filters.theme]
        return types?.some(t => a.type.includes(t)) ?? true
      })
      
      // 餐厅按菜系筛选
      restaurants = restaurants.filter(r => {
        if (filters.theme === '美食') {
          return true // 美食主题显示所有餐厅
        }
        return false
      })
    }

    // 预算筛选
    if (filters.budget !== '全部') {
      const budgetRanges: Record<string, [number, number]> = {
        '¥300以下': [0, 300],
        '¥300-500': [300, 500],
        '¥500-800': [500, 800],
        '¥800以上': [800, 99999],
      }
      const [min, max] = budgetRanges[filters.budget] || [0, 99999]
      
      hotels = hotels.filter(h => h.price_min >= min && h.price_min <= max)
      restaurants = restaurants.filter(r => r.price_value >= min && r.price_value <= max)
      attractions = attractions.filter(a => a.price_value >= min && a.price_value <= max)
    }

    // 人群筛选
    if (filters.audience !== '全部') {
      attractions = attractions.filter(a => {
        const audienceMap: Record<string, string[]> = {
          '亲子': ['亲子', '家庭', '文化爱好者'],
          '情侣': ['情侣'],
          '朋友': ['朋友', '吃货'],
          '独行': ['独行'],
        }
        const audiences = audienceMap[filters.audience] || []
        return audiences.some(aud => a.suitable_for.includes(aud))
      })
    }

    // 季节筛选（影响景点推荐）
    if (filters.season !== '全部' && filters.season !== '全年') {
      // 根据季节调整景点排序
      const seasonAttractions: Record<string, string[]> = {
        '春季': ['越秀公园', '白云山'],
        '夏季': ['珠江夜游', '沙面岛'],
        '秋季': ['白云山', '越秀公园'],
        '冬季': ['陈家祠', '南越王墓博物馆'],
      }
      const priority = seasonAttractions[filters.season] || []
      attractions.sort((a, b) => {
        const aIndex = priority.indexOf(a.name)
        const bIndex = priority.indexOf(b.name)
        if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex
        if (aIndex !== -1) return -1
        if (bIndex !== -1) return 1
        return 0
      })
    }

    return { hotels, attractions, restaurants }
  })()

  const isFilterActive = Object.values(filters).some(v => v !== '全部')

  return (
    <FilterContext.Provider
      value={{
        filters,
        setFilter,
        resetFilters,
        filteredData,
        setSourceData: setSourceDataCallback,
        isFilterActive,
      }}
    >
      {children}
    </FilterContext.Provider>
  )
}

export function useFilters() {
  const context = useContext(FilterContext)
  if (context === undefined) {
    throw new Error('useFilters must be used within a FilterProvider')
  }
  return context
}
