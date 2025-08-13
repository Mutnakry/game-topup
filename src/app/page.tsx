import { Facebook, MessageCircle, Phone } from "lucide-react"
import Link from "next/link"
import Carousel from "@/components/carousel"
import FloatingNotifications from "@/components/floating-notifications"

export default function HomePage() {
  const newGames = [
    {
      name: "Mobile Legends Bang Bang",
      image: "/placeholder.svg?height=120&width=120",
    },
    {
      name: "Hotpot",
      image: "/placeholder.svg?height=120&width=120",
    },
    {
      name: "My Land",
      image: "/placeholder.svg?height=120&width=120",
    },
    {
      name: "Lucky Verse",
      image: "/placeholder.svg?height=120&width=120",
    },
  ]

  const allGames = [
    {
      name: "Mobile Legends Bang Bang",
      image: "/placeholder.svg?height=80&width=80",
    },
    {
      name: "Hotpot",
      image: "/placeholder.svg?height=80&width=80",
    },
    {
      name: "My Land",
      image: "/placeholder.svg?height=80&width=80",
    },
    {
      name: "Lucky Verse",
      image: "/placeholder.svg?height=80&width=80",
    },
    {
      name: "3 Kingdoms Arena",
      image: "/placeholder.svg?height=80&width=80",
    },
    {
      name: "Private",
      image: "/placeholder.svg?height=80&width=80",
    },
  ]

  const hotGames = [
    {
      name: "Mobile Legends Bang Bang",
      image: "/placeholder.svg?height=120&width=120",
    },
    {
      name: "Magic Chess GoGo",
      image: "/placeholder.svg?height=120&width=120",
    },
    {
      name: "3 Kingdoms Arena",
      image: "/placeholder.svg?height=120&width=120",
    },
  ]

  const promotionalBanners = [
    {
      id: "banner-1",
      content: (
        <div className="bg-gradient-to-r from-red-600 to-red-500 p-8 text-white relative overflow-hidden min-h-[300px] flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold mb-2">ទិញហ្គេម</div>
            <div className="text-lg mb-2">តាមរយៈ eMoney App</div>
            <div className="text-8xl font-black mb-4">50%</div>
            <div className="text-xl font-bold">បញ្ចុះតម្លៃ</div>
            <div className="text-sm">គ្រប់ហ្គេមទាំងអស់</div>
          </div>
          <div className="absolute bottom-4 left-8">
            <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center mb-2">
              <div className="w-12 h-12 bg-white rounded grid grid-cols-3 gap-1 p-1">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="bg-black rounded-sm"></div>
                ))}
              </div>
            </div>
            <div className="text-xs">eMoney</div>
          </div>
          <div className="absolute bottom-4 right-8">
            <div className="w-20 h-16 bg-white/20 rounded-lg flex items-center justify-center mb-2">
              <div className="text-center">
                <div className="text-sm font-bold">បញ្ចុះតម្លៃ</div>
                <div className="text-xs">គ្រប់ហ្គេមទាំងអស់</div>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "banner-2",
      content: (
        <div className="bg-gradient-to-r from-purple-600 to-purple-500 p-8 text-white relative overflow-hidden min-h-[300px] flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold mb-2">Special Offer</div>
            <div className="text-lg mb-2">Limited Time Only</div>
            <div className="text-8xl font-black mb-4">30%</div>
            <div className="text-xl font-bold">Discount</div>
            <div className="text-sm">On All Games</div>
          </div>
        </div>
      ),
    },
    {
      id: "banner-3",
      content: (
        <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-8 text-white relative overflow-hidden min-h-[300px] flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold mb-2">New Games</div>
            <div className="text-lg mb-2">Available Now</div>
            <div className="text-6xl font-black mb-4">FREE</div>
            <div className="text-xl font-bold">Bonus Credits</div>
            <div className="text-sm">For New Players</div>
          </div>
        </div>
      ),
    },
    {
      id: "banner-4",
      content: (
        <div className="bg-gradient-to-r from-green-600 to-green-500 p-8 text-white relative overflow-hidden min-h-[300px] flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold mb-2">Weekend Sale</div>
            <div className="text-lg mb-2">This Weekend Only</div>
            <div className="text-8xl font-black mb-4">25%</div>
            <div className="text-xl font-bold">Off</div>
            <div className="text-sm">All Top-ups</div>
          </div>
        </div>
      ),
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-red-600 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-white rounded-full flex items-center justify-center">
              <span className="text-red-600 font-bold text-xs sm:text-sm">MG</span>
            </div>
            <span className="text-white font-bold text-lg sm:text-xl">MetGame</span>
          </Link>
          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              href="/topup"
              className="text-white hover:text-pink-200 transition-colors font-medium text-sm sm:text-base"
            >
              Top-Up
            </Link>
            <div className="flex items-center gap-1 sm:gap-2">
              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-white rounded-full flex items-center justify-center">
                <span className="text-red-600 font-bold text-xs">M</span>
              </div>
              <div className="hidden sm:flex items-center gap-1">
                <span className="text-white font-semibold text-sm">money</span>
                <span className="text-white text-xs">easy and safe</span>
              </div>
              <span className="text-white font-semibold text-xs sm:hidden">money</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 bg-pink-50">
        {/* Promotional Banner */}
        <div className="max-w-7xl mx-auto px-2 sm:px-4 py-4 sm:py-6">
          <Carousel
            items={promotionalBanners.map((banner) => ({
              ...banner,
              content: (
                <div className="bg-gradient-to-r from-red-600 to-red-500 p-4 sm:p-8 text-white relative overflow-hidden min-h-[200px] sm:min-h-[300px] flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-lg sm:text-2xl font-bold mb-1 sm:mb-2">ទិញហ្គេម</div>
                    <div className="text-sm sm:text-lg mb-1 sm:mb-2">តាមរយៈ eMoney App</div>
                    <div className="text-4xl sm:text-8xl font-black mb-2 sm:mb-4">50%</div>
                    <div className="text-base sm:text-xl font-bold">បញ្ចុះតម្លៃ</div>
                    <div className="text-xs sm:text-sm">គ្រប់ហ្គេមទាំងអស់</div>
                  </div>
                  <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-8">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/20 rounded-lg flex items-center justify-center mb-1 sm:mb-2">
                      <div className="w-8 h-8 sm:w-12 sm:h-12 bg-white rounded grid grid-cols-3 gap-1 p-1">
                        {[...Array(9)].map((_, i) => (
                          <div key={i} className="bg-black rounded-sm"></div>
                        ))}
                      </div>
                    </div>
                    <div className="text-xs">eMoney</div>
                  </div>
                  <div className="absolute bottom-2 sm:bottom-4 right-2 sm:right-8">
                    <div className="w-16 h-12 sm:w-20 sm:h-16 bg-white/20 rounded-lg flex items-center justify-center mb-1 sm:mb-2">
                      <div className="text-center">
                        <div className="text-xs sm:text-sm font-bold">បញ្ចុះតម្លៃ</div>
                        <div className="text-xs">គ្រប់ហ្គេមទាំងអស់</div>
                      </div>
                    </div>
                  </div>
                </div>
              ),
            }))}
            autoScrollInterval={4000}
            showDots={true}
            showArrows={true}
          />
        </div>

        {/* NEW GAME Section */}
        <div className="max-w-7xl mx-auto px-2 sm:px-4 py-6 sm:py-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-red-600 text-center mb-6 sm:mb-8">NEW GAME</h2>
          <Carousel
            items={[
              {
                id: "new-games-1",
                content: (
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 px-2 sm:px-4">
                    {newGames.slice(0, 4).map((game, index) => (
                      <Link key={index} href="/topup" className="group">
                        <div className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-sm hover:shadow-md transition-shadow">
                          <div className="aspect-square bg-gradient-to-br from-purple-400 to-pink-400 rounded-lg sm:rounded-xl mb-3 sm:mb-4 overflow-hidden">
                            <img
                              src={game.image || "/placeholder.svg"}
                              alt={game.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                            />
                          </div>
                          <h3 className="text-red-600 font-semibold text-center text-xs sm:text-sm leading-tight">
                            {game.name}
                          </h3>
                        </div>
                      </Link>
                    ))}
                  </div>
                ),
              },
              {
                id: "new-games-2",
                content: (
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 px-2 sm:px-4">
                    {[...newGames, ...newGames].slice(4, 8).map((game, index) => (
                      <Link key={index} href="/topup" className="group">
                        <div className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-sm hover:shadow-md transition-shadow">
                          <div className="aspect-square bg-gradient-to-br from-blue-400 to-green-400 rounded-lg sm:rounded-xl mb-3 sm:mb-4 overflow-hidden">
                            <img
                              src={game.image || "/placeholder.svg"}
                              alt={game.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                            />
                          </div>
                          <h3 className="text-red-600 font-semibold text-center text-xs sm:text-sm leading-tight">
                            {game.name}
                          </h3>
                        </div>
                      </Link>
                    ))}
                  </div>
                ),
              },
            ]}
            autoScrollInterval={6000}
            showDots={true}
            showArrows={false}
            className="bg-transparent"
          />
        </div>

        {/* ALL GAME Section */}
        <div className="bg-red-400 py-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center">ALL GAME</h2>
        </div>

        <div className="max-w-7xl mx-auto px-2 sm:px-4 py-6 sm:py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {allGames.map((game, index) => (
              <Link key={index} href="/topup" className="group">
                <div className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 shadow-sm hover:shadow-md transition-shadow flex items-center gap-3 sm:gap-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={game.image || "/placeholder.svg"}
                      alt={game.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <h3 className="text-red-600 font-semibold text-sm sm:text-base leading-tight">{game.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* HOT GAME Section */}
        <div className="max-w-7xl mx-auto px-2 sm:px-4 py-6 sm:py-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-red-600 text-center mb-6 sm:mb-8">HOT GAME</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {hotGames.map((game, index) => (
              <Link key={index} href="/topup" className="group">
                <div className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-sm hover:shadow-md transition-shadow">
                  <div className="aspect-square bg-gradient-to-br from-purple-400 to-pink-400 rounded-lg sm:rounded-xl mb-3 sm:mb-4 overflow-hidden">
                    <img
                      src={game.image || "/placeholder.svg"}
                      alt={game.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <h3 className="text-red-600 font-semibold text-center text-sm sm:text-base">{game.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      {/* Footer Logos */}
      <div className="bg-pink-50 py-6 sm:py-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-red-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xs">MG</span>
            </div>
            <span className="text-red-600 font-bold text-lg sm:text-xl">MetGame</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-red-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xs">M</span>
            </div>
            <span className="text-red-600 font-semibold text-sm sm:text-base">money</span>
            <span className="text-red-600 text-xs">easy and safe</span>
          </div>
        </div>
      </div>

      {/* Address */}
      <div className="bg-pink-50 px-4 py-4 text-center">
        <p className="text-red-500 text-xs sm:text-sm leading-relaxed">
          Building #234, 15F, Royal K Plaza, Mao Tse Tung Blvd, Sangkat Tuol Svay Prey2, Khan Chamkamon, Phnom Penh,
          Cambodia
        </p>
      </div>

      {/* Footer */}
      <footer className="bg-red-600 px-4 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-4">
            <div className="flex items-center gap-2 text-white text-center">
              <Facebook className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
              <span className="text-xs sm:text-sm break-all">https://web.facebook.com/MetGames</span>
            </div>
            <div className="flex items-center gap-2 text-white text-center">
              <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
              <span className="text-xs sm:text-sm break-all">https://t.me/metgame_net</span>
            </div>
            <div className="flex items-center gap-2 text-white text-center">
              <Phone className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
              <span className="text-xs sm:text-sm">Hotline: 023 686 8688</span>
            </div>
          </div>

          <div className="text-center text-white text-xs mb-4 leading-relaxed px-2">
            All content present on this website is explicitly prohibited from being employed in any manner pertaining to
            AI asset generation, machine learning or cryptocurrency initiatives
          </div>

          <div className="text-center text-white text-xs sm:text-sm">Copyright 2025 ©. All rights reserved</div>
        </div>
      </footer>

      {/* Floating Notification Button */}
      <FloatingNotifications />
    </div>
  )
}
