"use client";
import { useState } from "react";
import { API_URL } from "@/lib/utils";
import { toast } from "sonner";
import { Wand2, Copy, Check } from "lucide-react";

const CATEGORIES = ["HR", "Sales", "Support", "Engineering", "Finance", "Operations", "Marketing", "General"];

export default function GeneratePage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("General");
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !inputText) { toast.error("Title and process description are required"); return; }
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch(`${API_URL}/api/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, category, input_text: inputText }),
      });
      const data = await res.json();
      setResult(data);
      toast.success("SOP generated successfully!");
    } catch {
      toast.error("Failed to generate SOP. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }

  function copyContent() {
    if (result?.content) {
      navigator.clipboard.writeText(result.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast.success("Copied to clipboard!");
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-slate-800 mb-1">Generate SOP</h1>
      <p className="text-slate-500 mb-8">Describe your process and AI will create a professional SOP document</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <h2 className="font-semibold text-slate-800 mb-4">Process Details</h2>
          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">SOP Title *</label>
              <input
                value={title} onChange={e => setTitle(e.target.value)}
                placeholder="e.g. Customer Refund Process"
                className="w-full border border-slate-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
              <select
                value={category} onChange={e => setCategory(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm bg-white"
              >
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Brief Description</label>
              <input
                value={description} onChange={e => setDescription(e.target.value)}
                placeholder="One-line summary of this process"
                className="w-full border border-slate-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Process Description *</label>
              <textarea
                value={inputText} onChange={e => setInputText(e.target.value)}
                placeholder="Describe the process step by step, paste a transcript from a screen recording, or explain what the SOP should cover in detail..."
                rows={7}
                className="w-full border border-slate-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm resize-none"
              />
            </div>
            <button
              type="submit" disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50 transition"
            >
              <Wand2 className="w-4 h-4" />
              {loading ? "Generating SOP..." : "Generate SOP with AI"}
            </button>
          </form>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-800">Generated SOP</h2>
            {result && (
              <button onClick={copyContent}
                className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-800 transition">
                {copied ? <><Check className="w-4 h-4" /> Copied!</> : <><Copy className="w-4 h-4" /> Copy</>}
              </button>
            )}
          </div>
          {!result && !loading && (
            <div className="text-center text-slate-400 py-20">
              <Wand2 className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p className="text-sm">Your generated SOP will appear here</p>
              <p className="text-xs mt-1">Fill in the details and click Generate</p>
            </div>
          )}
          {loading && (
            <div className="text-center text-slate-400 py-20">
              <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-sm">Generating your SOP with AI...</p>
              <p className="text-xs mt-1">This takes about 10 seconds</p>
            </div>
          )}
          {result && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">✓ Generated</span>
                <span className="text-slate-400 text-xs">{result.steps_count} steps</span>
              </div>
              <div className="overflow-auto max-h-[500px] text-slate-700 whitespace-pre-wrap text-sm leading-relaxed font-mono bg-slate-50 rounded-lg p-4">
                {result.content}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
