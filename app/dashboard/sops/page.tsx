"use client";
import { useEffect, useState } from "react";
import { API_URL } from "@/lib/utils";
import { toast } from "sonner";
import { Trash2, FileText, PlusCircle } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "HR", "Sales", "Support", "Engineering", "Finance", "Operations", "Marketing", "General"];

export default function SOPsPage() {
  const [sops, setSops] = useState<any[]>([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const url = filter === "All" ? `${API_URL}/api/sops` : `${API_URL}/api/sops?category=${filter}`;
    setLoading(true);
    fetch(url)
      .then(r => r.json())
      .then(d => { setSops(Array.isArray(d) ? d : []); setLoading(false); })
      .catch(() => setLoading(false));
  }, [filter]);

  async function deleteSop(id: number) {
    await fetch(`${API_URL}/api/sops/${id}`, { method: "DELETE" });
    setSops(prev => prev.filter(s => s.id !== id));
    toast.success("SOP deleted");
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">My SOPs</h1>
          <p className="text-slate-500">{sops.length} SOPs in your library</p>
        </div>
        <Link href="/dashboard/generate"
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition">
          <PlusCircle className="w-4 h-4" /> Generate New
        </Link>
      </div>

      <div className="flex gap-2 mb-6 flex-wrap">
        {CATEGORIES.map(c => (
          <button key={c} onClick={() => setFilter(c)}
            className={cn(
              "px-3 py-1.5 rounded-full text-sm font-medium transition",
              filter === c ? "bg-indigo-600 text-white" : "bg-white text-slate-600 border border-slate-300 hover:border-indigo-400"
            )}>
            {c}
          </button>
        ))}
      </div>

      {loading && (
        <div className="text-slate-400 text-center py-16">
          <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          Loading SOPs...
        </div>
      )}
      {!loading && sops.length === 0 && (
        <div className="text-center py-16 text-slate-400">
          <FileText className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p>No SOPs found. <Link href="/dashboard/generate" className="text-indigo-600 hover:underline">Generate your first one!</Link></p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {sops.map((s: any) => (
          <div key={s.id} className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 hover:border-indigo-300 transition">
            <div className="flex items-start justify-between mb-3">
              <span className="bg-indigo-100 text-indigo-700 text-xs px-2 py-1 rounded-full font-medium">{s.category}</span>
              <button onClick={() => deleteSop(s.id)} className="text-slate-400 hover:text-red-500 transition">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <h3 className="font-semibold text-slate-800 mb-1 line-clamp-2 text-sm">{s.title}</h3>
            {s.description && <p className="text-slate-500 text-xs mb-3 line-clamp-2">{s.description}</p>}
            <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-100">
              <span className="flex items-center gap-1"><FileText className="w-3 h-3" /> {s.steps_count} steps</span>
              <span>{new Date(s.created_at).toLocaleDateString()}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
