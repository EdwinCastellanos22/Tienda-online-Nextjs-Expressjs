'use client'
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Profile() {

  const router = useRouter();
  const [cart, setCart] = useState([]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/login');
  }

  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!localStorage.getItem("token")) router.push("/login");

    if (localStorage.getItem("cart")) {
      setCart(JSON.parse(localStorage.getItem("cart")));
    }

    const userStored = localStorage.getItem('user');
    if (userStored) {
      setUser(JSON.parse(userStored));
    }
  }, []);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100">
        <p className="text-purple-500 text-lg font-medium">Loading user data...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 p-6">
      <div className="bg-white/70 backdrop-blur-lg border border-white/30 shadow-xl rounded-3xl p-8 max-w-md w-full text-gray-800">

        {/* Foto de perfil */}
        <div className="flex justify-center mb-6">
          <img
            src={user.imageUrl ? user.imageUrl : "https://dummyimage.com/120x120/000/fff&text=User"}
            alt="User Profile"
            className="w-32 h-32 rounded-full border-4 border-purple-300 object-cover shadow-md"
          />
        </div>

        {/* Nombre de usuario */}
        <h1 className="text-3xl font-bold text-center mb-2 text-purple-700 uppercase">{user.username}</h1>
        <p className="text-center text-purple-500 mb-6">{user.email}</p>

        {/* Información adicional */}
        <div className="space-y-4 bg-white/30 p-4 rounded-xl border border-white/20">
          <div className="flex justify-between">
            <span className="font-semibold text-purple-700">Member:</span>
            <span className={user.role == 'admin' ? 'text-green-600 uppercase' : "text-purple-600"}>{user.role}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold text-purple-700">Orders:</span>
            <span className="text-purple-600">0</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold text-purple-700">Cart Items:</span>
            <span className="text-purple-600">{cart.length}</span>
          </div>
        </div>

        {/* Botones */}
        <div className="mt-8 flex justify-center space-x-4">
          <button className="px-6 py-2 bg-purple-300 hover:bg-purple-400 text-purple-800 rounded-2xl font-semibold transition shadow-md">
            Edit Profile
          </button>
          <button className="px-6 py-2 bg-red-300 hover:bg-red-400 text-red-800 rounded-2xl font-semibold transition shadow-md" onClick={handleLogout}>
            Logout
          </button>
          <button className="px-6 py-2 bg-blue-300 hover:bg-blue-400 text-blue-800 rounded-2xl font-semibold transition shadow-md" onClick={() => router.push('/')}>
            Home
          </button>
        </div>
      </div>
    </div>
  );
}
