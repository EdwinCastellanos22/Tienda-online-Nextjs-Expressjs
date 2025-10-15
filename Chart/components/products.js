"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Doughnut, Bar } from "react-chartjs-2";
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js";
import { useRouter } from "next/navigation";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function ProductChart() {
    const [chartData, setChartData] = useState(null);
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const router = useRouter();

    function generateColors(count) {
        const colors = [];

        for (let i = 0; i < count; i++) {
            const hue = (i * 360) / count;
            colors.push(`hsl(${hue}, 70%, 70%)`);
        }

        return colors;
    }

    useEffect(() => {
        setLoading(true);
        const token = localStorage.getItem("token");
        if (!token) {
            setError({ message: "No hay token" });
            setLoading(false);
            return;
        }

        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`

        axios
            .post("http://127.0.0.1:3000/api/products/info")
            .then((res) => {
                const categories = res.data.categories;
                setData(res.data);

                const labels = Object.keys(categories);
                const data = Object.values(categories);
                const backgroundsColors = generateColors(labels.length);

                setChartData({
                    labels,
                    datasets: [
                        {
                            label: "Cantidad de productos por categoría",
                            data,
                            backgroundColor: backgroundsColors,
                            borderColor: "#fff",
                            borderWidth: 2,
                        },
                    ],
                });
            })
            .catch((e) => {
                setError({
                    "error": e.response.data.error,
                    "message": e.message
                });
            })
            .finally(() => setLoading(false));
    }, []);

    if (loading)
        return (
            <div className="flex justify-center items-center  w-screen h-screen bg-gradient-to-br from-gray-400 to-gray-700">
                <p className="text-center animate-bounce">Cargando gráfico...</p>
            </div>
        );

    if (error)
        return (
            <div className="flex flex-col justify-center items-center w-screen h-screen bg-gradient-to-br from-gray-400 to-gray-700">
                <p className="text-center text-red-800 animate-bounce font-bold">{error.message}</p>
                <span className="bg-pink-100 text-pink-800 text-xs font-medium me-2 px-2.5 py-0.5 rounded-sm dark:bg-pink-900 dark:text-pink-300">{error.error}</span>
            </div>
        );

    if (!chartData)
        return (
            <div className="flex justify-center items-center w-screen h-screen bg-gradient-to-br from-gray-400 to-gray-700">
                <p>No hay datos para mostrar</p>
            </div>
        );

    return (
        <div className="flex flex-col items-center p-6 bg-white/60 backdrop-blur-md m-4 rounded-2xl shadow-lg w-full md:w-[500px] hover:scale-115 transition-all ">
            <h2 className="text-xl font-semibold text-purple-700 mb-4">
                Distribución de productos por categoría
            </h2>
            <h5 className="text-sm text-pink-400 mb-2">Categorias totales: {data.totalCategories}</h5>
            <Doughnut
                data={chartData}
                options={{
                    responsive: true,
                    plugins: {
                        legend: {
                            position: "bottom",
                            labels: { color: "#555" },
                        },
                        tooltip: {
                            backgroundColor: "#fff",
                            titleColor: "#000",
                            bodyColor: "#333",
                        },
                    },
                }}
            />
        </div>
    );
}
