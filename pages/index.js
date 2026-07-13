import Link from "next/link";

export default function Home() {
  const beautifulPlaces = [
    {
      name: "Samarkand - Registon Maydoni",
      description: "Dunyodagi eng chiroyli me'moriy yodgorliklardan biri",
      image: "🕌",
      rating: 5
    },
    {
      name: "Buxoro - Kalyon Minor",
      description: "Qadimiy sharq me'morchiligining durdonasi",
      image: "🏛️",
      rating: 5
    },
    {
      name: "Xiva - Ichan Qal'a",
      description: "Ochiq osmon ostidagi muzey-shahar",
      image: "🏰",
      rating: 5
    },
    {
      name: "Toshkent - Chorsu",
      description: "An'anaviy O'zbek bozori va madaniyat markazi",
      image: "🏪",
      rating: 4
    },
    {
      name: "Shahrisabz - Amir Temur maqbarasi",
      description: "Buyuk qo'shiqchining tug'ilgan shahri",
      image: "🏺",
      rating: 5
    },
    {
      name: "Farg'ona vodiysi",
      description: "Meva va gullar vodiysi",
      image: "🍎",
      rating: 4
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">O'zbekistonga Xush Kelibsiz!</h1>
          <p className="text-xl mb-8">Buyuk Ipak yo'lining markazida unutilmas sayohat</p>
          <Link href="/tours" className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition inline-block">
            Tur Paketlarni Ko'rish
          </Link>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
            <div className="text-4xl mb-4">🏨</div>
            <h3 className="text-xl font-bold mb-2">Eng Yaxshi Hotellar</h3>
            <p className="text-gray-600">Qulay va zamonaviy mehmonxonalar</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
            <div className="text-4xl mb-4">🍽️</div>
            <h3 className="text-xl font-bold mb-2">Milliy Taomlar</h3>
            <p className="text-gray-600">O'zbek milliy taomlarini tatib ko'ring</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
            <div className="text-4xl mb-4">🎒</div>
            <h3 className="text-xl font-bold mb-2">Tur Paketlar</h3>
            <p className="text-gray-600">Hammasi bir joyda - sayohatni rejalashtiring</p>
          </div>
        </div>
      </div>

      {/* Beautiful Places */}
      <div className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">O'zbekistonning Eng Chiroyli Joylari</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {beautifulPlaces.map((place, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition transform hover:-translate-y-1">
                <div className="bg-gradient-to-br from-blue-100 to-blue-200 p-12 text-center">
                  <span className="text-6xl">{place.image}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{place.name}</h3>
                  <p className="text-gray-600 mb-4">{place.description}</p>
                  <div className="flex items-center">
                    <span className="text-yellow-400">{'★'.repeat(place.rating)}</span>
                    <span className="text-gray-300">{'★'.repeat(5 - place.rating)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Sayohatingizni Bugun Boshlang</h2>
          <p className="text-xl mb-8">O'zbekistonning tarixiy va madaniy boyliklarini kashf eting</p>
          <div className="flex justify-center gap-4">
            <Link href="/tours" className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition">
              Tur Paketlar
            </Link>
            <Link href="/hotels" className="border-2 border-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition">
              Hotellar
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
