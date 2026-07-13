import { useState } from "react";

export default function Hotels() {
  const [searchTerm, setSearchTerm] = useState("");

  const hotels = [
    {
      id: 1,
      name: "Bukhara Palace Hotel",
      city: "Buxoro",
      stars: 5,
      price: "$$$$",
      description: "Luxury hotel with traditional Uzbek architecture",
      amenities: ["WiFi", "Pool", "Spa", "Restaurant"],
      image: "🏨"
    },
    {
      id: 2,
      name: "Samarkand Plaza",
      city: "Samarqand",
      stars: 4,
      price: "$$$",
      description: "Modern hotel near Registon Square",
      amenities: ["WiFi", "Restaurant", "Parking"],
      image: "🏢"
    },
    {
      id: 3,
      name: "Tashkent City Hotel",
      city: "Toshkent",
      stars: 5,
      price: "$$$$",
      description: "Premium hotel in the heart of Tashkent",
      amenities: ["WiFi", "Pool", "Gym", "Spa", "Restaurant"],
      image: "🏰"
    },
    {
      id: 4,
      name: "Khiva Ancient Hotel",
      city: "Xiva",
      stars: 4,
      price: "$$",
      description: "Traditional hotel inside Ichan Kala",
      amenities: ["WiFi", "Restaurant", "Tour Guide"],
      image: "🏛️"
    },
    {
      id: 5,
      name: "Fergona Valley Resort",
      city: "Farg'ona",
      stars: 3,
      price: "$$",
      description: "Cozy resort surrounded by nature",
      amenities: ["WiFi", "Pool", "Restaurant", "Garden"],
      image: "🏡"
    },
    {
      id: 6,
      name: "Shakhrisabz Heritage",
      city: "Shahrisabz",
      stars: 3,
      price: "$$",
      description: "Hotel near Amir Timur monuments",
      amenities: ["WiFi", "Restaurant", "Parking"],
      image: "🏨"
    }
  ];

  const filteredHotels = hotels.filter(hotel =>
    hotel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    hotel.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-8">Hotellar</h1>
        
        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-12">
          <input
            type="text"
            placeholder="Mehmonxona yoki shahar qidiring..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-6 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-lg"
          />
        </div>

        {/* Hotel Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredHotels.map((hotel) => (
            <div key={hotel.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition transform hover:-translate-y-1">
              <div className="bg-gradient-to-br from-blue-100 to-blue-200 p-12 text-center">
                <span className="text-6xl">{hotel.image}</span>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold">{hotel.name}</h3>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">{hotel.price}</span>
                </div>
                <p className="text-gray-600 mb-2">📍 {hotel.city}</p>
                <p className="text-yellow-400 mb-2">{'★'.repeat(hotel.stars)}</p>
                <p className="text-gray-600 mb-4">{hotel.description}</p>
                <div className="mb-4">
                  <p className="text-sm font-semibold mb-2">Qulayliklar:</p>
                  <div className="flex flex-wrap gap-2">
                    {hotel.amenities.map((amenity, index) => (
                      <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>
                <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  Bron Qilish
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredHotels.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-xl">Mehmonxona topilmadi</p>
          </div>
        )}
      </div>
    </div>
  );
}
