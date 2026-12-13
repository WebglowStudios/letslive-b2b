"use client";

import Link from "next/link";
import { Landmark, CheckCircle2, Clock, ShieldCheck, IndianRupee, ArrowRight } from "lucide-react";
import { useFranchiseStore } from "@/stores/franchiseStore";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function FranchiseSettlementsPage() {
  const { brand, settlements } = useFranchiseStore();

  const totalGross = settlements.reduce((s, x) => s + x.grossCollected, 0);
  const totalPgFee = settlements.reduce((s, x) => s + x.pgFeeDeduction, 0);
  const totalReimbursed = settlements
    .filter((s) => s.status === "reimbursed")
    .reduce((s, x) => s + x.netPayable, 0);
  const totalPending = settlements
    .filter((s) => s.status === "pending")
    .reduce((s, x) => s + x.netPayable, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Razorpay Collections &amp; HQ Reimbursements</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Online customer payments are collected on LetsLive Tours&apos; central Razorpay gateway and reimbursed to <strong>{brand.brandName}</strong>.
          </p>
        </div>
        <Link
          href="/settings"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-slate-200 bg-white text-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-50"
        >
          Update Payout Bank Account <ArrowRight size={13} />
        </Link>
      </div>

      {/* 4 KPI Cards matching LetsLive Admin Finance styling */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-xs font-medium text-slate-500">Gross Razorpay Collected</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{formatCurrency(totalGross)}</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-xs font-medium text-slate-500">PG Gateway Deduction (~2%)</p>
          <p className="text-2xl font-bold text-red-600 mt-1">-{formatCurrency(totalPgFee)}</p>
        </div>
        <div className="bg-white rounded-xl border border-emerald-200 bg-emerald-50/40 p-5">
          <p className="text-xs font-medium text-emerald-700">Reimbursed to Your Bank</p>
          <p className="text-2xl font-bold text-emerald-700 mt-1">{formatCurrency(totalReimbursed)}</p>
        </div>
        <div className="bg-white rounded-xl border border-amber-200 bg-amber-50/40 p-5">
          <p className="text-xs font-medium text-amber-800">Pending HQ Reimbursement</p>
          <p className="text-2xl font-bold text-amber-700 mt-1">{formatCurrency(totalPending)}</p>
        </div>
      </div>

      {/* Destination Payout Bank Strip */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-cyan-50 text-cyan-700 flex items-center justify-center shrink-0">
            <Landmark size={18} />
          </div>
          <div>
            <p className="font-bold text-slate-800">Payout Bank Account: {brand.bankAccountName}</p>
            <p className="text-slate-500">
              {brand.bankName} · A/C <span className="font-mono font-semibold">{brand.bankAccountNumber}</span> · IFSC{" "}
              <span className="font-mono font-semibold">{brand.bankIfsc}</span>
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
          <ShieldCheck size={12} /> Verified for HQ Payouts
        </span>
      </div>

      {/* Table matching Operations Finance */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-xs font-medium text-slate-500 uppercase tracking-wider">
                <th className="px-5 py-3">Booking</th>
                <th className="px-5 py-3">Guest &amp; Package</th>
                <th className="px-5 py-3">Razorpay Payment ID</th>
                <th className="px-5 py-3">Collected</th>
                <th className="px-5 py-3">PG Fee</th>
                <th className="px-5 py-3">Net Payable</th>
                <th className="px-5 py-3">Status / UTR</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {settlements.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <p className="font-mono font-bold text-cyan-700">{s.bookingId}</p>
                    <p className="text-[11px] text-slate-400">{formatDate(s.collectedAt)}</p>
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-800">{s.guestName}</p>
                    <p className="text-xs text-slate-500 max-w-xs truncate">{s.packageName}</p>
                  </td>
                  <td className="px-5 py-4 font-mono text-xs text-slate-600">{s.razorpayPaymentId}</td>
                  <td className="px-5 py-4 font-semibold text-slate-800">{formatCurrency(s.grossCollected)}</td>
                  <td className="px-5 py-4 text-red-600 text-xs">-{formatCurrency(s.pgFeeDeduction)}</td>
                  <td className="px-5 py-4 font-bold text-emerald-700">
                    <span className="inline-flex items-center gap-0.5">
                      <IndianRupee size={13} />
                      {s.netPayable.toLocaleString("en-IN")}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    {s.status === "reimbursed" ? (
                      <div>
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-700">
                          <CheckCircle2 size={11} /> Reimbursed
                        </span>
                        <p className="text-[10px] font-mono text-slate-500 mt-1">UTR: {s.utrNumber}</p>
                      </div>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800">
                        <Clock size={11} /> Pending Settlement
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
