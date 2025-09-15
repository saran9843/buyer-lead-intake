"use client";
import LeadManager from "@/app/component/LeadManager";
import { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, BarChart, Bar, XAxis, YAxis } from "recharts";

export default function DashboardPage() {
  const [stats, setStats] = useState<{ byStatus: any[]; bySource: any[] }>({ byStatus: [], bySource: [] });

  useEffect(() => {
    fetch("/api/leads/stats").then(res => res.json()).then(setStats);
  }, []);

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#9b59b6"];

  return (
    <main className="p-6 space-y-8">
      <h1 className="text-2xl font-bold">Buyer Leads Dashboard</h1>

      <LeadManager />

      {/* Status Pie Chart */}
      <div className="bg-white shadow rounded p-4">
        <h2 className="font-semibold mb-2">Leads by Status</h2>
        <PieChart width={400} height={300}>
          <Pie data={stats.byStatus} dataKey="_count.status" nameKey="status" cx="50%" cy="50%" outerRadius={100}>
            {stats.byStatus.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </div>

      {/* Source Bar Chart */}
      <div className="bg-white shadow rounded p-4">
        <h2 className="font-semibold mb-2">Leads by Source</h2>
        <BarChart width={500} height={300} data={stats.bySource}>
          <XAxis dataKey="source" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="_count.source" fill="#8884d8" />
        </BarChart>
      </div>
    </main>
  );
}
