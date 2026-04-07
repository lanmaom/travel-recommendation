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
import { 
  guangzhouCity, 
  guangzhouHotels, 
  guangzhouAttractions, 
  guangzhouRestaurants,
  guangzhouRoutes,
  guangzhouItineraries
} from './data/guangzhou'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      <Header />
      <CityHero city={guangzhouCity} />
      <FilterBar />
      <CityOverview city={guangzhouCity} />
      <RouteTabs routes={guangzhouRoutes} />
      <ItinerarySection itineraries={guangzhouItineraries} />
      <HotelSection hotels={guangzhouHotels} />
      <AttractionSection attractions={guangzhouAttractions} />
      <RestaurantSection restaurants={guangzhouRestaurants} />
      <TransportGuide />
      <Footer />
    </main>
  )
}
