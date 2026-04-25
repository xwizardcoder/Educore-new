"use client";

import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default function ChartBox({ data }) {
  const grouped = {};

  data.forEach((item) => {
    const date = new Date(item.createdAt).toLocaleDateString();
    grouped[date] = (grouped[date] || 0) + 1;
  });

  const labels = Object.keys(grouped);
  const values = Object.values(grouped);

  const chartData = {
    labels: labels.length ? labels : ["No Data"],
    datasets: [
      {
        label: "Items per Day",
        data: values.length ? values : [0],
        backgroundColor: "rgba(59,130,246,0.7)",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: { color: "white" },
      },
    },
    scales: {
      x: { ticks: { color: "white" } },
      y: { ticks: { color: "white" } },
    },
  };

  return (
    <div className="bg-gray-900 p-4 rounded mt-6">
      <h2 className="mb-4 text-lg">Analytics</h2>
      <Bar data={chartData} options={options} />
    </div>
  );
}