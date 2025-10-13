'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import axios from 'axios';

// ICONS
import { CiShoppingCart } from 'react-icons/ci';
import { AiOutlineEye, AiOutlinePlus } from 'react-icons/ai';
import { PiShoppingBag } from 'react-icons/pi';
import { CgProfile } from 'react-icons/cg';
import { AiOutlineLogin, AiOutlineUserAdd } from 'react-icons/ai';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [cart, setCart] = useState([]);
  const [token, setToken] = useState(null);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(8);
  const [quantities, setQuantities] = useState({}); // para cantidad individual

  // Fetch products
  useEffect(() => {
    setLoading(true);
    axios
      .get(`http://localhost:3000/api/products?limit=${limit}&page=${page}`)
      .then((res) => setProducts(res.data.products))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [page, limit]);

  // Detect token and fetch cart
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const t = localStorage.getItem('token');
      setToken(t);

      const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
      setCart(storedCart);
    }
  }, []);

  // Fetch cart from API if token exists
  useEffect(() => {
    if (!token) return;
    axios
      .get('http://localhost:3000/api/cart', { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => {
        setCart(res.data.cart);
        localStorage.setItem('cart', JSON.stringify(res.data.cart));
      })
      .catch((err) => console.log(err));
  }, [token]);

  // Add product to cart
  const addToCart = async (product) => {
    try {
      const quantity = quantities[product.id] || 1;
      const res = await axios.post(
        "http://127.0.0.1:3000/api/cart",
        { productId: product.id, quantity },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.status === 200) {
        const existing = cart.find(item => item.id === product.id);
        let updatedCart;

        if (existing) {
          updatedCart = cart.map(item =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        } else {
          updatedCart = [...cart, { ...product, quantity }];
        }

        setCart(updatedCart);
        localStorage.setItem("cart", JSON.stringify(updatedCart));
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
    }
  };

  const handleQuantityChange = (id, delta) => {
    setQuantities((prev) => {
      const newQty = Math.max((prev[id] || 1) + delta, 1);
      return { ...prev, [id]: newQty };
    });
  };

  return (
    <>
      {/* HEADER */}
      <header className="fixed top-0 left-0 w-full bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 text-gray-800 shadow-lg z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-extrabold tracking-wide text-purple-700">My E-commerce Store</h1>

          <nav className="flex items-center space-x-6">
            {token ? (
              <>
                <a href="/profile" className="hover:text-purple-500 transition flex items-center gap-1">
                  <CgProfile /> Profile
                </a>

                <div className="relative">
                  <a href="/cart" className="hover:text-purple-500 transition flex items-center gap-1">
                    <CiShoppingCart size={24} /> Cart
                  </a>
                  {cart.length > 0 && (
                    <span className="absolute -top-2 -right-3 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-red-400 rounded-full shadow-lg animate-pulse">
                      {cart.length}
                    </span>
                  )}
                </div>

                <a href="/orders" className="hover:text-purple-500 transition flex items-center gap-1">
                  <PiShoppingBag /> Orders
                </a>
              </>
            ) : (
              <>
                <a href="/login" className="hover:text-purple-500 transition flex items-center gap-1">
                  <AiOutlineLogin size={20} /> Login
                </a>
                <a href="/register" className="hover:text-purple-500 transition flex items-center gap-1">
                  <AiOutlineUserAdd size={20} /> Register
                </a>
              </>
            )}
          </nav>
        </div>
      </header>

      {/* MAIN */}
      <main className="pt-28 pb-12 px-6 bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 min-h-screen">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 text-purple-700">Product List</h1>

        {loading ? (
          <div className="flex flex-col items-center mt-12">
            <div className="w-16 h-16 border-4 border-purple-300 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-purple-500 font-medium">Cargando productos...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white/70 backdrop-blur-lg rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden border border-white/30"
              >
                <Image
                  src={product.imageUrl || 'https://dummyimage.com/300x300/000/fff&text=Image'}
                  alt={product.name}
                  width={300}
                  height={300}
                  className="w-full h-64 object-cover rounded-t-xl"
                />
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-purple-700 mb-2">{product.name}</h2>
                  <p className="text-purple-500 mb-4">${product.price}</p>

                  <div className="flex items-center justify-between gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 border border-purple-300 text-purple-700 font-semibold rounded-xl hover:bg-purple-300 hover:text-white transition">
                      <AiOutlineEye /> Ver detalles
                    </button>

                    {/* Cantidad */}
                    <div className="flex items-center gap-1">
                      <button
                        className="px-2 py-1 bg-purple-200 text-purple-700 rounded-lg hover:bg-purple-300 transition"
                        onClick={() => handleQuantityChange(product.id, -1)}
                      >
                        -
                      </button>
                      <span className="px-2">{quantities[product.id] || 1}</span>
                      <button
                        className="px-2 py-1 bg-purple-200 text-purple-700 rounded-lg hover:bg-purple-300 transition"
                        onClick={() => handleQuantityChange(product.id, 1)}
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => addToCart(product)}
                      className="flex items-center gap-2 px-4 py-2 bg-green-300 text-green-900 font-semibold rounded-xl hover:bg-green-400 transition"
                    >
                      <AiOutlinePlus /> Agregar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PAGINATION */}
        <div className="mt-12 flex justify-center items-center space-x-4">
          <button
            onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
            className="px-4 py-2 border rounded-lg bg-white/50 hover:bg-white/70 text-purple-700 font-semibold transition"
          >
            Prev
          </button>
          <span className="text-purple-700 font-semibold">Page {page}</span>
          <button
            onClick={() => setPage((prev) => prev + 1)}
            className="px-4 py-2 border rounded-lg bg-white/50 hover:bg-white/70 text-purple-700 font-semibold transition"
          >
            Next
          </button>
        </div>
      </main>
    </>
  );
}
