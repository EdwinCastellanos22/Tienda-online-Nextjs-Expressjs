import ProductChart from "@/Chart/components/products";

export default function Products() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-200 via-blue-200 to-purple-200 flex flex-col">
      {/* HEADER */}
      <header className="flex items-center justify-between px-10 py-5 bg-gradient-to-r from-pink-400 to-pink-300 shadow-lg">
        <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-wide">
          Información de productos
        </h1>
        <button

          className="bg-white/80 text-pink-700 font-semibold px-5 py-2 rounded-xl border border-white hover:bg-white hover:text-pink-800 transition-all duration-300 shadow-sm"
        >
          Atrás
        </button>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex flex-wrap justify-center md:justify-around items-start gap-8 p-8">
        {/* CARD 1: CHART */}
        <div className="flex justify-center w-full md:w-auto">
          <ProductChart />
        </div>

        <div className="grid grid-cols-3 gap-6 shadow-2xl p-6 backdrop-blur-2x bg-[radial-gradient(circle,_rgba(238,174,202,1)_0%,_rgba(148,187,233,1)_100%)] rounded-2xl">
          {/* CARD 2 */}
          <div className="bg-white/60 backdrop-blur-md rounded-2xl shadow-lg p-8 w-full md:w-72 text-center hover:scale-105 transition-all duration-300">
            <h3 className="text-xl font-semibold text-purple-700 mb-3">
              Total de Productos
            </h3>
            <p className="text-5xl font-extrabold text-green-500">324</p>
            <span className="text-sm text-gray-500">Actualizado hoy</span>
          </div>

          {/* CARD 3 */}
          <div className="bg-white/60 backdrop-blur-md rounded-2xl shadow-lg p-8 w-full md:w-72 text-center hover:scale-105 transition-all duration-300">
            <h3 className="text-xl font-semibold text-purple-700 mb-3">
              Categorías Activas
            </h3>
            <p className="text-5xl font-extrabold text-blue-500">116</p>
            <span className="text-sm text-gray-500">En catálogo</span>
          </div>

          {/* CARD 4 */}
          <div className="bg-white/60 backdrop-blur-md rounded-2xl shadow-lg p-8 w-full md:w-72 text-center hover:scale-105 transition-all duration-300">
            <h3 className="text-xl font-semibold text-purple-700 mb-3">
              Productos sin Stock
            </h3>
            <p className="text-5xl font-extrabold text-pink-500">12</p>
            <span className="text-sm text-gray-500">Requiere reposición</span>
          </div>
          {/* CARD 5 */}
          <div className="bg-white/60 backdrop-blur-md rounded-2xl shadow-lg p-8 w-full md:w-72 text-center hover:scale-105 transition-all duration-300">
            <h3 className="text-xl font-semibold text-purple-700 mb-3">
              Productos inactivos
            </h3>
            <p className="text-5xl font-extrabold text-pink-500">0</p>
            <span className="text-sm text-gray-500">Ready</span>
          </div>
        </div>
      </main>
      <hr className="border-t border-gray-400 my-4" />
    </div>
  );
}
