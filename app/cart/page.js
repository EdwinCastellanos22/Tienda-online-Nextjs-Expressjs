'use client';

import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { CiShoppingCart } from "react-icons/ci";

export default function CartPage() {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const router = useRouter();

  useEffect(() => {
    if (!token) return;
    axios
      .get("http://localhost:3000/api/cart", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setCart(res.data.cart);
        setTotal(res.data.total);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [token]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100">
        <div className="w-16 h-16 border-4 border-purple-300 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-purple-600 font-medium text-lg">Cargando carrito...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 p-6">
      <h1 className="text-4xl text-purple-700 font-extrabold mb-10 text-center flex items-center justify-center gap-3">
        <CiShoppingCart size={36} className="text-purple-600" /> Mi Carrito
      </h1>

      {cart.length === 0 ? (
        <p className="text-center text-gray-500 text-lg mt-16">Tu carrito está vacío 😢</p>
      ) : (
        <div className="max-w-5xl mx-auto space-y-6">
          {cart.map((item) => (
            <div
              key={item.id}
              className="bg-white/70 backdrop-blur-md shadow-lg hover:shadow-xl border border-white/40 rounded-2xl p-6 flex flex-col md:flex-row items-center md:items-start gap-6 transition-all duration-300"
            >
              <img
                src={
                  item.Product.imageUrl ||
                  "https://dummyimage.com/150x150/ccc/fff&text=Product"
                }
                alt={item.Product.name}
                className="w-32 h-32 object-cover rounded-xl border border-purple-200 shadow-md"
              />
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-purple-700 mb-1">
                  {item.Product.name}
                </h2>
                <p className="text-sm text-gray-500 mb-2 italic">
                  {item.Product.category}
                </p>
                <p className="text-gray-600 mb-2 leading-snug line-clamp-2">
                  {item.Product.description}
                </p>
                <p className="text-gray-700 font-medium mb-1">
                  Precio unitario:{" "}
                  <span className="text-purple-600 font-semibold">
                    ${item.price}
                  </span>
                </p>
                <p className="text-gray-700 font-medium">
                  Cantidad:{" "}
                  <span className="text-purple-600 font-semibold">
                    {item.quantity}
                  </span>
                </p>
              </div>
              <p className="text-lg font-bold text-purple-700 mt-4 md:mt-0">
                Subtotal: ${item.quantity * item.price}
              </p>
            </div>
          ))}

          <div className="text-right mt-10">
            <p className="text-2xl font-extrabold text-purple-700">
              Total: ${total}
            </p>
            <div className="mt-6 flex flex-wrap justify-end gap-4">
              <button className="px-6 py-3 bg-green-300 hover:bg-green-400 text-green-900 font-semibold rounded-xl shadow-md hover:shadow-lg transition">
                Proceder al pago
              </button>
              <button
                onClick={() => router.push("/")}
                className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition"
              >
                Volver al inicio
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
