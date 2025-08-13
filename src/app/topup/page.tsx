"use client"

import { useState } from "react"
import { Facebook, MessageCircle, Phone, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function TopupPage() {
  const [selectedGame, setSelectedGame] = useState("")
  const [userId, setUserId] = useState("")
  const [zoneId, setZoneId] = useState("")
  const [selectedPackage, setSelectedPackage] = useState("")
  const [selectedPayment, setSelectedPayment] = useState("")
  const [email, setEmail] = useState("")
  const [mobile, setMobile] = useState("")
  const [referralCode, setReferralCode] = useState("")

  const games = [
    { id: "mobile-legends", name: "Mobile Legends", requiresZone: true, image: "/placeholder.svg?height=80&width=80" },
    { id: "free-fire", name: "Free Fire", requiresZone: false, image: "/placeholder.svg?height=80&width=80" },
    { id: "pubg-mobile", name: "PUBG Mobile", requiresZone: true, image: "/placeholder.svg?height=80&width=80" },
    { id: "genshin-impact", name: "Genshin Impact", requiresZone: true, image: "/placeholder.svg?height=80&width=80" },
    {
      id: "cod-mobile",
      name: "Call of Duty Mobile",
      requiresZone: false,
      image: "/placeholder.svg?height=80&width=80",
    },
    { id: "valorant", name: "Valorant", requiresZone: false, image: "/placeholder.svg?height=80&width=80" },
  ]

  const selectedGameData = games.find((game) => game.id === selectedGame)
  const requiresZoneId = selectedGameData?.requiresZone || false

  const packages = [
    { id: "565", name: "565 First Purchase Double...", price: "$7.27", image: "/placeholder.svg?height=60&width=60" },
    { id: "275", name: "275 First Purchase Double...", price: "$3.54", image: "/placeholder.svg?height=60&width=60" },
    { id: "165", name: "165 First Purchase Double...", price: "$2.29", image: "/placeholder.svg?height=60&width=60" },
    { id: "55", name: "55 First Purchase Double...", price: "$0.77", image: "/placeholder.svg?height=60&width=60" },
    { id: "weekly", name: "Weekly Diamond Pass", price: "$1.50", image: "/placeholder.svg?height=60&width=60" },
    { id: "10", name: "10 Diamonds + 1 Bonus", price: "$0.21", image: "/placeholder.svg?height=60&width=60" },
    { id: "13", name: "13 Diamonds + 1 Bonus", price: "", image: "/placeholder.svg?height=60&width=60" },
    { id: "20", name: "20 Diamonds + 2 Bonus", price: "", image: "/placeholder.svg?height=60&width=60" },
    { id: "38", name: "38 Diamonds + 4 Bonus", price: "", image: "/placeholder.svg?height=60&width=60" },
    { id: "51", name: "51 Diamonds + 5 Bonus", price: "", image: "/placeholder.svg?height=60&width=60" },
    { id: "78", name: "78 Diamonds + 8 Bonus", price: "", image: "/placeholder.svg?height=60&width=60" },
    { id: "102", name: "102 Diamonds + 10 Bonus", price: "", image: "/placeholder.svg?height=60&width=60" },
  ]

  const paymentMethods = [
    {
      id: "emoney",
      name: "EMONEY PAY",
      description: "Payment through eMoney pay",
      logo: "/placeholder.svg?height=40&width=40",
    },
    {
      id: "aba-khqr",
      name: "ABA KHQR",
      description: "Scan to pay with any banking app",
      logo: "/placeholder.svg?height=40&width=40",
    },
    {
      id: "aba-pay",
      name: "ABA PAY",
      description: "Payment through ABA Pay",
      logo: "/placeholder.svg?height=40&width=40",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-red-600 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <span className="text-red-600 font-bold text-sm">MG</span>
            </div>
            <span className="text-white font-bold text-xl">MetGame</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <span className="text-red-600 font-bold text-xs">M</span>
            </div>
            <span className="text-white font-semibold">money</span>
            <span className="text-white text-xs">easy and safe</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 bg-pink-100 px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="bg-pink-200 rounded-lg overflow-hidden">
            <div className="bg-red-500 text-white px-6 py-4 flex items-center gap-4">
              <span className="bg-white text-red-500 w-8 h-8 rounded-full flex items-center justify-center font-bold">
                1
              </span>
              <span className="text-xl font-semibold">Select Game</span>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {games.map((game) => (
                  <div
                    key={game.id}
                    className={`bg-white rounded-lg p-4 cursor-pointer transition-all border-2 ${
                      selectedGame === game.id ? "border-red-500 shadow-lg" : "border-gray-200 hover:border-red-300"
                    }`}
                    onClick={() => {
                      setSelectedGame(game.id)
                      setUserId("")
                      setZoneId("")
                      setSelectedPackage("")
                    }}
                  >
                    <div className="text-center space-y-3">
                      <img
                        src={game.image || "/placeholder.svg"}
                        alt={game.name}
                        className="w-16 h-16 mx-auto rounded-lg"
                      />
                      <div className="font-semibold text-gray-800 text-sm">{game.name}</div>
                      {game.requiresZone && (
                        <div className="text-xs text-red-500 bg-red-50 px-2 py-1 rounded">Requires Zone ID</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {selectedGame && (
            <div className="bg-pink-200 rounded-lg overflow-hidden">
              <div className="bg-red-500 text-white px-6 py-4 flex items-center gap-4">
                <span className="bg-white text-red-500 w-8 h-8 rounded-full flex items-center justify-center font-bold">
                  2
                </span>
                <span className="text-xl font-semibold">Enter User ID</span>
              </div>
              <div className="p-6 space-y-4">
                <div className={`grid gap-4 ${requiresZoneId ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"}`}>
                  <Input
                    placeholder="Enter User ID"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    className="bg-white border-gray-300"
                  />
                  {requiresZoneId && (
                    <Input
                      placeholder="Zone ID"
                      value={zoneId}
                      onChange={(e) => setZoneId(e.target.value)}
                      className="bg-white border-gray-300"
                    />
                  )}
                </div>
                <Button className="w-full bg-red-500 hover:bg-red-600 text-white py-3 text-lg font-semibold">
                  Verify
                </Button>
                <div className="flex items-start gap-3 text-sm text-gray-700">
                  <Info className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <p>
                    To find your User ID, click on your avatar in the top left corner of the main game screen. Then go
                    to the "Basic Info" tab. Your user ID is shown below your nickname. Please input the complete user
                    ID here, e.g. 123456781(234).
                    {requiresZoneId && " Zone ID is also required for this game."}
                  </p>
                </div>
              </div>
            </div>
          )}

          {selectedGame && (
            <div className="bg-pink-200 rounded-lg overflow-hidden">
              <div className="bg-red-500 text-white px-6 py-4 flex items-center gap-4">
                <span className="bg-white text-red-500 w-8 h-8 rounded-full flex items-center justify-center font-bold">
                  3
                </span>
                <span className="text-xl font-semibold">Select Recharge</span>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {packages.map((pkg) => (
                    <div
                      key={pkg.id}
                      className={`bg-white rounded-lg p-4 cursor-pointer transition-all border-2 ${
                        selectedPackage === pkg.id ? "border-red-500 shadow-lg" : "border-gray-200 hover:border-red-300"
                      }`}
                      onClick={() => setSelectedPackage(pkg.id)}
                    >
                      <div className="text-center space-y-2">
                        <div className="text-red-500 font-semibold text-sm leading-tight">{pkg.name}</div>
                        <img src={pkg.image || "/placeholder.svg"} alt={pkg.name} className="w-12 h-12 mx-auto" />
                        {pkg.price && <div className="font-bold text-gray-800">{pkg.price}</div>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {selectedPackage && (
            <div className="bg-pink-200 rounded-lg overflow-hidden">
              <div className="bg-red-500 text-white px-6 py-4 flex items-center gap-4">
                <span className="bg-white text-red-500 w-8 h-8 rounded-full flex items-center justify-center font-bold">
                  4
                </span>
                <span className="text-xl font-semibold">Select Payment</span>
              </div>
              <div className="p-6 space-y-4">
                {paymentMethods.map((method) => (
                  <div
                    key={method.id}
                    className={`bg-white rounded-lg p-4 cursor-pointer transition-all border-2 flex items-center gap-4 ${
                      selectedPayment === method.id
                        ? "border-red-500 shadow-lg"
                        : "border-gray-200 hover:border-red-300"
                    }`}
                    onClick={() => setSelectedPayment(method.id)}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={selectedPayment === method.id}
                      onChange={() => setSelectedPayment(method.id)}
                      className="w-4 h-4 text-red-500"
                    />
                    <img src={method.logo || "/placeholder.svg"} alt={method.name} className="w-10 h-10" />
                    <div>
                      <div className="font-semibold text-gray-800">{method.name}</div>
                      <div className="text-sm text-gray-600">{method.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedPayment && (
            <div className="bg-pink-200 rounded-lg overflow-hidden">
              <div className="bg-red-500 text-white px-6 py-4 flex items-center gap-4">
                <span className="bg-white text-red-500 w-8 h-8 rounded-full flex items-center justify-center font-bold">
                  5
                </span>
                <span className="text-xl font-semibold">Referral Information (Not required)</span>
              </div>
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    placeholder="Email address"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-white border-gray-300"
                  />
                  <Input
                    placeholder="Mobile number"
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="bg-white border-gray-300"
                  />
                </div>
                <Input
                  placeholder="Referral Code"
                  value={referralCode}
                  onChange={(e) => setReferralCode(e.target.value)}
                  className="bg-white border-gray-300"
                />
                <div className="flex items-center gap-2 text-sm text-blue-600">
                  <Info className="w-4 h-4" />
                  <span>The referral code is only applicable when the user selects Emoney as the payment method.</span>
                </div>
                <div className="flex justify-center pt-4">
                  <Button
                    className="bg-red-400 hover:bg-red-500 text-white px-8 py-3 text-lg font-semibold rounded-lg"
                    disabled={
                      !userId.trim() || (requiresZoneId && !zoneId.trim()) || !selectedPackage || !selectedPayment
                    }
                  >
                    Buy Now
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer Logos */}
      <div className="bg-pink-50 py-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xs">MG</span>
            </div>
            <span className="text-red-600 font-bold text-xl">MetGame</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xs">M</span>
            </div>
            <span className="text-red-600 font-semibold">money</span>
            <span className="text-red-600 text-xs">easy and safe</span>
          </div>
        </div>
      </div>

      {/* Address */}
      <div className="bg-pink-50 px-4 py-4 text-center">
        <p className="text-red-500 text-sm">
          Building #234, 15F, Royal K Plaza, Mao Tse Tung Blvd, Sangkat Tuol Svay Prey2, Khan Chamkamon, Phnom Penh,
          Cambodia
        </p>
      </div>

      {/* Footer */}
      <footer className="bg-red-600 px-4 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-4">
            <div className="flex items-center gap-2 text-white">
              <Facebook className="w-5 h-5" />
              <span className="text-sm">https://web.facebook.com/MetGames</span>
            </div>
            <div className="flex items-center gap-2 text-white">
              <MessageCircle className="w-5 h-5" />
              <span className="text-sm">https://t.me/metgame_net</span>
            </div>
            <div className="flex items-center gap-2 text-white">
              <Phone className="w-5 h-5" />
              <span className="text-sm">Hotline: 023 686 8688</span>
            </div>
          </div>

          <div className="text-center text-white text-xs mb-4">
            All content present on this website is explicitly prohibited from being employed in any manner pertaining to
            AI asset generation, machine learning or cryptocurrency initiatives
          </div>

          <div className="text-center text-white text-sm">Copyright 2025 ©. All rights reserved</div>
        </div>
      </footer>

      {/* Floating Notification Button */}
      <div className="fixed bottom-6 right-6">
        <button className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center shadow-lg hover:bg-red-700 transition-colors">
          <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
            <span className="text-red-600 text-xs">🔔</span>
          </div>
        </button>
      </div>
    </div>
  )
}
