'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import axios from 'axios';

// ICONOS
import { AiOutlineEye, AiOutlinePlus, AiOutlineLogin, AiOutlineUserAdd } from 'react-icons/ai';

//HELPERS
import Navbar from '@/helpers/navbar';


export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [cart, setCart] = useState([]);
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(8);
  const [quantities, setQuantities] = useState({});

  // Obtener productos
  useEffect(() => {
    setLoading(true);
    axios
      .get(`http://localhost:3000/api/products?limit=${limit}&page=${page}`)
      .then((res) => setProducts(res.data.products))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [page, limit]);

  // Detectar token y usuario
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const t = localStorage.getItem('token');
      const u = localStorage.getItem('user');

      setToken(t);
      setUser(u ? JSON.parse(u) : null);

      const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
      setCart(storedCart);
    }
  }, []);

  // Obtener carrito si hay token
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

  // Agregar producto al carrito
  const addToCart = async (product) => {
    try {
      const quantity = quantities[product.id] || 1;

      const res = await axios.post(
        'http://127.0.0.1:3000/api/cart',
        { productId: product.id, quantity },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.status === 200) {
        const existing = cart.find((item) => item.id === product.id);
        let updatedCart;

        if (existing) {
          updatedCart = cart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        } else {
          updatedCart = [...cart, { ...product, quantity }];
        }

        setCart(updatedCart);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  // Cambiar cantidad
  const handleQuantityChange = (id, delta) => {
    setQuantities((prev) => {
      const newQty = Math.max((prev[id] || 1) + delta, 1);
      return { ...prev, [id]: newQty };
    });
  };

  return (
    <>
      {/* HEADER */}
      <Navbar token={token} user={user} cart={cart} />
      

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

        {/* PAGINACIÓN */}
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
