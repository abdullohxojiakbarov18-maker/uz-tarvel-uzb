import { useState } from "react";
import { useRouter } from "next/router";

export default function Admin() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [credentials, setCredentials] = useState({
    username: "",
    password: ""
  });

  const handleLogin = (e) => {
    e.preventDefault();
    // Simple authentication (in production, use proper auth)
    if (credentials.username === "admin" && credentials.password === "admin123") {
      setIsLoggedIn(true);
      localStorage.setItem("isAdmin", "true");
    } else {
      alert("Noto'g'ri login yoki parol!");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem("isAdmin");
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-blue-600 mb-2">🇺🇿 Admin Panel</h1>
            <p className="text-gray-600">Travel Uzbekiston</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-2">Login</label>
              <input
                type="text"
                required
                value={credentials.username}
                onChange={(e) => setCredentials({...credentials, username: e.target.value})}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="admin"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Parol</label>
              <input
                type="password"
                required
                value={credentials.password}
                onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="admin123"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
            >
              Kirish
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-500">
            <p>Demo: admin / admin123</p>
          </div>
        </div>
      </div>
    );
  }

  return <AdminDashboard onLogout={handleLogout} />;
}

function AdminDashboard({ onLogout }) {
  const [tours, setTours] = useState([
    {
      id: 1,
      name: "Golden Triangle Tour",
      cities: ["Toshkent", "Samarqand", "Buxoro"],
      duration: 7,
      price: 1200,
      description: "O'zbekistonning eng mashhur shaharlarini ziyorat qiling",
      image: "🏛️"
    },
    {
      id: 2,
      name: "Ancient Cities Tour",
      cities: ["Samarqand", "Buxoro", "Xiva", "Shahrisabz"],
      duration: 10,
      price: 1800,
      description: "Qadimiy shaharlarning tarixini o'rganing",
      image: "🏰"
    },
    {
      id: 3,
      name: "Tashkent City Break",
      cities: ["Toshkent"],
      duration: 3,
      price: 400,
      description: "Toshkentning zamonaviy va an'anaviy tomonlarini ko'ring",
      image: "🏙️"
    }
  ]);

  const [isAddingTour, setIsAddingTour] = useState(false);
  const [editingTour, setEditingTour] = useState(null);
  const [newTour, setNewTour] = useState({
    name: "",
    cities: "",
    duration: "",
    price: "",
    description: "",
    image: "🏛️"
  });

  const handleAddTour = (e) => {
    e.preventDefault();
    const tour = {
      id: tours.length + 1,
      name: newTour.name,
      cities: newTour.cities.split(",").map(c => c.trim()),
      duration: parseInt(newTour.duration),
      price: parseInt(newTour.price),
      description: newTour.description,
      image: newTour.image
    };
    setTours([...tours, tour]);
    setIsAddingTour(false);
    setNewTour({
      name: "",
      cities: "",
      duration: "",
      price: "",
      description: "",
      image: "🏛️"
    });
  };

  const handleDeleteTour = (id) => {
    if (confirm("Bu turni o'chirmoqchimisiz?")) {
      setTours(tours.filter(tour => tour.id !== id));
    }
  };

  const handleEditTour = (tour) => {
    setEditingTour(tour);
    setNewTour({
      name: tour.name,
      cities: tour.cities.join(", "),
      duration: tour.duration,
      price: tour.price,
      description: tour.description,
      image: tour.image
    });
    setIsAddingTour(true);
  };

  const handleUpdateTour = (e) => {
    e.preventDefault();
    const updatedTours = tours.map(tour => 
      tour.id === editingTour.id 
        ? {
            ...tour,
            name: newTour.name,
            cities: newTour.cities.split(",").map(c => c.trim()),
            duration: parseInt(newTour.duration),
            price: parseInt(newTour.price),
            description: newTour.description,
            image: newTour.image
          }
        : tour
    );
    setTours(updatedTours);
    setIsAddingTour(false);
    setEditingTour(null);
    setNewTour({
      name: "",
      cities: "",
      duration: "",
      price: "",
      description: "",
      image: "🏛️"
    });
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Admin Panel</h1>
          <button
            onClick={onLogout}
            className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition"
          >
            Chiqish
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="text-4xl mr-4">🎒</div>
              <div>
                <p className="text-gray-600">Jami Turlar</p>
                <p className="text-3xl font-bold">{tours.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="text-4xl mr-4">🏨</div>
              <div>
                <p className="text-gray-600">Hotellar</p>
                <p className="text-3xl font-bold">6</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="text-4xl mr-4">🍽️</div>
              <div>
                <p className="text-gray-600">Restoranlar</p>
                <p className="text-3xl font-bold">6</p>
              </div>
            </div>
          </div>
        </div>

        {/* Add Tour Button */}
        {!isAddingTour && (
          <button
            onClick={() => setIsAddingTour(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition mb-8 font-semibold"
          >
            + Yangi Tur Qo'shish
          </button>
        )}

        {/* Add/Edit Tour Form */}
        {isAddingTour && (
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6">
              {editingTour ? "Turni Tahrirlash" : "Yangi Tur Qo'shish"}
            </h2>
            <form onSubmit={editingTour ? handleUpdateTour : handleAddTour} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Tur Nomi</label>
                  <input
                    type="text"
                    required
                    value={newTour.name}
                    onChange={(e) => setNewTour({...newTour, name: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Shaharlar (vergul bilan)</label>
                  <input
                    type="text"
                    required
                    value={newTour.cities}
                    onChange={(e) => setNewTour({...newTour, cities: e.target.value})}
                    placeholder="Toshkent, Samarqand, Buxoro"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Davomiylik (kun)</label>
                  <input
                    type="number"
                    required
                    value={newTour.duration}
                    onChange={(e) => setNewTour({...newTour, duration: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Narx ($)</label>
                  <input
                    type="number"
                    required
                    value={newTour.price}
                    onChange={(e) => setNewTour({...newTour, price: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Tavsif</label>
                <textarea
                  required
                  value={newTour.description}
                  onChange={(e) => setNewTour({...newTour, description: e.target.value})}
                  rows="3"
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Emoji (ikonka)</label>
                <input
                  type="text"
                  value={newTour.image}
                  onChange={(e) => setNewTour({...newTour, image: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
                >
                  {editingTour ? "Yangilash" : "Qo'shish"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsAddingTour(false);
                    setEditingTour(null);
                    setNewTour({
                      name: "",
                      cities: "",
                      duration: "",
                      price: "",
                      description: "",
                      image: "🏛️"
                    });
                  }}
                  className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition font-semibold"
                >
                  Bekor Qilish
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Tours List */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold">Tur Paketlar Ro'yxati</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nomi</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Shaharlar</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Davomiylik</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Narx</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amallar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {tours.map((tour) => (
                  <tr key={tour.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">{tour.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <span className="text-2xl mr-2">{tour.image}</span>
                        <span className="font-semibold">{tour.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">{tour.cities.join(", ")}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{tour.duration} kun</td>
                    <td className="px-6 py-4 whitespace-nowrap font-semibold text-green-600">${tour.price}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditTour(tour)}
                          className="bg-blue-100 text-blue-600 px-3 py-1 rounded hover:bg-blue-200 transition"
                        >
                          Tahrirlash
                        </button>
                        <button
                          onClick={() => handleDeleteTour(tour.id)}
                          className="bg-red-100 text-red-600 px-3 py-1 rounded hover:bg-red-200 transition"
                        >
                          O'chirish
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
