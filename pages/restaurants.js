import { useState } from "react";

export default function Restaurants() {
  const [searchTerm, setSearchTerm] = useState("");

  const restaurants = [
    {
      id: 1,
      name: "Old City Restaurant",
      city: "Buxoro",
      cuisine: "O'zbek Milliy",
      rating: 5,
      price: "$$",
      description: "An'anaviy o'zbek taomlari va qadimiy muhit",
      image: "🍽️"
    },
    {
      id: 2,
      name: "Samarkand Palace",
      city: "Samarqand",
      cuisine: "Xalqaro",
      rating: 4,
      price: "$$$",
      description: "Zamonaviy va milliy taomlar aralashmasi",
      image: "🍴"
    },
    {
      id: 3,
      name: "Chorsu Tea House",
      city: "Toshkent",
      cuisine: "O'zbek Milliy",
      rating: 5,
      price: "$",
      description: "Haqiqiy o'zbek choyxona tajribasi",
      image: "☕"
    },
    {
      id: 4,
      name: "Khiva Silk Road",
      city: "Xiva",
      cuisine: "O'zbek Milliy",
      rating: 4,
      price: "$$",
      description: "Ipak yo'li davridagi taomlar",
      image: "🥘"
    },
    {
      id: 5,
      name: "Fergana Valley Kitchen",
      city: "Farg'ona",
      cuisine: "Milliy",
      rating: 4,
      price: "$$",
      description: "Farg'ona vodiysining maxsus taomlari",
      image: "🍲"
    },
    {
      id: 6,
      name: "Tashkent Modern",
      city: "Toshkent",
      cuisine: "Yevropa",
      rating: 4,
      price: "$$$",
      description: "Zamonaviy yevropa oshxonasi",
      image: "🍕"
    }
  ];

  const filteredRestaurants = restaurants.filter(restaurant =>
    restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    restaurant.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-8">Restoranlar</h1>
        
        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-12">
          <input
            type="text"
            placeholder="Restoran yoki shahar qidiring..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-6 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-lg"
          />
        </div>

        {/* Restaurant Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRestaurants.map((restaurant) => (
            <div key={restaurant.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition transform hover:-translate-y-1">
              <div className="bg-gradient-to-br from-orange-100 to-orange-200 p-12 text-center">
                <span className="text-6xl">{restaurant.image}</span>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold">{restaurant.name}</h3>
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">{restaurant.price}</span>
                </div>
                <p className="text-gray-600 mb-2">📍 {restaurant.city}</p>
                <p className="text-gray-600 mb-2">🍴 {restaurant.cuisine}</p>
                <p className="text-gray-600 mb-4">{restaurant.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="text-yellow-400">{'★'.repeat(restaurant.rating)}</span>
                    <span className="text-gray-300">{'★'.repeat(5 - restaurant.rating)}</span>
                  </div>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                    Bron Qilish
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredRestaurants.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-xl">Restoran topilmadi</p>
          </div>
        )}
      </div>
    </div>
  );
}
