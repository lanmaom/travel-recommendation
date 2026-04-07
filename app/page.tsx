'use client'

import { useEffect } from 'react'
import { Header } from '@/components/Header'
import { CityHero } from '@/components/CityHero'
import { FilterBar } from '@/components/FilterBar'
import { CityOverview } from '@/components/CityOverview'
import { RouteTabs } from '@/components/RouteTabs'
import { ItinerarySection } from '@/components/ItinerarySection'
import { HotelSection } from '@/components/HotelSection'
import { AttractionSection } from '@/components/AttractionSection'
import { RestaurantSection } from '@/components/RestaurantSection'
import { TransportGuide } from '@/components/TransportGuide'
import { Footer } from '@/components/Footer'
import { HistoryTab } from '@/components/HistoryTab'
import { MapSection } from '@/components/MapSection'
import { useFilters } from '@/app/context/FilterContext'
import { 
  guangzhouCity, 
  guangzhouHotels, 
  guangzhouAttractions, 
  guangzhouRestaurants,
  guangzhouRoutes,
  guangzhouItineraries
} from './data/guangzhou'

export default function Home() {
  const { setSourceData, filteredData } = useFilters()

  useEffect(() => {
    // 初始化数据源
    setSourceData({
      city: guangzhouCity,
      hotels: guangzhouHotels,
      attractions: guangzhouAttractions,
      restaurants: guangzhouRestaurants,
      routes: guangzhouRoutes,
      itineraries: guangzhouItineraries,
    })
  }, [setSourceData])

  return (
    <main className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      <Header />
      <CityHero city={guangzhouCity} />
      <FilterBar />
      <CityOverview city={guangzhouCity} />
      <MapSection 
        city={guangzhouCity}
        attractions={guangzhouAttractions}
        hotels={guangzhouHotels}
        restaurants={guangzhouRestaurants}
        routes={guangzhouRoutes}
      />
      <RouteTabs routes={guangzhouRoutes} />
      <ItinerarySection itineraries={guangzhouItineraries} />
      <HotelSection hotels={filteredData.hotels.length > 0 ? filteredData.hotels : guangzhouHotels} />
      <AttractionSection attractions={filteredData.attractions.length > 0 ? filteredData.attractions : guangzhouAttractions} />
      <RestaurantSection restaurants={filteredData.restaurants.length > 0 ? filteredData.restaurants : guangzhouRestaurants} />
      <HistoryTab />
      <TransportGuide />
      <Footer />
    </main>
  )
}
