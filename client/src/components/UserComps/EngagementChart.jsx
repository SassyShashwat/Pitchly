import { Bar } from "react-chartjs-2"
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip } from "chart.js"

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip)
ChartJS.defaults.font.family = "Inter, sans-serif"

const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const values = [40, 60, 45, 92, 38, 72, 42]
const peak = Math.max(...values)

const data = {
    labels,
    datasets: [
        {
            label: "Engagement",
            data: values,
            backgroundColor: values.map((value) => (value === peak ? "#003f87" : "rgba(0, 63, 135, 0.25)")),
            borderRadius: 4,
            barPercentage: 0.5,
            categoryPercentage: 0.8,
        },
    ],
}

const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: false,
    plugins: {
        legend: { display: false },
        tooltip: { displayColors: false },
    },
    scales: {
        x: {
            grid: { display: false },
            border: { display: false },
            ticks: { color: "#424752", font: { size: 10 } },
        },
        y: {
            beginAtZero: true,
            border: { display: false },
            grid: { color: "#e0e3e8" },
            ticks: { display: false },
        },
    },
}

const EngagementChart = () => {
    return (
        <div className="bg-surface border border-outline-variant rounded-xl p-6 lg:col-span-2">
            <h4 className="font-headline-md text-body-lg font-bold text-on-surface">Investor Engagement</h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-6">Click-through and session length this week</p>

            <div className="relative h-48">
                <Bar data={data} options={options} role="img" aria-label="Bar chart of investor engagement by day this week" />
            </div>
        </div>
    )
}

export default EngagementChart