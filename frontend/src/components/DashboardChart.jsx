import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const DashboardChart = ({ data }) => {
  const chartData = {
    labels: data.map((item) => item.name),
    datasets: [
      {
        label: "Stock Quantity",
        data: data.map((item) => item.stock),
        backgroundColor: "#4e73df",
        borderRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "bottom" },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  return (
    <div style={{ width: "100%", maxWidth: 600, margin: "30px auto" }}>
      <h3 style={{ textAlign: "center" }}>📊 Inventory Overview</h3>
      <Bar data={chartData} options={options} />
    </div>
  );
};

export default DashboardChart;
