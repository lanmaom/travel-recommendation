'use client'

import { MapPin, Mail, Heart } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* 品牌 */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-6 w-6 text-orange-500" />
              <span className="text-xl font-bold text-white">每日旅游推荐</span>
            </div>
            <p className="text-sm text-gray-400">
              每天为你推荐一个值得去的城市，精选酒店、景点、美食，让你的旅行更简单。
            </p>
          </div>

          {/* 快速链接 */}
          <div>
            <h4 className="text-white font-semibold mb-4">快速链接</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-orange-400 transition-colors">今日推荐</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">历史推荐</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">城市列表</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">关于我们</a></li>
            </ul>
          </div>

          {/* 数据来源 */}
          <div>
            <h4 className="text-white font-semibold mb-4">数据来源</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                携程旅行
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                大众点评
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-pink-500 rounded-full"></span>
                小红书
              </li>
            </ul>
          </div>

          {/* 联系我们 */}
          <div>
            <h4 className="text-white font-semibold mb-4">联系我们</h4>
            <div className="space-y-3 text-sm">
              <a href="mailto:hello@traveldaily.com" className="flex items-center gap-2 hover:text-orange-400 transition-colors">
                <Mail className="h-4 w-4" />
                <span>hello@traveldaily.com</span>
              </a>
              <a href="https://github.com/lanmaom/travel-recommendation" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-orange-400 transition-colors">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                <span>GitHub 开源项目</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © 2026 每日旅游推荐. All rights reserved.
          </p>
          <p className="text-sm text-gray-500 flex items-center gap-1">
            Made with <Heart className="h-4 w-4 text-red-500 fill-current" /> in Guangzhou
          </p>
        </div>
      </div>
    </footer>
  )
}
