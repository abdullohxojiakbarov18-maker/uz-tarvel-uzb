import { useState } from "react";
import { useRouter } from "next/router";

export default function Tours() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCity, setSelectedCity] = useState("all");
  const [priceRange, setPriceRange] = useState("all");

  const tours = [
    {
      id: 1,
      name: "Golden Triangle Tour",
      cities: ["Toshkent", "Samarqand", "Buxoro"],
      duration: 7,
      price: 1200,
      description: "O'zbekistonning eng mashhur shaharlarini ziyorat qiling",
      includes: ["Mehmonxona", "Transport", "Gid", "Ovqat"],
      image: "🏛️",
      rating: 5
    },
    {
      id: 2,
      name: "Ancient Cities Tour",
      cities: ["Samarqand", "Buxoro", "Xiva", "Shahrisabz"],
      duration: 10,
      price: 1800,
      description: "Qadimiy shaharlarning tarixini o'rganing",
      includes: ["Mehmonxona", "Transport", "Gid", "Ovqat", "Muzeylar"],
      image: "🏰",
      rating: 5
    },
    {
      id: 3,
      name: "Tashkent City Break",
      cities: ["Toshkent"],
      duration: 3,
      price: 400,
      description: "Toshkentning zamonaviy va an'anaviy tomonlarini ko'ring",
      includes: ["Mehmonxona", "Transport", "Gid"],
      image: "🏙️",
      rating: 4
    },
    {
      id: 4,
      name: "Silk Road Adventure",
      cities: ["Samarqand", "Buxoro"],
      duration: 5,
      price: 800,
      description: "Ipak yo'lining tarixiy yo'lini kuzating",
      includes: ["Mehmonxona", "Transport", "Gid", "Ovqat"],
      image: "🐫",
      rating: 5
    },
    {
      id: 5,
      name: "Fergana Valley Discovery",
      cities: ["Farg'ona", "Namangan", "Andijon"],
      duration: 4,
      price: 500,
      description: "Farg'ona vodiysining madaniyatini tanishing",
      includes: ["Mehmonxona", "Transport", "Gid", "Ovqat"],
      image: "🍎",
      rating: 4
    },
    {
      id: 6,
      name: "Complete Uzbekistan",
      cities: ["Toshkent", "Samarqand", "Buxoro", "Xiva", "Farg'ona"],
      duration: 14,
      price: 2500,
      description: "O'zbekistonni to'liq aylanib chiqing",
      includes: ["Mehmonxona", "Transport", "Gid", "Ovqat", "Barcha kirishlar"],
      image: "🇺🇿",
      rating: 5
    }
  ];

  const filteredTours = tours.filter(tour => {
    const matchesSearch = tour.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tour.cities.some(city => city.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCity = selectedCity === "all" || tour.cities.includes(selectedCity);
    const matchesPrice = priceRange === "all" ||
                         (priceRange === "low" && tour.price < 600) ||
                         (priceRange === "medium" && tour.price >= 600 && tour.price < 1500) ||
                         (priceRange === "high" && tour.price >= 1500);
    
    return matchesSearch && matchesCity && matchesPrice;
  });

  const cities = ["all", "Toshkent", "Samarqand", "Buxoro", "Xiva", "Farg'ona", "Shahrisabz"];

  const handleBookNow = (tourId) => {
    router.push(`/tours/${tourId}`);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-8">Tur Paketlar</h1>
        
        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Qidirish</label>
              <input
                type="text"
                placeholder="Tur nomi yoki shahar..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Shahar</label>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {cities.map(city => (
                  <option key={city} value={city}>
                    {city === "all" ? "Barcha shaharlar" : city}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Narx</label>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Barcha narxlar</option>
                <option value="low">$0 - $600</option>
                <option value="medium">$600 - $1500</option>
                <option value="high">$1500+</option>
              </select>
            </div>
          </div>
        </div>

        {/* Tour Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTours.map((tour) => (
            <div key={tour.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition transform hover:-translate-y-1">
              <div className="bg-gradient-to-br from-purple-100 to-purple-200 p-12 text-center">
                <span className="text-6xl">{tour.image}</span>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold">{tour.name}</h3>
                  <div className="flex items-center">
                    <span className="text-yellow-400">{'★'.repeat(tour.rating)}</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-2">📍 {tour.cities.join(", ")}</p>
                <p className="text-gray-600 mb-2">⏱️ {tour.duration} kun</p>
                <p className="text-2xl font-bold text-blue-600 mb-4">${tour.price}</p>
                <p className="text-gray-600 mb-4">{tour.description}</p>
                <div className="mb-4">
                  <p className="text-sm font-semibold mb-2">Kiradi:</p>
                  <div className="flex flex-wrap gap-2">
                    {tour.includes.map((item, index) => (
                      <span key={index} className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => handleBookNow(tour.id)}
                  className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
                >
                  Batafsil va Bron
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredTours.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-xl">Tur paket topilmadi</p>
          </div>
        )}
      </div>
    </div>
  );
}
