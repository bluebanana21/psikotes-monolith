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
      data: [6, 7, 4, 5, 9, 8, 6, 7, 5, 6, 8, 5, 3, 4, 5, 2, 1, 3, 4, 2, 6, 7, 5, 8], 
      backgroundColor: "rgba(59, 130, 246, 0.3)",
      borderColor: "rgba(59, 130, 246, 1)",
      borderWidth: 1,
      pointBackgroundColor: "rgba(59, 130, 246, 1)",
    },
  ],
};

const options = {
  scales: {
    r: {
      angleLines: { color: "#e5e7eb" },
      suggestedMin: 0,
      suggestedMax: 10,
      ticks: { stepSize: 1, color: "#6b7280" },
      pointLabels: { color: "#111827", font: { size: 12 } },
    },
  },
  plugins: {
    legend: { display: false },
    tooltip: { enabled: true },
  },
};

export default function KostickChart() {
  return (
    <div className="w-100 flex place-content-center">
      <Radar data={data} options={options} />
    </div>
  );
}
