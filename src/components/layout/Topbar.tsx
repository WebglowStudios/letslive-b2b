"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuthStore } from "@/stores/authStore";
import { useFranchiseStore } from "@/stores/franchiseStore";
import { Bell, Search, Menu, ShieldCheck, AlertTriangle } from "lucide-react";
import { usePathname } from "next/navigation";
import { UniversalSearchModal } from "@/components/ui/UniversalSearchModal";

const pageTitles: Record<string, string> = {
  "/": "Franchise Dashboard",
  "/bookings": "Bookings",
  "/destinations": "HQ Destinations Catalog",
  "/packages": "Packages",
  "/master-catalog": "HQ Master Catalog (Clone & Sell)",
  "/itinerary-requests": "Request Itinerary from Super Admin",
  "/settlements": "Razorpay Collections & HQ Reimbursements",
  "/users": "Users",
  "/staff": "Staff & Seat Quota",
  "/enquiries": "Enquiries",
  "/settings": "Brand & Plan Settings",
  "/activity": "Activity Logs",
  "/performance": "Performance & Targets",
  "/operations": "Operations",
  "/finance": "Finance & Installments",
  "/micro-bookings/enquiries/pipeline": "Micro Enquiries Pipeline (Testing)",
  "/micro-bookings/enquiries": "Micro Enquiries (Testing)",
  "/micro-bookings/ops": "Micro Ops & P&L (Testing)",
  "/micro-bookings/new": "Create Micro Booking (Testing)",
  "/micro-bookings": "Micro Bookings (Testing)",
};

export default function Topbar({ onMenuClick }: { onMenuClick?: () => void }) {
  const { user } = useAuthStore();
  const brand = useFranchiseStore((s) => s.brand);
  const pathname = usePathname();
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsSearchModalOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const getTitle = () => {
    for (const [path, title] of Object.entries(pageTitles)) {
      if (path === "/" && pathname === "/") return title;
      if (path !== "/" && pathname.startsWith(path)) return title;
    }
    return "Franchise Dashboard";
  };

  return (
    <>
      <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-30">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-500"
          >
            <Menu size={20} />
          </button>
          <h1 className="text-lg font-semibold text-slate-900 truncate">{getTitle()}</h1>
          <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-cyan-50 text-cyan-800 border border-cyan-200">
            {brand.logoUrl ? (
              <img src={brand.logoUrl} alt={brand.brandName} className="h-4 w-4 rounded object-contain bg-white" />
            ) : (
              <ShieldCheck size={12} />
            )}
            {brand.brandName} ({brand.planTier} · {brand.usedSeats}/{brand.seatLimit} Seats)
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsSearchModalOpen(true)}
            className="flex items-center gap-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200/80 rounded-xl px-3 py-2 w-48 sm:w-72 text-left transition-all group shadow-xs cursor-pointer"
            title="Search unified ID, booking, enquiry, phone, or customer (Cmd+K)"
          >
            <Search size={16} className="text-slate-400 group-hover:text-cyan-600 transition-colors shrink-0" />
            <span className="text-xs font-medium text-slate-400 group-hover:text-slate-600 truncate flex-1">
              Search partner leads, bookings...
            </span>
            <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-bold text-slate-400 bg-white border border-slate-200 rounded shadow-xs">
              ⌘K
            </kbd>
          </button>

          <button className="relative p-2 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors">
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          {user && (
            <div className="flex items-center gap-2 pl-3 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-slate-700">{user.firstName}</p>
                <p className="text-[11px] text-slate-400 capitalize">{user.role}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-cyan-600 flex items-center justify-center text-white text-xs font-bold shadow-xs">
                {user.firstName?.[0]}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Subscription Grace / Lockout Kill-Switch Banner (3-Day Grace Rule) */}
      {brand.subscriptionStatus !== "active" && (
        <div
          className={`px-6 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2 border-b ${
            brand.subscriptionStatus === "locked"
              ? "bg-red-600 text-white border-red-700"
              : "bg-amber-50 text-amber-900 border-amber-200"
          }`}
        >
          <span className="flex items-center gap-2 font-semibold">
            <AlertTriangle size={14} />
            {brand.subscriptionStatus === "locked"
              ? "Account Locked — 3-day grace period ended. New itinerary & booking creation disabled until renewal."
              : `Subscription Grace Period — ${brand.graceDaysLeft} day(s) remaining before write actions auto-lock.`}
          </span>
          <Link
            href="/settings"
            className={`px-3 py-1 rounded-lg font-bold ${
              brand.subscriptionStatus === "locked"
                ? "bg-white text-red-700 hover:bg-red-50"
                : "bg-amber-600 text-white hover:bg-amber-700"
            }`}
          >
            Renew Plan Now
          </Link>
        </div>
      )}

      <UniversalSearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
      />
    </>
  );
}
