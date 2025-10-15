"use client";

import React, { useState, useEffect, useTransition } from "react";
import { useRouter } from "next/navigation";
import { AiOutlineLogout } from "react-icons/ai";
import { IoHomeOutline } from "react-icons/io5";

import SalesChart from "@/Chart/components/dashSales";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [authorized, setAuthorized] = useState(null);
  const router = useRouter();
  const [isPendingHome, startTransitionHome] = useTransition();
  const [isPendingLogout, startTransitionLogout] = useTransition();

  useEffect(() => {
    const getUser = localStorage.getItem("user");

    if (!getUser) {
      router.push("/");
      return;
    }

    const parsedUser = JSON.parse(getUser);
    setUser(parsedUser);

    if (parsedUser.role === "admin") {
      setAuthorized(true);
    } else {
      setAuthorized(false);
    }
  }, [router]);

  // Pantalla de carga
  if (authorized === null) {
    return (
      <div className="h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100">
        <p className="text-purple-700 font-medium text-lg animate-pulse">Cargando...</p>
      </div>
    );
  }

  // 401 No autorizado
  if (authorized === false) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-gradient-to-br from-rose-100 via-pink-100 to-purple-100 text-gray-700">
        <h1 className="text-6xl font-bold mb-4 text-purple-600">401</h1>
        <p className="text-lg mb-6">No tienes permisos para ver esta página</p>
        <button
          onClick={() => router.push("/")}
          className="px-6 py-3 bg-purple-400 text-white font-semibold rounded-xl shadow-md hover:bg-purple-500 transition"
        >
           Volver al inicio
        </button>
      </div>
    );
  }

  // Si es admin
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 p-8">
      {/* Header */}
      <header className="flex justify-between items-center bg-white/60 backdrop-blur-md border border-white/30 rounded-2xl shadow-lg px-8 py-4 mb-10 sm:flex-row flex-col gap-4">
        <h1 className="text-3xl font-bold text-purple-700">Panel de Administración</h1>
        <div className="flex gap-4">
          <button
            onClick={() => {
              startTransitionHome(() => {
                router.push("/");
              })
            }}
            disabled={isPendingHome}
            className="flex items-center px-4 py-2 gap-2 bg-blue-400 text-white rounded-xl font-semibold hover:bg-blue-600">
            <IoHomeOutline size={20}/>
            { isPendingHome ? "Cargando..." : "Ir al inicio" }
          </button>
          <button
            onClick={() => {
              startTransitionLogout(() => {
                localStorage.removeItem("user");
                localStorage.removeItem("cart");
                localStorage.removeItem("token");
                router.push("/");
              })
              disabled={isPendingLogout}
            }}
            className="flex items-center gap-2 px-4 py-2 bg-red-300 text-red-800 rounded-xl font-semibold hover:bg-red-400 transition"
          >
            <AiOutlineLogout size={20} />
            { isPendingLogout ? "Cerrando sesión..." : "Cerrar sesión" }
          </button>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="bg-white/70 backdrop-blur-md border border-white/30 rounded-2xl shadow-lg p-8 text-gray-800">
        <h2 className="text-2xl font-semibold text-purple-700 mb-4">Bienvenido, {user?.username}</h2>
        <p className="mb-6 text-gray-600">
          <span class="bg-green-100 text-green-800 text-xs font-medium me-2 px-2.5 py-0.5 rounded-sm dark:bg-green-900 dark:text-green-300">{user.role}</span>
        </p>

        <div className="mb-8">
          <SalesChart />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Tarjeta 1 */}
          <div className="bg-pink-100/70 rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-pink-700 mb-2">Productos</h3>
            <p className="text-sm text-pink-800 mb-4">Gestiona tus productos del catálogo</p>
            <button
              onClick={() => router.push("/dashboard/products")}
              className="px-4 py-2 bg-pink-400 text-white rounded-xl hover:bg-pink-500 transition"
            >
              Ver productos
            </button>
          </div>

          {/* Tarjeta 2 */}
          <div className="bg-purple-100/70 rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-purple-700 mb-2">Usuarios</h3>
            <p className="text-sm text-purple-800 mb-4">Administra los usuarios registrados</p>
            <button
              onClick={() => router.push("/dashboard/users")}
              className="px-4 py-2 bg-purple-400 text-white rounded-xl hover:bg-purple-500 transition"
            >
              Ver usuarios
            </button>
          </div>

          {/* Tarjeta 3 */}
          <div className="bg-blue-100/70 rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-blue-700 mb-2">Pedidos</h3>
            <p className="text-sm text-blue-800 mb-4">Consulta y gestiona los pedidos realizados</p>
            <button
              onClick={() => router.push("/dashboard/orders")}
              className="px-4 py-2 bg-blue-400 text-white rounded-xl hover:bg-blue-500 transition"
            >
              Ver pedidos
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
