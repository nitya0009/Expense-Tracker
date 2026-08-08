import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

function SpendingChart({ expenses }) {
  const last7Days = [...Array(7)].map((_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return date.toISOString().split("T")[0];
  });

  const chartData = last7Days.map((date) => {
    const dayExpenses = (expenses || []).filter((e) => {
      const d = e.date ? String(e.date).split("T")[0] : "";
      return d === date;
    });

    const total = dayExpenses.reduce(
      (sum, e) => sum + Number(e.amount || 0),
      0
    );

    return {
      day: new Date(date).toLocaleDateString("en-US", {
        weekday: "short",
      }),
      amount: total,
    };
  });

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
      <div className="mb-5">
        <h3 className="text-xl font-bold text-gray-900">
          Weekly Spending
        </h3>

        <p className="text-sm text-gray-500 mt-1">
          Last 7 days trend
        </p>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={chartData}>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#E5E7EB"
          />

          <XAxis
            dataKey="day"
            tickLine={false}
            axisLine={false}
            fontSize={12}
          />

          <YAxis
            tickLine={false}
            axisLine={false}
            fontSize={12}
          />

          <Tooltip
            formatter={(value) => [`$${Number(value).toFixed(2)}`, "Spent"]}
          />

          <Line
            type="monotone"
            dataKey="amount"
            stroke="#6366F1"
            strokeWidth={3}
            dot={{
              fill: "#6366F1",
              r: 4,
            }}
            activeDot={{
              r: 6,
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SpendingChart;