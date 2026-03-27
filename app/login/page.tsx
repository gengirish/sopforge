"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FileText, Zap, Shield, Download, ChevronRight, CheckCircle } from "lucide-react";
import { toast } from "sonner";

const CATEGORIES = ["HR", "Sales", "Support", "Engineering", "Finance", "Operations", "Marketing"];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (email === "demo@sopforge.ai" && password === "demo123") {
        localStorage.setItem("sf_user", JSON.stringify({ email, name: "Demo User" }));
        router.push("/dashboard");
      } else {
        toast.error("Use demo@sopforge.ai / demo123");
        setLoading(false);
      }
    }, 800);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div className="text-white space-y-8">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <FileText className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold">SOPForge</span>
          </div>
          <div>
            <h1 className="text-4xl font-bold leading-tight mb-4">
              Turn Any Process Into a<br />
              <span className="text-indigo-400">Professional SOP</span> in Seconds
            </h1>
            <p className="text-slate-300 text-lg">
              Describe your process or paste a transcript — AI generates a complete, formatted SOP document instantly. No more blank-page syndrome.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: Zap, label: "< 10s", sub: "Generation" },
              { icon: Shield, label: "7 Types", sub: "Categories" },
              { icon: Download, label: "Export", sub: "Ready" },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="bg-white/10 rounded-xl p-4 text-center backdrop-blur-sm">
                <Icon className="w-5 h-5 mx-auto mb-2 text-indigo-400" />
                <div className="font-bold text-lg">{label}</div>
                <div className="text-slate-400 text-sm">{sub}</div>
              </div>
            ))}
          </div>
          <div className="space-y-2">
            {["Describe any process in plain English", "AI generates numbered steps with best practices", "Export or copy your SOP instantly"].map(item => (
              <div key={item} className="flex items-center gap-2 text-slate-300">
                <CheckCircle className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                <span className="text-sm">{item}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(c => (
              <span key={c} className="bg-indigo-900/50 text-indigo-300 px-3 py-1 rounded-full text-sm border border-indigo-700">{c}</span>
            ))}
          </div>
        </div>

        {/* Right — login form */}
        <div className="bg-white rounded-2xl p-8 shadow-2xl">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Get Started</h2>
          <p className="text-slate-500 mb-6">Sign in to start generating SOPs</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="demo@sopforge.ai"
                className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <input
                type="password" value={password} onChange={e => setPassword(e.target.value)}
                placeholder="demo123"
                className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                required
              />
            </div>
            <button
              type="submit" disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? "Signing in..." : <><span>Sign In</span><ChevronRight className="w-4 h-4" /></>}
            </button>
          </form>
          <p className="text-center text-slate-400 text-sm mt-4">Demo: demo@sopforge.ai / demo123</p>
        </div>
      </div>
    </div>
  );
}
