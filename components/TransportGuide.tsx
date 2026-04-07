'use client'

import { Train, Bus, Car, Plane, CreditCard, AlertCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function TransportGuide() {
  const transportInfo = [
    {
      icon: Train,
      title: '地铁出行',
      color: 'text-blue-500',
      bgColor: 'bg-blue-50',
      items: [
        '广州地铁覆盖主要景点，1/2/3/6号线最常用',
        '运营时间: 06:00-23:30',
        '票价: 2-15元，按里程计费',
        '建议购买羊城通或使用支付宝乘车码',
      ],
    },
    {
      icon: Bus,
      title: '公交系统',
      color: 'text-green-500',
      bgColor: 'bg-green-50',
      items: [
        '公交线路密集，覆盖全城',
        '票价: 2元（空调车）',
        '支持羊城通/支付宝/微信乘车码',
        '高峰期较拥堵，建议避开',
      ],
    },
    {
      icon: Car,
      title: '打车/网约车',
      color: 'text-orange-500',
      bgColor: 'bg-orange-50',
      items: [
        '出租车起步价: 12元/3公里',
        '网约车推荐: 滴滴、高德打车',
        '景点间打车约15-40元',
        '高峰期建议提前预约',
      ],
    },
    {
      icon: Plane,
      title: '机场/高铁',
      color: 'text-purple-500',
      bgColor: 'bg-purple-50',
      items: [
        '白云机场→市区: 地铁3号线约45分钟',
        '广州南站→市区: 地铁2号线约30分钟',
        '机场大巴: 25-35元，多条线路',
        '打车到市区约100-150元',
      ],
    },
  ]

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">交通指南</h3>
          <p className="text-gray-600">广州出行攻略，让你的旅程更顺畅</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {transportInfo.map((info) => {
            const Icon = info.icon
            return (
              <Card key={info.title} className="hover:shadow-md transition-shadow">
                <CardHeader className={`${info.bgColor} rounded-t-lg`}>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Icon className={`h-5 w-5 ${info.color}`} />
                    <span>{info.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <ul className="space-y-2">
                    {info.items.map((item, idx) => (
                      <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                        <span className="text-gray-300 mt-1.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* 支付提示 */}
        <Card className="mt-6 bg-gradient-to-r from-orange-50 to-yellow-50 border-orange-200">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <CreditCard className="h-5 w-5 text-orange-500 mt-0.5" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">支付小贴士</h4>
                <p className="text-sm text-gray-600">
                  广州公共交通支持多种支付方式：羊城通实体卡（9.5折优惠）、支付宝乘车码、微信乘车码、银联云闪付。
                  建议提前在支付宝搜索"广州地铁乘车码"开通，无需押金，即开即用。
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
