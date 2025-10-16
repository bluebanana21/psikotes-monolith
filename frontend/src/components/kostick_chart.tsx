// kostick_chart.tsx
import React from "react";
import { Radar } from "react-chartjs-2";
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from "chart.js";


ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

const labels = [
  "Z", "E", "K", "F", "W", "N", "G", "A", "L", "P", "I", "T",
  "V", "S", "B", "O", "X", "C", "D", "R", "E", "Z", "K", "W",
];

const data = {
  labels,
  datasets: [
    {
      label: "Hasil Kostick",
      data: [6, 8, 5, 5, 8, 6, 6, 8, 5, 8, 6, 8, 4, 8, 6, 8, 4, 8, 6, 6, 8, 5, 5, 8], 
      backgroundColor: "rgba(59, 130, 246, 0.3)",
      borderColor: "rgba(59, 130, 246, 1)",
      borderWidth: 1,
      pointBackgroundColor: "rgba(59, 130, 246, 1)",
    },
  ],
};

const options = {
  layout: {
    padding: 10,
  },
  scales: {
    r: {
      beginAtZero: true,
      suggestedMin: 0,
      suggestedMax: 10,
      ticks: { 
        stepSize: 2, 
        color: "#6b7280" 
      },
      grid: {
        color: "#d1d5db",
      },
      angleLines: { 
        color: "#e5e7eb" 
      },
      pointLabels: { 
        color: "#111827",
        padding: 0,  
        font: { size: 12 } 
      },
    },
  },
  plugins: {
    legend: { display: false },
  },
};

export default function KostickChart() {
  return (
    <div className="relative w-[380px] h-[380px] mx-auto flex items-center justify-center">
      <div className="absolute inset-0 rounded-full bg[conic-gradient(
        #facc15_0deg_60deg,
        #f97316_60deg_120deg,
        #dc2626_120deg_180deg,
        #a855f7_180deg_240deg,
        #3b82f6_240deg_300deg,
        #22c55e_300deg_360deg
        )] opacity-80"></div>

      <div className="relative w-[80%] h-[80%] bg-white rounded-full flex items-center justify-center shadow-md">
        <Radar data={data} options={options}/>
      </div>

      <div className="absolute top-0 left-1/2 -translate-x-1/2 text-sm font-semibold text-base-content">
         KETAATAN
      </div>
      <div className="absolute right-0 top-1/2 -translate-y-1/2 text-sm font-semibold text-base-content rotate-[90deg]">
         KEPEMIMPINAN
      </div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-sm font-semibold text-base-content rotate-180">
         PERGAULAN
      </div>
      <div className="absolute left-0 top-1/2 -translate-x-1/2  text-sm font-semibold text-base-content -rotate-[90deg]">
         SIFAT
      </div>
    </div>
  );
}
