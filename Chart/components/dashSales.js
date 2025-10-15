"use client";

import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Title,
} from "chart.js";

// Registrar los componentes que usará Chart.js
ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend, Title);

export default function SalesChart() {
  const data = {
    labels: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio"],
    datasets: [
      {
        label: "Ventas (en USD)",
        data: [500, 800, 600, 900, 1200, 1000],
        backgroundColor: [
          "#A7F3D0",
          "#6EE7B7",
          "#34D399",
          "#10B981",
          "#059669",
          "#047857",
        ],
        borderRadius: 10,
        borderSkipped: false,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#4B5563",
          font: {
            size: 14,
          },
        },
      },
      title: {
        display: true,
        text: "Ventas del primer semestre",
        color: "#4C1D95",
        font: {
          size: 18,
          weight: "bold",
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: "#6B21A8",
        },
        grid: {
          display: false,
        },
      },
      y: {
        ticks: {
          color: "#6B21A8",
        },
        grid: {
          color: "#E9D5FF",
        },
      },
    },
  };

  return (
    <div className="bg-white/70 backdrop-blur-md border border-white/30 rounded-2xl shadow-md p-6">
      <Bar data={data} options={options} />
    </div>
  );
}
