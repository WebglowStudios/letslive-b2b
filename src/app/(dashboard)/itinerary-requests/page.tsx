"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Send,
  Plus,
  Check,
  Clock,
  Sparkles,
  CheckCircle2,
  X,
  ArrowRight,
} from "lucide-react";
import { useFranchiseStore, FranchiseItineraryRequest } from "@/stores/franchiseStore";
import { formatCurrency, formatDate } from "@/lib/utils";

const STATUS_PILL: Record<FranchiseItineraryRequest["status"], string> = {
  pending: "bg-amber-100 text-amber-800 border-amber-200",
  "in-progress": "bg-cyan-100 text-cyan-800 border-cyan-200",
  fulfilled: "bg-emerald-100 text-emerald-800 border-emerald-200",
  rejected: "bg-red-100 text-red-700 border-red-200",
};

export default function ItineraryRequestsPage() {
  const { brand, itineraryRequests, submitItineraryRequest, simulateHqFulfillRequest } =
    useFranchiseStore();
  const [showForm, setShowForm] = useState(false);
  const [destination, setDestination] = useState("");
  const [nights, setNights] = useState(5);
  const [days, setDays] = useState(6);
  const [travelStyle, setTravelStyle] = useState<FranchiseItineraryRequest["travelStyle"]>("family");
  const [purpose, setPurpose] = useState<FranchiseItineraryRequest["purpose"]>("catalog-ad");
  const [paxSummary, setPaxSummary] = useState("2 Adults");
  const [targetBudget, setTargetBudget] = useState("45000");
  const [notes, setNotes] = useState("");
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const flashToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim()) return;
    submitItineraryRequest({
      destination: destination.trim(),
      nights: Number(nights) || 4,
      days: Number(days) || 5,
      travelStyle,
      purpose,
      paxSummary: paxSummary.trim() || "General Ad Campaign",
      targetSellingBudget: Number(targetBudget) || 40000,
      requirementsNotes: notes.trim() || "Standard 4-star package ready for franchise ads.",
    });
    setDestination("");
    setNotes("");
    setShowForm(false);
    flashToast("Itinerary Request submitted to Super Admin HQ");
  };

  return (
    <div className="space-y-6">
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2">
          <Check size={14} className="text-emerald-400" />
          {toastMsg}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Itinerary Data Requests</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Don&apos;t want to build an itinerary from scratch? Request custom itineraries from Super Admin HQ to advertise &amp; sell under <strong>{brand.brandName}</strong>.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/master-catalog"
            className="px-3.5 py-2 border border-slate-200 bg-white text-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-50"
          >
            Browse HQ Master Catalog
          </Link>
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-cyan-600 text-white rounded-lg text-xs font-semibold hover:bg-cyan-700 cursor-pointer"
          >
            <Plus size={14} /> New Request to HQ
          </button>
        </div>
      </div>

      {/* Request Cards */}
      <div className="space-y-3">
        {itineraryRequests.map((req) => (
          <div
            key={req.id}
            className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
          >
            <div className="space-y-2 flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono font-bold text-cyan-700 bg-cyan-50 px-2 py-0.5 rounded">
                  {req.id}
                </span>
                <span className="text-base font-bold text-slate-900">{req.destination}</span>
                <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full">
                  {req.nights}N / {req.days}D
                </span>
                <span className="text-xs font-semibold capitalize text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full">
                  {req.travelStyle}
                </span>
                <span
                  className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${
                    STATUS_PILL[req.status]
                  }`}
                >
                  {req.status}
                </span>
              </div>

              <p className="text-xs text-slate-600">{req.requirementsNotes}</p>

              <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-400">
                <span>
                  Purpose:{" "}
                  <strong className="text-slate-600">
                    {req.purpose === "catalog-ad" ? "Advertise & Sell" : "Specific Lead Quote"}
                  </strong>
                </span>
                <span>Audience: {req.paxSummary}</span>
                <span>Target Price: {formatCurrency(req.targetSellingBudget)}</span>
                <span className="inline-flex items-center gap-1">
                  <Clock size={11} /> Requested {formatDate(req.createdAt)}
                </span>
              </div>

              {req.status === "fulfilled" && req.fulfilledPackageName && (
                <div className="mt-2 p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                      <CheckCircle2 size={14} className="text-emerald-600" />
                      {req.fulfilledPackageName}
                    </p>
                    <p className="text-[11px] text-emerald-800">
                      B2B Net: <strong>{formatCurrency(req.b2bNetRate || 0)}</strong> · Suggested Retail:{" "}
                      <strong>{formatCurrency(req.suggestedSellingPrice || 0)}</strong> · {req.adminRemarks}
                    </p>
                  </div>
                  <Link
                    href="/master-catalog"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700"
                  >
                    Open &amp; Set Price <ArrowRight size={12} />
                  </Link>
                </div>
              )}
            </div>

            {req.status !== "fulfilled" && (
              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const b2b = Math.round(req.targetSellingBudget * 0.82);
                    simulateHqFulfillRequest(req.id, b2b, req.targetSellingBudget);
                    flashToast(`Simulated Super Admin pushing "${req.destination}" to ${brand.brandName}`);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-xs font-semibold cursor-pointer"
                >
                  <Sparkles size={13} /> Simulate HQ Fulfill (Preview)
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Request Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-lg p-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">Request Itinerary from Super Admin</h3>
                <p className="text-xs text-slate-500">
                  HQ builds &amp; pushes a white-label package directly into your catalog
                </p>
              </div>
              <button type="button" onClick={() => setShowForm(false)} className="text-slate-400">
                <X size={16} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-slate-600 block mb-1">Destination *</label>
                <input
                  required
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g. Baku & Tbilisi / Europe 9N / Ladakh"
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Nights</label>
                <input
                  type="number"
                  min={1}
                  value={nights}
                  onChange={(e) => {
                    const n = Number(e.target.value) || 1;
                    setNights(n);
                    setDays(n + 1);
                  }}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Days</label>
                <input
                  type="number"
                  min={1}
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value) || 1)}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Travel Style</label>
                <select
                  value={travelStyle}
                  onChange={(e) => setTravelStyle(e.target.value as any)}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white"
                >
                  <option value="family">Family</option>
                  <option value="honeymoon">Honeymoon</option>
                  <option value="group">Group Tour</option>
                  <option value="luxury">Luxury</option>
                  <option value="budget">Budget</option>
                  <option value="adventure">Adventure</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Purpose</label>
                <select
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value as any)}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white"
                >
                  <option value="catalog-ad">To Advertise &amp; Sell (Ads/Reels)</option>
                  <option value="specific-lead">For a Specific Live Lead</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Target Selling Budget (₹)</label>
                <input
                  type="number"
                  value={targetBudget}
                  onChange={(e) => setTargetBudget(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Pax / Audience</label>
                <input
                  value={paxSummary}
                  onChange={(e) => setPaxSummary(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  Requirements, Hotel Category &amp; Inclusions
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="4-star hotels, private cab, breakfast + dinner, no flights..."
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 text-slate-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-cyan-600 text-white hover:bg-cyan-700 inline-flex items-center gap-1.5"
              >
                <Send size={13} /> Submit Request to HQ
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
