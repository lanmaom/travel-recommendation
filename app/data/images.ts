// 图片资源映射
// 使用 picsum.photos 作为占位图，后续可替换为真实图片

export const cityImages: Record<string, string> = {
  guangzhou: 'https://picsum.photos/seed/guangzhou-city/800/400',
}

export const hotelImages: Record<string, string> = {
  'hotel-1': 'https://picsum.photos/seed/hotel-quanji/400/300',
  'hotel-2': 'https://picsum.photos/seed/hotel-hanting/400/300',
  'hotel-3': 'https://picsum.photos/seed/hotel-7days/400/300',
  'hotel-4': 'https://picsum.photos/seed/hotel-atour/400/300',
  'hotel-5': 'https://picsum.photos/seed/hotel-rujia/400/300',
  'hotel-6': 'https://picsum.photos/seed/hotel-vienna/400/300',
  'hotel-7': 'https://picsum.photos/seed/hotel-orange/400/300',
  'hotel-8': 'https://picsum.photos/seed/hotel-jinjiang/400/300',
  'hotel-9': 'https://picsum.photos/seed/hotel-lavande/400/300',
  'hotel-10': 'https://picsum.photos/seed/hotel-super8/400/300',
}

export const attractionImages: Record<string, string> = {
  'attr-1': 'https://picsum.photos/seed/canton-tower/400/300',
  'attr-2': 'https://picsum.photos/seed/chen-clan/400/300',
  'attr-3': 'https://picsum.photos/seed/shamian/400/300',
  'attr-4': 'https://picsum.photos/seed/beijing-road/400/300',
  'attr-5': 'https://picsum.photos/seed/shangxiajiu/400/300',
  'attr-6': 'https://picsum.photos/seed/yuexiu-park/400/300',
  'attr-7': 'https://picsum.photos/seed/pearl-river/400/300',
  'attr-8': 'https://picsum.photos/seed/nanyue-king/400/300',
  'attr-9': 'https://picsum.photos/seed/huacheng-square/400/300',
  'attr-10': 'https://picsum.photos/seed/baiyun-mountain/400/300',
}

export const restaurantImages: Record<string, string> = {
  'rest-1': 'https://picsum.photos/seed/diandude/400/300',
  'rest-2': 'https://picsum.photos/seed/taotaoju/400/300',
  'rest-3': 'https://picsum.photos/seed/yinji/400/300',
  'rest-4': 'https://picsum.photos/seed/chentianji/400/300',
  'rest-5': 'https://picsum.photos/seed/guangzhou-jiujia/400/300',
  'rest-6': 'https://picsum.photos/seed/nanxin/400/300',
  'rest-7': 'https://picsum.photos/seed/bingsheng/400/300',
  'rest-8': 'https://picsum.photos/seed/dayang/400/300',
  'rest-9': 'https://picsum.photos/seed/lianxianglou/400/300',
  'rest-10': 'https://picsum.photos/seed/wenji/400/300',
}

// 获取图片的辅助函数
export function getCityImage(cityId: string): string {
  return cityImages[cityId] || 'https://picsum.photos/seed/city/800/400'
}

export function getHotelImage(hotelId: string): string {
  return hotelImages[hotelId] || 'https://picsum.photos/seed/hotel/400/300'
}

export function getAttractionImage(attractionId: string): string {
  return attractionImages[attractionId] || 'https://picsum.photos/seed/attraction/400/300'
}

export function getRestaurantImage(restaurantId: string): string {
  return restaurantImages[restaurantId] || 'https://picsum.photos/seed/restaurant/400/300'
}
