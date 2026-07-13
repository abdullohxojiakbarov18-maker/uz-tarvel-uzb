import { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";

export default function TourDetail() {
  const router = useRouter();
  const { id } = router.query;

  const [selectedHotel, setSelectedHotel] = useState("");
  const [selectedRestaurant, setSelectedRestaurant] = useState("");
  const [days, setDays] = useState(7);
  const [people, setPeople] = useState(2);
  const [includeFood, setIncludeFood] = useState(true);
  const [bookingForm, setBookingForm] = useState({
    name: "",
    phone: "",
    email: "",
    date: ""
  });

  const hotels = [
    { id: 1, name: "Luxury Hotel", price: 100, stars: 5 },
    { id: 2, name: "Standard Hotel", price: 60, stars: 4 },
    { id: 3, name: "Budget Hotel", price: 30, stars: 3 }
  ];

  const restaurants = [
    { id: 1, name: "Premium Restaurant", pricePerMeal: 25 },
    { id: 2, name: "Standard Restaurant", pricePerMeal: 15 },
    { id: 3, name: "Local Eatery", pricePerMeal: 8 }
  ];

  const tours = {
    1: {
      name: "Golden Triangle Tour",
      cities: ["Toshkent", "Samarqand", "Buxoro"],
      duration: 7,
      basePrice: 1200,
      description: "O'zbekistonning eng mashhur shaharlarini ziyorat qiling",
      image: "🏛️",
      beautifulPlaces: [
        "Registon Maydoni (Samarqand)",
        "Kalyon Minor (Buxoro)",
        "Chorsu Bozori (Toshkent)",
        "Amir Temur Maydoni (Toshkent)",
        "Guri Amir Maqbarasi (Samarqand)"
      ]
    },
    2: {
      name: "Ancient Cities Tour",
      cities: ["Samarqand", "Buxoro", "Xiva", "Shahrisabz"],
      duration: 10,
      basePrice: 1800,
      description: "Qadimiy shaharlarning tarixini o'rganing",
      image: "🏰",
      beautifulPlaces: [
        "Ichan Qal'a (Xiva)",
        "Registon Maydoni (Samarqand)",
        "Kalyon Minor (Buxoro)",
        "Amir Temur Maqbarasi (Shahrisabz)",
        "Oq Saroy (Shahrisabz)"
      ]
    },
    3: {
      name: "Tashkent City Break",
      cities: ["Toshkent"],
      duration: 3,
      basePrice: 400,
      description: "Toshkentning zamonaviy va an'anaviy tomonlarini ko'ring",
      image: "🏙️",
      beautifulPlaces: [
        "Chorsu Bozori",
        "Amir Temur Maydoni",
        "Mustaqillik Maydoni",
        "Toshkent Teleminorasi",
        "Xast Imom Majmuasi"
      ]
    },
    4: {
      name: "Silk Road Adventure",
      cities: ["Samarqand", "Buxoro"],
      duration: 5,
      basePrice: 800,
      description: "Ipak yo'lining tarixiy yo'lini kuzating",
      image: "🐫",
      beautifulPlaces: [
        "Registon Maydoni (Samarqand)",
        "Kalyon Minor (Buxoro)",
        "Shohi Zinda (Samarqand)",
        "Lyabi Hovuz (Buxoro)",
        "Ulug'bek Observatoriyasi (Samarqand)"
      ]
    },
    5: {
      name: "Fergana Valley Discovery",
      cities: ["Farg'ona", "Namangan", "Andijon"],
      duration: 4,
      basePrice: 500,
      description: "Farg'ona vodiysining madaniyatini tanishing",
      image: "🍎",
      beautifulPlaces: [
        "Marg'ilon shahri",
        "Chust",
        "Andijon Bobur bog'i",
        "Namangan tarixiy muzeyi",
        "Qo'qon saroyi"
      ]
    },
    6: {
      name: "Complete Uzbekistan",
      cities: ["Toshkent", "Samarqand", "Buxoro", "Xiva", "Farg'ona"],
      duration: 14,
      basePrice: 2500,
      description: "O'zbekistonni to'liq aylanib chiqing",
      image: "🇺🇿",
      beautifulPlaces: [
        "Registon Maydoni (Samarqand)",
        "Kalyon Minor (Buxoro)",
        "Ichan Qal'a (Xiva)",
        "Chorsu Bozori (Toshkent)",
        "Amir Temur Maqbarasi (Shahrisabz)",
        "Farg'ona vodiysi"
      ]
    }
  };

  const tour = tours[id] || tours[1];

  const calculateBudget = () => {
    const hotel = hotels.find(h => h.id === parseInt(selectedHotel)) || hotels[1];
    const restaurant = restaurants.find(r => r.id === parseInt(selectedRestaurant)) || restaurants[1];
    
    const hotelCost = hotel.price * days * people;
    const foodCost = includeFood ? restaurant.pricePerMeal * 3 * days * people : 0;
    const transportCost = tour.basePrice * 0.2 * people;
    const otherExpenses = tour.basePrice * 0.1 * people;
    
    return {
      hotel: hotelCost,
      food: foodCost,
      transport: transportCost,
      other: otherExpenses,
      total: hotelCost + foodCost + transportCost + otherExpenses + tour.basePrice
    };
  };

  const budget = calculateBudget();

  const handleBooking = (e) => {
    e.preventDefault();
    alert("Bron qabul qilindi! Tez orada siz bilan bog'lanamiz.");
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4">
        <Link href="/tours" className="inline-block mb-6 text-blue-600 hover:underline">
          ← Orqaga qaytish
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Tour Details */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
              <div className="flex items-center mb-6">
                <span className="text-6xl mr-4">{tour.image}</span>
                <div>
                  <h1 className="text-3xl font-bold">{tour.name}</h1>
                  <p className="text-gray-600">{tour.cities.join(", ")}</p>
                </div>
              </div>
              
              <p className="text-gray-700 mb-6">{tour.description}</p>
              
              <div className="flex gap-4 mb-6">
                <div className="bg-blue-50 px-4 py-2 rounded-lg">
                  <span className="font-semibold">⏱️ {tour.duration} kun</span>
                </div>
                <div className="bg-green-50 px-4 py-2 rounded-lg">
                  <span className="font-semibold">💰 Asosiy narx: ${tour.basePrice}</span>
                </div>
              </div>

              <h2 className="text-2xl font-bold mb-4">🏆 Eng Chiroyli Joylar</h2>
              <ul className="space-y-2">
                {tour.beautifulPlaces.map((place, index) => (
                  <li key={index} className="flex items-center">
                    <span className="text-yellow-400 mr-2">★</span>
                    {place}
                  </li>
                ))}
              </ul>
            </div>

            {/* Budget Calculator */}
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold mb-6">💰 Byudjet Kalkulyatori</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Mehmonxona</label>
                  <select
                    value={selectedHotel}
                    onChange={(e) => setSelectedHotel(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {hotels.map(hotel => (
                      <option key={hotel.id} value={hotel.id}>
                        {hotel.name} - ${hotel.price}/kun ({'★'.repeat(hotel.stars)})
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold mb-2">Restoran</label>
                  <select
                    value={selectedRestaurant}
                    onChange={(e) => setSelectedRestaurant(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {restaurants.map(restaurant => (
                      <option key={restaurant.id} value={restaurant.id}>
                        {restaurant.name} - ${restaurant.pricePerMeal}/taom
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Qolish kunlari</label>
                  <input
                    type="number"
                    value={days}
                    onChange={(e) => setDays(parseInt(e.target.value))}
                    min="1"
                    max="30"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Odamlar soni</label>
                  <input
                    type="number"
                    value={people}
                    onChange={(e) => setPeople(parseInt(e.target.value))}
                    min="1"
                    max="20"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="flex items-center mb-6">
                <input
                  type="checkbox"
                  id="includeFood"
                  checked={includeFood}
                  onChange={(e) => setIncludeFood(e.target.checked)}
                  className="mr-2"
                />
                <label htmlFor="includeFood" className="text-sm font-semibold">Ovqatni kiritish</label>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4">Byudjet Tafsilotlari</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>🏨 Mehmonxona:</span>
                    <span className="font-semibold">${budget.hotel}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>🍽️ Ovqat:</span>
                    <span className="font-semibold">${budget.food}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>🚗 Transport:</span>
                    <span className="font-semibold">${budget.transport}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>🎫 Boshqa xarajatlar:</span>
                    <span className="font-semibold">${budget.other}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>📦 Tur paket:</span>
                    <span className="font-semibold">${tour.basePrice}</span>
                  </div>
                  <hr className="my-4" />
                  <div className="flex justify-between text-xl font-bold">
                    <span>Jami:</span>
                    <span className="text-blue-600">${budget.total}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-8 sticky top-24">
              <h2 className="text-2xl font-bold mb-6">📝 Bron Qilish</h2>
              
              <form onSubmit={handleBooking} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Ism</label>
                  <input
                    type="text"
                    required
                    value={bookingForm.name}
                    onChange={(e) => setBookingForm({...bookingForm, name: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Telefon</label>
                  <input
                    type="tel"
                    required
                    value={bookingForm.phone}
                    onChange={(e) => setBookingForm({...bookingForm, phone: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={bookingForm.email}
                    onChange={(e) => setBookingForm({...bookingForm, email: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Sana</label>
                  <input
                    type="date"
                    required
                    value={bookingForm.date}
                    onChange={(e) => setBookingForm({...bookingForm, date: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Jami narx:</p>
                  <p className="text-2xl font-bold text-blue-600">${budget.total}</p>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
                >
                  Bron Qilish
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
