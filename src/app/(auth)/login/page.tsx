"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { FRANCHISE_MOCK_ACCOUNTS, useAuthStore } from "@/stores/authStore";
import { useFranchiseStore } from "@/stores/franchiseStore";
import { Eye, EyeOff, Lock, Mail, AlertTriangle } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuthStore();
  const brand = useFranchiseStore((s) => s.brand);
  const [email, setEmail] = useState("owner@partner.letslivetours.com");
  const [password, setPassword] = useState("franchise123");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [sessionReplaced, setSessionReplaced] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const reason = new URLSearchParams(window.location.search).get("reason");
      if (reason === "session_replaced") setSessionReplaced(true);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const result = await login(email, password);
    if (result.success) {
      router.push("/");
    } else {
      setError(result.message || "Login failed");
    }
    setLoading(false);
  };

  const quickLogin = async (acctEmail: string, acctPass: string) => {
    setEmail(acctEmail);
    setPassword(acctPass);
    setError("");
    setLoading(true);
    const result = await login(acctEmail, acctPass);
    if (result.success) {
      router.push("/");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4 py-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-7">
          {brand.logoUrl && (
            <div className="w-16 h-16 rounded-2xl bg-white p-2 mx-auto mb-3 shadow-md flex items-center justify-center overflow-hidden">
              <img src={brand.logoUrl} alt={brand.brandName} className="max-h-full max-w-full object-contain" />
            </div>
          )}
          <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-amber-500/20 text-amber-300 border border-amber-500/30 mb-3">
            Offline Preview · Mock Data &amp; Creds
          </span>
          <h1 className="text-2xl font-bold text-white tracking-wide">
            {brand.brandPrefix}
            <span className="text-cyan-400"> {brand.brandSuffix || "Partner"}</span>
          </h1>
          <p className="text-slate-400 text-sm mt-1.5">
            White-Label Franchise CRM &amp; Ops Replica (Zero Backend Connection Required)
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 space-y-5">
          {sessionReplaced && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-start gap-2.5 text-xs text-amber-900">
              <AlertTriangle size={16} className="text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong>Single-Login Lock Active:</strong> Your account was signed in on another computer.
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-10 pr-12 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold rounded-xl transition-colors disabled:opacity-60 cursor-pointer"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          {/* 1-Click Mock Account Switcher */}
          <div className="pt-4 border-t border-slate-100 space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 text-center">
              Quick Mock Sign-In (Password: <span className="font-mono text-slate-600">franchise123</span>)
            </p>
            <div className="grid grid-cols-2 gap-2">
              {FRANCHISE_MOCK_ACCOUNTS.map((acct) => (
                <button
                  key={acct.email}
                  type="button"
                  onClick={() => quickLogin(acct.email, acct.password)}
                  className="p-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-cyan-50 hover:border-cyan-200 text-left transition-colors cursor-pointer"
                >
                  <div className="text-[11px] font-bold text-slate-800 truncate">{acct.label}</div>
                  <div className="text-[10px] font-mono text-slate-500 truncate">{acct.email}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
