"use client";

import { useRef, useState } from "react";
import {
  Palette,
  Mail,
  ShieldCheck,
  Landmark,
  Check,
  RotateCcw,
  Upload,
  Image as ImageIcon,
  Globe,
  FileText,
} from "lucide-react";
import RoleGuard from "@/components/guards/RoleGuard";
import {
  FranchisePlanTier,
  FranchiseSubscriptionStatus,
  useFranchiseStore,
} from "@/stores/franchiseStore";

export default function SettingsPage() {
  const { brand, updateBrand, resetFranchiseDemo } = useFranchiseStore();
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const flashSaved = (msg: string) => {
    setSavedMsg(msg);
    setTimeout(() => setSavedMsg(null), 2600);
  };

  function handleLogoUpload(file?: File) {
    if (!file) return;
    setUploadingLogo(true);
    const reader = new FileReader();
    reader.onload = () => {
      const rawDataUrl = String(reader.result || "");
      const img = new Image();
      img.onload = () => {
        try {
          const maxDim = 360;
          const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
          const w = Math.max(1, Math.round((img.width || 180) * scale));
          const h = Math.max(1, Math.round((img.height || 80) * scale));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          if (ctx) {
            ctx.clearRect(0, 0, w, h);
            ctx.drawImage(img, 0, 0, w, h);
            const pngDataUrl = canvas.toDataURL("image/png");
            updateBrand({ logoUrl: pngDataUrl });
            flashSaved("Custom logo applied to Admin Web, Client Links & all PDFs!");
          } else {
            updateBrand({ logoUrl: rawDataUrl });
            flashSaved("Custom logo saved!");
          }
        } catch {
          updateBrand({ logoUrl: rawDataUrl });
          flashSaved("Custom logo saved!");
        } finally {
          setUploadingLogo(false);
        }
      };
      img.onerror = () => {
        updateBrand({ logoUrl: rawDataUrl });
        setUploadingLogo(false);
        flashSaved("Logo saved!");
      };
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  }

  return (
    <RoleGuard permission="settings.view">
      <div className="max-w-4xl mx-auto space-y-6">
        {savedMsg && (
          <div className="fixed bottom-5 right-5 z-50 bg-emerald-600 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2">
            <Check size={14} /> {savedMsg}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-slate-800">
              White-Label Brand, Payout &amp; Plan Settings
            </h1>
            <p className="text-sm text-slate-500">
              Your uploaded logo, colors &amp; business details immediately replace webpage headers, Tax Invoices, Quotations, Vouchers &amp; Package PDFs
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              resetFranchiseDemo();
              flashSaved("Restored default Apex Holidays preview branding");
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw size={13} /> Reset Preview
          </button>
        </div>

        {/* White-Label Brand Logo & Live Cross-Surface Preview */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-cyan-50 flex items-center justify-center">
              <Palette size={18} className="text-cyan-600" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-700">
                Brand Logo &amp; White-Label Identity
              </h2>
              <p className="text-xs text-slate-400">
                Upload your agency PNG/JPG logo — automatically injected into webpages &amp; generated PDFs
              </p>
            </div>
          </div>

          {/* Logo Upload Studio */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-32 h-20 rounded-xl bg-white border border-slate-200 flex items-center justify-center p-2 shrink-0 overflow-hidden">
              {brand.logoUrl ? (
                <img
                  src={brand.logoUrl}
                  alt={brand.brandName}
                  className="max-h-full max-w-full object-contain"
                />
              ) : (
                <ImageIcon size={24} className="text-slate-300" />
              )}
            </div>

            <div className="flex-1 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/svg+xml"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleLogoUpload(f);
                    e.target.value = "";
                  }}
                />
                <button
                  type="button"
                  disabled={uploadingLogo}
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-cyan-600 text-white text-xs font-semibold hover:bg-cyan-700 cursor-pointer disabled:opacity-60"
                >
                  <Upload size={13} />
                  {uploadingLogo ? "Converting Logo..." : "Upload Brand Logo (PNG / JPG)"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateBrand({ logoUrl: "/logo.png" });
                    flashSaved("Reverted to default logo");
                  }}
                  className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Use Default Logo
                </button>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                  Or Paste Public Logo Image URL
                </label>
                <input
                  type="text"
                  value={brand.logoUrl.startsWith("data:") ? "(Uploaded Custom PNG Data URL)" : brand.logoUrl}
                  onChange={(e) => {
                    if (!brand.logoUrl.startsWith("data:")) {
                      updateBrand({ logoUrl: e.target.value });
                    }
                  }}
                  readOnly={brand.logoUrl.startsWith("data:")}
                  placeholder="https://.../brand-logo.png"
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs bg-white font-mono"
                />
              </div>
            </div>
          </div>

          {/* Brand Fields + Colors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Full Brand Name</label>
              <input
                type="text"
                value={brand.brandName}
                onChange={(e) => {
                  const full = e.target.value;
                  const parts = full.trim().split(/\s+/);
                  updateBrand({
                    brandName: full,
                    brandPrefix: parts[0] || full,
                    brandSuffix: parts.slice(1).join(" ") || "Partner",
                  });
                }}
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Tagline</label>
              <input
                type="text"
                value={brand.tagline}
                onChange={(e) => updateBrand({ tagline: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Support Email</label>
              <input
                type="email"
                value={brand.supportEmail}
                onChange={(e) => updateBrand({ supportEmail: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Support Phone</label>
              <input
                type="text"
                value={brand.supportPhone}
                onChange={(e) => updateBrand({ supportPhone: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">GSTIN (Optional)</label>
              <input
                type="text"
                value={brand.gstin}
                onChange={(e) => updateBrand({ gstin: e.target.value.toUpperCase() })}
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm font-mono uppercase"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Office Address</label>
              <input
                type="text"
                value={brand.officeAddress}
                onChange={(e) => updateBrand({ officeAddress: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Primary Theme Color</label>
              <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-3 py-2">
                <input
                  type="color"
                  value={brand.primaryColor}
                  onChange={(e) => updateBrand({ primaryColor: e.target.value })}
                  className="w-8 h-7 rounded cursor-pointer border-0 bg-transparent"
                />
                <span className="text-xs font-mono text-slate-700">{brand.primaryColor}</span>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Accent Color</label>
              <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-3 py-2">
                <input
                  type="color"
                  value={brand.accentColor}
                  onChange={(e) => updateBrand({ accentColor: e.target.value })}
                  className="w-8 h-7 rounded cursor-pointer border-0 bg-transparent"
                />
                <span className="text-xs font-mono text-slate-700">{brand.accentColor}</span>
              </div>
            </div>
          </div>

          {/* Live 2-Surface Brand Replacement Preview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
            <div className="rounded-xl border border-slate-200 p-3.5 bg-slate-50/70 space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                <Globe size={11} /> Live Client Webpage Header Preview
              </p>
              <div
                className="rounded-lg bg-white border border-slate-200 px-3 py-2.5 flex items-center justify-between"
                style={{ borderTopWidth: 3, borderTopColor: brand.primaryColor }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <img src={brand.logoUrl} alt={brand.brandName} className="h-8 w-auto object-contain shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">{brand.brandName}</p>
                    <p className="text-[10px] text-slate-400 truncate">{brand.tagline}</p>
                  </div>
                </div>
                <span
                  className="px-2 py-0.5 rounded text-[9px] font-bold text-white shrink-0"
                  style={{ backgroundColor: brand.primaryColor }}
                >
                  Book Online
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 p-3.5 bg-slate-50/70 space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                <FileText size={11} /> Live PDF / Tax Invoice Header Preview
              </p>
              <div
                className="rounded-lg bg-white border border-slate-200 px-3 py-2.5 flex items-center justify-between"
                style={{ borderTopWidth: 3, borderTopColor: brand.accentColor }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <img src={brand.logoUrl} alt={brand.brandName} className="h-8 w-auto object-contain shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">{brand.brandName}</p>
                    <p className="text-[10px] text-slate-500 truncate">
                      GSTIN: {brand.gstin || "N/A"} · {brand.supportPhone}
                    </p>
                  </div>
                </div>
                <span className="text-[10px] font-extrabold text-slate-800 uppercase shrink-0">
                  TAX INVOICE
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => flashSaved("White-label logo & brand settings saved!")}
            className="px-4 py-2 rounded-xl bg-cyan-600 text-white text-xs font-semibold hover:bg-cyan-700 cursor-pointer"
          >
            Save Brand Profile
          </button>
        </div>

        {/* HQ Razorpay Reimbursement Bank Account */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center">
              <Landmark size={18} className="text-emerald-600" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-700">
                Bank Account for HQ Razorpay Reimbursements
              </h2>
              <p className="text-xs text-slate-400">
                Customer payments collected on LetsLive Razorpay are settled to this bank account (and shown on your Invoices)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Account Holder / Legal Name</label>
              <input
                value={brand.bankAccountName}
                onChange={(e) => updateBrand({ bankAccountName: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Bank &amp; Branch</label>
              <input
                value={brand.bankName}
                onChange={(e) => updateBrand({ bankName: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Account Number</label>
              <input
                value={brand.bankAccountNumber}
                onChange={(e) => updateBrand({ bankAccountNumber: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">IFSC Code</label>
              <input
                value={brand.bankIfsc}
                onChange={(e) => updateBrand({ bankIfsc: e.target.value.toUpperCase() })}
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm font-mono uppercase"
              />
            </div>
          </div>
        </div>

        {/* Subscription Plan, Seat Quota & 3-Day Lockout Preview */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-indigo-50 flex items-center justify-center">
              <ShieldCheck size={18} className="text-indigo-600" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-700">
                Subscription Plan, Staff Seats &amp; Auto-Lockout Simulator
              </h2>
              <p className="text-xs text-slate-400">
                Single-Login Lock active · 3-Day Grace before automated lockout on expiry
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Active Plan Tier</label>
              <select
                value={brand.planTier}
                onChange={(e) => {
                  const tier = e.target.value as FranchisePlanTier;
                  const limit = tier === "Starter" ? 1 : tier === "Pro" ? 3 : 10;
                  updateBrand({ planTier: tier, seatLimit: limit });
                  flashSaved(`Switched preview to ${tier} Plan (${limit} seats)`);
                }}
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm bg-white"
              >
                <option value="Starter">Starter Plan (1 User Seat)</option>
                <option value="Pro">Pro Plan (3 User Seats + Micro Bookings)</option>
                <option value="Enterprise">Enterprise Plan (10 User Seats + Full RBAC)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Preview Subscription State</label>
              <select
                value={brand.subscriptionStatus}
                onChange={(e) => {
                  updateBrand({ subscriptionStatus: e.target.value as FranchiseSubscriptionStatus });
                }}
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm bg-white"
              >
                <option value="active">Active (All Modules Unlocked)</option>
                <option value="grace">Grace Period (3-Day Expiry Warning Banner)</option>
                <option value="locked">Locked (Day 4+ Write Lockout Enforced)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Platform Email Info */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center">
              <Mail size={18} className="text-slate-600" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-700">Automated Transactional Emails</h2>
              <p className="text-xs text-slate-400">
                Sent centrally via LetsLive Platform Mailer (no custom domain or SMTP required), displaying{" "}
                <strong>{brand.brandName}</strong> &amp; Reply-To <span className="font-mono">{brand.supportEmail}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </RoleGuard>
  );
}
