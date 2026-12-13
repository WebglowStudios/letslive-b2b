"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CopyCheck,
  Search,
  MapPin,
  Clock,
  Check,
  Sparkles,
  Copy,
  Send,
  ShieldCheck,
  IndianRupee,
  X,
} from "lucide-react";
import { useFranchiseStore, MasterCatalogPackage } from "@/stores/franchiseStore";
import { formatCurrency } from "@/lib/utils";

export default function MasterCatalogPage() {
  const { brand, masterCatalog, cloneMasterPackage } = useFranchiseStore();
  const [search, setSearch] = useState("");
  const [cloneTarget, setCloneTarget] = useState<MasterCatalogPackage | null>(null);
  const [retailInput, setRetailInput] = useState("");
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const flashToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const filtered = masterCatalog.filter((p) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return `${p.name} ${p.destination} ${p.category}`.toLowerCase().includes(q);
  });

  const handleConfirmClone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cloneTarget) return;
    const price = Math.max(1000, Number(retailInput) || cloneTarget.suggestedRetailPrice);
    cloneMasterPackage(cloneTarget.id, price);
    flashToast(`Cloned "${cloneTarget.destination}" into ${brand.brandName}'s catalog at ${formatCurrency(price)}`);
    setCloneTarget(null);
  };

  return (
    <div className="space-y-6">
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2">
          <Check size={14} className="text-emerald-400" />
          {toastMsg}
        </div>
      )}

      {/* Header matching /packages */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-slate-800">HQ Master Packages Catalog</h1>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 uppercase">
              Zero HQ Cost Leakage
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Clone verified Super Admin itineraries under <strong>{brand.brandName}</strong>, set your retail markup, and advertise immediately
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/itinerary-requests"
            className="flex items-center gap-1.5 px-3.5 py-2 border border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-lg text-xs font-semibold transition-colors"
          >
            <Send size={13} /> Request Custom Itinerary from HQ
          </Link>
          <Link
            href="/packages"
            className="flex items-center gap-1.5 px-3.5 py-2 bg-cyan-600 text-white rounded-lg text-xs font-semibold hover:bg-cyan-700 transition-colors"
          >
            My Packages
          </Link>
        </div>
      </div>

      {/* Zero-Leakage Guarantee Strip */}
      <div className="bg-cyan-50/70 border border-cyan-200 rounded-xl px-4 py-3 flex items-center gap-3 text-xs text-cyan-950">
        <ShieldCheck size={18} className="text-cyan-700 shrink-0" />
        <div>
          <strong>Data Isolation Active:</strong> HQ vendor contracts, land costs, and negotiated supplier margins are completely stripped. You see customer-facing itinerary content + optional B2B net rate, and sell under <strong>{brand.brandName}</strong>.
        </div>
      </div>

      {/* Search */}
      <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 max-w-md">
        <Search size={16} className="text-slate-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search HQ destination, duration, package..."
          className="bg-transparent border-none outline-none text-sm w-full"
        />
      </div>

      {/* Catalog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((pkg) => {
          const isCloned = Boolean(pkg.clonedPrice);
          const margin = pkg.b2bReferenceRate
            ? (pkg.clonedPrice || pkg.suggestedRetailPrice) - pkg.b2bReferenceRate
            : null;
          return (
            <div
              key={pkg.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col hover:border-cyan-300 transition-colors shadow-xs"
            >
              <div className="relative h-44 bg-slate-100">
                <img
                  src={pkg.heroImage}
                  alt={pkg.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-900/80 text-white">
                    {pkg.durationNights}N / {pkg.durationDays}D
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/95 text-slate-800">
                    {pkg.category}
                  </span>
                </div>
                {isCloned && (
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-600 text-white shadow">
                    ✓ Cloned to Catalog
                  </span>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs text-cyan-700 font-semibold">
                    <MapPin size={12} /> {pkg.destination}
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 leading-snug">{pkg.name}</h3>
                  <ul className="space-y-1 text-xs text-slate-500 pt-1">
                    {pkg.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-1.5">
                        <Check size={11} className="text-emerald-600 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-3">
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {pkg.b2bReferenceRate && (
                      <div className="bg-slate-50 rounded-lg p-2 border border-slate-100">
                        <p className="text-[10px] text-slate-400 uppercase font-bold">HQ B2B Net</p>
                        <p className="font-bold text-slate-700">{formatCurrency(pkg.b2bReferenceRate)}</p>
                      </div>
                    )}
                    <div className="bg-cyan-50/70 rounded-lg p-2 border border-cyan-100">
                      <p className="text-[10px] text-cyan-700 uppercase font-bold">
                        {isCloned ? "Your Selling Price" : "Suggested Retail"}
                      </p>
                      <p className="font-bold text-cyan-900">
                        {formatCurrency(pkg.clonedPrice || pkg.suggestedRetailPrice)}
                      </p>
                    </div>
                  </div>

                  {margin !== null && (
                    <p className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
                      <Sparkles size={11} /> Estimated Partner Margin: {formatCurrency(margin)} per adult
                    </p>
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setCloneTarget(pkg);
                        setRetailInput(String(pkg.clonedPrice || pkg.suggestedRetailPrice));
                      }}
                      className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                        isCloned
                          ? "bg-slate-100 hover:bg-slate-200 text-slate-800"
                          : "bg-cyan-600 hover:bg-cyan-700 text-white"
                      }`}
                    >
                      <CopyCheck size={14} />
                      {isCloned ? "Update Price" : "1-Click Clone & Price"}
                    </button>

                    {isCloned && (
                      <button
                        type="button"
                        onClick={() => {
                          const shareUrl = `${
                            process.env.NEXT_PUBLIC_SITE_URL || "https://letslivetours.com"
                          }/packages/${pkg.slug}?partner=${brand.slug}`;
                          navigator.clipboard?.writeText(shareUrl).catch(() => {});
                          flashToast(`Copied white-label link for ${brand.brandName}`);
                        }}
                        className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 cursor-pointer"
                        title="Copy White-Label Share Link"
                      >
                        <Copy size={14} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Clone & Price Modal */}
      {cloneTarget && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleConfirmClone}
            className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-md p-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Clone to {brand.brandName}</h3>
              <button type="button" onClick={() => setCloneTarget(null)} className="text-slate-400">
                <X size={16} />
              </button>
            </div>

            <p className="text-xs font-semibold text-slate-700">{cloneTarget.name}</p>

            {cloneTarget.b2bReferenceRate && (
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs flex justify-between">
                <span className="text-slate-500">HQ B2B Net Rate:</span>
                <strong className="text-slate-800">{formatCurrency(cloneTarget.b2bReferenceRate)}</strong>
              </div>
            )}

            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1">
                Your Customer Selling Price (₹ per person) *
              </label>
              <div className="relative">
                <IndianRupee size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="number"
                  required
                  value={retailInput}
                  onChange={(e) => setRetailInput(e.target.value)}
                  className="w-full pl-8 pr-3 py-2.5 border border-slate-200 rounded-xl text-sm font-bold"
                />
              </div>
              {cloneTarget.b2bReferenceRate && retailInput && (
                <p className="text-xs font-semibold text-emerald-700 mt-1.5">
                  Your Markup Profit:{" "}
                  {formatCurrency((Number(retailInput) || 0) - cloneTarget.b2bReferenceRate)}
                </p>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setCloneTarget(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 text-slate-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-cyan-600 text-white hover:bg-cyan-700 cursor-pointer"
              >
                Save &amp; Publish White-Label Package
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
