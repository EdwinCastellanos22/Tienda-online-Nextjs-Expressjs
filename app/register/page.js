"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function Register() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState(""); // <-- Repetir contraseña
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== password2) {
      setError("Las contraseñas no coinciden");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post("http://localhost:3000/api/register", {
        name,
        email,
        password,
        password2, // <-- Enviamos password2
      });

      const token = response.data.token;
      const user = response.data.user;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      router.push("/");
    } catch (err) {
      setError("Error al registrar usuario");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100">
      <div className="relative bg-white/70 backdrop-blur-lg border border-white/40 shadow-xl rounded-3xl p-10 w-full max-w-md text-gray-800">

        {/* LOGO */}
        <div className="flex flex-col items-center mb-6">
          <div className="p-4 bg-purple-200 rounded-full shadow-md mb-4">
            <Image
              src="/globe.svg"
              alt="Logo"
              width={80}
              height={80}
              className="drop-shadow-lg"
            />
          </div>
          <h1 className="text-3xl font-extrabold tracking-wide text-center text-purple-700">
            Crear Cuenta
          </h1>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold mb-1 text-purple-700">
              Nombre completo
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 rounded-xl bg-white/60 border border-purple-200 placeholder-gray-400 focus:ring-2 focus:ring-purple-300 focus:outline-none text-gray-700"
              placeholder="Tu nombre"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1 text-purple-700">
              Correo electrónico
            </label>
            <input
              type="email"
              className="w-full px-4 py-3 rounded-xl bg-white/60 border border-purple-200 placeholder-gray-400 focus:ring-2 focus:ring-purple-300 focus:outline-none text-gray-700"
              placeholder="correo@ejemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1 text-purple-700">
              Contraseña
            </label>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs text-purple-600">
                <input
                  type="checkbox"
                  className="mr-1 accent-purple-400"
                  onChange={() => setShowPassword(!showPassword)}
                />
                Mostrar contraseña
              </label>
            </div>
            <input
              type={showPassword ? "text" : "password"}
              className="w-full px-4 py-3 rounded-xl bg-white/60 border border-purple-200 placeholder-gray-400 focus:ring-2 focus:ring-purple-300 focus:outline-none text-gray-700"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1 text-purple-700">
              Repetir contraseña
            </label>
            <input
              type={showPassword ? "text" : "password"}
              className="w-full px-4 py-3 rounded-xl bg-white/60 border border-purple-200 placeholder-gray-400 focus:ring-2 focus:ring-purple-300 focus:outline-none text-gray-700"
              placeholder="••••••••"
              value={password2}
              onChange={(e) => setPassword2(e.target.value)}
              required
            />
          </div>

          {error && (
            <p className="text-sm text-red-500 text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-xl font-semibold text-lg transition-all ${
              loading
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-purple-300 text-gray-800 hover:bg-purple-200 shadow-md"
            }`}
          >
            {loading ? "Registrando..." : "Crear Cuenta"}
          </button>

          <div className="text-center text-sm mt-4 space-y-1">
            <a href="/login" className="block text-purple-700 hover:text-purple-500 transition">
              ¿Ya tienes una cuenta? <span className="font-semibold">Inicia sesión</span>
            </a>
            <a href="/" className="block text-gray-500 hover:text-purple-500 mt-2 transition">
              Volver al inicio
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
