"use client";
import { useEffect, useState } from "react";
import { API_URL } from "@/lib/utils";
import { FileText, Zap, FolderOpen, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

const COLORS = ["#6366f1", "#8b5cf6", "#06b6d4", "#10b981", "#f59e0b"];

export default function DashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [sops, setSops] = useState<any[]>([]);

  useEffect(() => {
    fetch(`${API_URL}/api/stats`).then(r => r.json()).then(setStats).catch(() => {});
    fetch(`${API_URL}/api/sops`).then(r => r.json()).then(d => setSops(Array.isArray(d) ? d.slice(0, 5) : [])).catch(() => {});
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-slate-800 mb-1">Overview</h1>
      <p className="text-slate-500 mb-8">Your SOP generation dashboard</p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total SOPs", value: stats?.total_sops ?? "—", icon: FileText, color: "text-indigo-600" },
          { label: "Active SOPs", value: stats?.active_sops ?? "—", icon: Zap, color: "text-green-600" },
          { label: "Generations", value: stats?.total_generations ?? "—", icon: TrendingUp, color: "text-purple-600" },
          { label: "Categories", value: stats?.top_categories?.length ?? "—", icon: FolderOpen, color: "text-amber-600" },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <span className="text-slate-500 text-sm">{label}</span>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <div className="text-3xl font-bold text-slate-800">{value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {stats?.top_categories?.length > 0 && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h2 className="font-semibold text-slate-800 mb-4">SOPs by Category</h2>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={stats.top_categories}>
                <XAxis dataKey="category" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {stats.top_categories.map((_: any, i: number) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <h2 className="font-semibold text-slate-800 mb-4">Recent SOPs</h2>
          <div className="space-y-3">
            {sops.length === 0 && (
              <p className="text-slate-400 text-sm">No SOPs yet. Generate your first one!</p>
            )}
            {sops.map((s: any) => (
              <div key={s.id} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                <div>
                  <p className="font-medium text-slate-700 text-sm">{s.title}</p>
                  <p className="text-slate-400 text-xs">{s.category} · {s.steps_count} steps</p>
                </div>
                <span className="bg-indigo-100 text-indigo-700 text-xs px-2 py-1 rounded-full">{s.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
