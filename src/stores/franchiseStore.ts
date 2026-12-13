import { create } from "zustand";

export type FranchisePlanTier = "Starter" | "Pro" | "Enterprise";
export type FranchiseSubscriptionStatus = "active" | "grace" | "locked";

export interface FranchiseBrandConfig {
  tenantId: string;
  slug: string;
  brandName: string;
  brandPrefix: string;
  brandSuffix: string;
  tagline: string;
  logoUrl: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  supportPhone: string;
  supportEmail: string;
  officeAddress: string;
  gstin: string;
  bankAccountName: string;
  bankAccountNumber: string;
  bankIfsc: string;
  bankName: string;
  planTier: FranchisePlanTier;
  seatLimit: number;
  usedSeats: number;
  subscriptionStatus: FranchiseSubscriptionStatus;
  expiresAt: string;
  graceDaysLeft: number;
}

export interface MasterCatalogPackage {
  id: string;
  name: string;
  slug: string;
  destination: string;
  durationNights: number;
  durationDays: number;
  category: string;
  suggestedRetailPrice: number;
  b2bReferenceRate?: number;
  highlights: string[];
  heroImage: string;
  includesFlights: boolean;
  isInternational: boolean;
  clonedPrice?: number;
  clonedAt?: string;
}

export interface FranchiseItineraryRequest {
  id: string;
  destination: string;
  nights: number;
  days: number;
  travelStyle: "family" | "honeymoon" | "group" | "luxury" | "budget" | "adventure";
  paxSummary: string;
  targetSellingBudget: number;
  purpose: "catalog-ad" | "specific-lead";
  requirementsNotes: string;
  status: "pending" | "in-progress" | "fulfilled" | "rejected";
  fulfilledPackageName?: string;
  b2bNetRate?: number;
  suggestedSellingPrice?: number;
  adminRemarks?: string;
  createdAt: string;
  fulfilledAt?: string;
}

export interface FranchiseSettlementRecord {
  id: string;
  bookingId: string;
  guestName: string;
  packageName: string;
  razorpayPaymentId: string;
  grossCollected: number;
  pgFeeDeduction: number;
  b2bCostDeduction: number;
  netPayable: number;
  status: "pending" | "reimbursed";
  utrNumber?: string;
  collectedAt: string;
  settledAt?: string;
}

interface FranchiseState {
  brand: FranchiseBrandConfig;
  masterCatalog: MasterCatalogPackage[];
  itineraryRequests: FranchiseItineraryRequest[];
  settlements: FranchiseSettlementRecord[];
  updateBrand: (patch: Partial<FranchiseBrandConfig>) => void;
  cloneMasterPackage: (id: string, retailPrice: number) => void;
  submitItineraryRequest: (
    req: Omit<FranchiseItineraryRequest, "id" | "status" | "createdAt">
  ) => void;
  simulateHqFulfillRequest: (id: string, b2bNetRate: number, suggestedSellingPrice: number) => void;
  resetFranchiseDemo: () => void;
}

const STORAGE_KEY = "letslive_franchise_portal_state_v2";

const DEFAULT_BRAND: FranchiseBrandConfig = {
  tenantId: "tenant-happy-001",
  slug: "happy-holidays",
  brandName: "Happy Holidays",
  brandPrefix: "Happy",
  brandSuffix: "Holidays",
  tagline: "Every Journey, A Memory Forever",
  logoUrl: "/happy-holidays-logo.svg",
  primaryColor: "#004d5e",
  secondaryColor: "#007a96",
  accentColor: "#F5A623",
  supportPhone: "+91 98200 55443",
  supportEmail: "hello@happyholidays.example",
  officeAddress: "Baner High Street, Pune, Maharashtra 411045",
  gstin: "27AABCA1234F1Z9",
  bankAccountName: "HAPPY HOLIDAYS LLP",
  bankAccountNumber: "004205009182",
  bankIfsc: "ICIC0000042",
  bankName: "ICICI Bank · Baner Branch",
  planTier: "Pro",
  seatLimit: 3,
  usedSeats: 2,
  subscriptionStatus: "active",
  expiresAt: "2027-03-31",
  graceDaysLeft: 3,
};

const INITIAL_MASTER_CATALOG: MasterCatalogPackage[] = [
  {
    id: "HQ-PKG-101",
    name: "Vietnam 6N 7D — Hanoi, Halong Bay Cruise, Da Nang & Ba Na Hills",
    slug: "vietnam-6n-7d-highlights",
    destination: "Vietnam",
    durationNights: 6,
    durationDays: 7,
    category: "International · Best Seller",
    suggestedRetailPrice: 54999,
    b2bReferenceRate: 46500,
    highlights: ["4-Star Stays + Daily Breakfast", "Overnight Halong Cruise", "Golden Bridge & Cable Car"],
    heroImage: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80",
    includesFlights: false,
    isInternational: true,
    clonedPrice: 56500,
    clonedAt: "2026-12-02T10:15:00Z",
  },
  {
    id: "HQ-PKG-102",
    name: "Bali 5N 6D | Kuta & Ubud — From Sacred Sites to Beach Side",
    slug: "bali-5n-6d-kuta-ubud",
    destination: "Bali",
    durationNights: 5,
    durationDays: 6,
    category: "Honeymoon & Family",
    suggestedRetailPrice: 44999,
    b2bReferenceRate: 38200,
    highlights: ["Ubud Pool Villa + Kuta 4-Star Resort", "Uluwatu Kecak Dance & Nusa Penida", "Private Airport Transfers"],
    heroImage: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
    includesFlights: false,
    isInternational: true,
  },
  {
    id: "HQ-PKG-103",
    name: "Kashmir Paradise 5N 6D — Srinagar Houseboat, Gulmarg & Pahalgam",
    slug: "kashmir-paradise-5n-6d",
    destination: "Kashmir",
    durationNights: 5,
    durationDays: 6,
    category: "Domestic · Family",
    suggestedRetailPrice: 26999,
    b2bReferenceRate: 21800,
    highlights: ["Dal Lake Shikara Ride", "Gulmarg Gondola Phase 1 Support", "Innova Crysta All-Inclusive"],
    heroImage: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=800&q=80",
    includesFlights: false,
    isInternational: false,
  },
  {
    id: "HQ-PKG-104",
    name: "Dubai 4N 5D Luxury Explorer — Burj Khalifa, Desert Safari & Marina Cruise",
    slug: "dubai-4n-5d-luxury-explorer",
    destination: "Dubai",
    durationNights: 4,
    durationDays: 5,
    category: "International · Short Haul",
    suggestedRetailPrice: 48500,
    b2bReferenceRate: 41000,
    highlights: ["30-Day UAE Tourist Visa Included", "Burj Khalifa 124th/125th Non-Prime", "Dhow Marina Dinner Cruise"],
    heroImage: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
    includesFlights: false,
    isInternational: true,
  },
];

const INITIAL_REQUESTS: FranchiseItineraryRequest[] = [
  {
    id: "REQ-HQ-204",
    destination: "Thailand (Phuket & Krabi)",
    nights: 5,
    days: 6,
    travelStyle: "honeymoon",
    paxSummary: "General Ad Campaign (Couples)",
    targetSellingBudget: 38000,
    purpose: "catalog-ad",
    requirementsNotes: "Need 4-star beachfront hotels, Phi Phi speedboat tour & white-label share link for Instagram Reels ads.",
    status: "fulfilled",
    fulfilledPackageName: "Phuket & Krabi 5N 6D — Honeymoon Special (HQ Fulfilled)",
    b2bNetRate: 31500,
    suggestedSellingPrice: 38999,
    adminRemarks: "Cloned into your Franchise Catalog without HQ vendor costs. Ready to advertise & sell!",
    createdAt: "2026-12-06T09:30:00Z",
    fulfilledAt: "2026-12-07T14:20:00Z",
  },
  {
    id: "REQ-HQ-205",
    destination: "Singapore + Bintan Island",
    nights: 5,
    days: 6,
    travelStyle: "family",
    paxSummary: "6 Adults + 2 Children",
    targetSellingBudget: 78000,
    purpose: "specific-lead",
    requirementsNotes: "Includes Universal Studios Express Pass, Night Safari & Marina Bay Sands SkyPark.",
    status: "in-progress",
    createdAt: "2026-12-09T11:45:00Z",
  },
];

const INITIAL_SETTLEMENTS: FranchiseSettlementRecord[] = [
  {
    id: "PAYOUT-901",
    bookingId: "FR-2026-0041",
    guestName: "Mrs. Ananya Deshpande",
    packageName: "Vietnam 6N 7D — Hanoi, Halong & Da Nang",
    razorpayPaymentId: "pay_Q8xK2194LmPz09",
    grossCollected: 113000,
    pgFeeDeduction: 2260,
    b2bCostDeduction: 0,
    netPayable: 110740,
    status: "reimbursed",
    utrNumber: "ICICR520261208993102",
    collectedAt: "2026-12-04T13:15:00Z",
    settledAt: "2026-12-07T16:40:00Z",
  },
  {
    id: "PAYOUT-902",
    bookingId: "FR-2026-0042",
    guestName: "Mr. Vivek Kulkarni",
    packageName: "Bali 5N 6D | Kuta & Ubud (Advance 50%)",
    razorpayPaymentId: "pay_Q9mN8832TzXa41",
    grossCollected: 48000,
    pgFeeDeduction: 960,
    b2bCostDeduction: 0,
    netPayable: 47040,
    status: "pending",
    collectedAt: "2026-12-09T18:20:00Z",
  },
];

function persist(state: Pick<FranchiseState, "brand" | "masterCatalog" | "itineraryRequests" | "settlements">) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

function loadInitial() {
  if (typeof window !== "undefined") {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.brand) return parsed;
      }
    } catch {}
  }
  return {
    brand: DEFAULT_BRAND,
    masterCatalog: INITIAL_MASTER_CATALOG,
    itineraryRequests: INITIAL_REQUESTS,
    settlements: INITIAL_SETTLEMENTS,
  };
}

export const useFranchiseStore = create<FranchiseState>((set, get) => {
  const init = loadInitial();
  return {
    brand: init.brand,
    masterCatalog: init.masterCatalog,
    itineraryRequests: init.itineraryRequests,
    settlements: init.settlements,

    updateBrand: (patch) => {
      const nextBrand = { ...get().brand, ...patch };
      const next = { ...get(), brand: nextBrand };
      set({ brand: nextBrand });
      persist(next);
    },

    cloneMasterPackage: (id, retailPrice) => {
      const nextCatalog = get().masterCatalog.map((pkg) =>
        pkg.id === id
          ? { ...pkg, clonedPrice: retailPrice, clonedAt: new Date().toISOString() }
          : pkg
      );
      set({ masterCatalog: nextCatalog });
      persist({
        brand: get().brand,
        masterCatalog: nextCatalog,
        itineraryRequests: get().itineraryRequests,
        settlements: get().settlements,
      });
    },

    submitItineraryRequest: (req) => {
      const newReq: FranchiseItineraryRequest = {
        ...req,
        id: `REQ-HQ-${206 + get().itineraryRequests.length}`,
        status: "pending",
        createdAt: new Date().toISOString(),
      };
      const nextReqs = [newReq, ...get().itineraryRequests];
      set({ itineraryRequests: nextReqs });
      persist({
        brand: get().brand,
        masterCatalog: get().masterCatalog,
        itineraryRequests: nextReqs,
        settlements: get().settlements,
      });
    },

    simulateHqFulfillRequest: (id, b2bNetRate, suggestedSellingPrice) => {
      const now = new Date().toISOString();
      const target = get().itineraryRequests.find((r) => r.id === id);
      if (!target) return;
      const pkgName = `${target.destination} ${target.nights}N ${target.days}D — Ready to Advertise`;
      const nextReqs = get().itineraryRequests.map((r) =>
        r.id === id
          ? {
              ...r,
              status: "fulfilled" as const,
              fulfilledPackageName: pkgName,
              b2bNetRate,
              suggestedSellingPrice,
              adminRemarks: "HQ fulfilled & pushed white-label copy to your Franchise Catalog.",
              fulfilledAt: now,
            }
          : r
      );
      const newCatalogItem: MasterCatalogPackage = {
        id: `HQ-FUL-${Date.now()}`,
        name: pkgName,
        slug: pkgName.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        destination: target.destination,
        durationNights: target.nights,
        durationDays: target.days,
        category: `Requested (${target.travelStyle})`,
        suggestedRetailPrice: suggestedSellingPrice,
        b2bReferenceRate: b2bNetRate,
        highlights: ["Requested Itinerary Fulfilled by HQ", "Zero HQ Vendor Cost Leakage", "White-Label PDF & Web Link Ready"],
        heroImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
        includesFlights: false,
        isInternational: true,
        clonedPrice: suggestedSellingPrice,
        clonedAt: now,
      };
      const nextCatalog = [newCatalogItem, ...get().masterCatalog];
      set({ itineraryRequests: nextReqs, masterCatalog: nextCatalog });
      persist({
        brand: get().brand,
        masterCatalog: nextCatalog,
        itineraryRequests: nextReqs,
        settlements: get().settlements,
      });
    },

    resetFranchiseDemo: () => {
      const fresh = {
        brand: DEFAULT_BRAND,
        masterCatalog: INITIAL_MASTER_CATALOG,
        itineraryRequests: INITIAL_REQUESTS,
        settlements: INITIAL_SETTLEMENTS,
      };
      set(fresh);
      persist(fresh);
    },
  };
});

export function getActiveFranchiseBrand(): FranchiseBrandConfig {
  try {
    return useFranchiseStore.getState().brand || DEFAULT_BRAND;
  } catch {
    return DEFAULT_BRAND;
  }
}

export function resolveFranchisePdfLogo(logoUrl?: string): string {
  const url = (logoUrl || "/happy-holidays-logo.svg").trim();
  if (!url) return typeof window !== "undefined" && window.location?.origin ? `${window.location.origin}/happy-holidays-logo.svg` : "/happy-holidays-logo.svg";
  if (url.startsWith("data:") || url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }
  const clean = url.startsWith("/") ? url : `/${url}`;
  if (typeof window !== "undefined" && window.location?.origin) {
    return `${window.location.origin}${clean}`;
  }
  return clean;
}
