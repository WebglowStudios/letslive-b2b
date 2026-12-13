import { create } from "zustand";
import { User } from "@/types";

export const FRANCHISE_MOCK_ACCOUNTS: { label: string; email: string; password: string; user: User }[] = [
  {
    label: "Branch Owner (Admin)",
    email: "owner@happyholidays.example",
    password: "franchise123",
    user: {
      _id: "st-fr-1",
      firstName: "Rohan",
      lastName: "Deshmukh",
      email: "owner@happyholidays.example",
      role: "admin",
      isActive: true,
      createdAt: "2026-01-10T09:00:00.000Z",
    },
  },
  {
    label: "Sales Manager",
    email: "manager@happyholidays.example",
    password: "franchise123",
    user: {
      _id: "st-fr-2",
      firstName: "Sneha",
      lastName: "Kulkarni",
      email: "manager@happyholidays.example",
      role: "sales-manager",
      isActive: true,
      createdAt: "2026-02-01T09:00:00.000Z",
    },
  },
  {
    label: "Sales Rep",
    email: "staff@happyholidays.example",
    password: "franchise123",
    user: {
      _id: "st-fr-3",
      firstName: "Aarav",
      lastName: "Joshi",
      email: "staff@happyholidays.example",
      role: "sales-staff",
      isActive: true,
      createdAt: "2026-03-12T09:00:00.000Z",
    },
  },
  {
    label: "Ops Coordinator",
    email: "ops@happyholidays.example",
    password: "franchise123",
    user: {
      _id: "st-fr-4",
      firstName: "Meera",
      lastName: "Patil",
      email: "ops@happyholidays.example",
      role: "ops-staff",
      isActive: true,
      createdAt: "2026-04-05T09:00:00.000Z",
    },
  },
];

const FALLBACK_PASSWORDS = new Set(["franchise123", "admin123"]);
const STORAGE_USER_KEY = "franchise_user_v2";

interface AuthState {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,

  login: async (email, password) => {
    const cleanEmail = email.trim().toLowerCase();
    const matched = FRANCHISE_MOCK_ACCOUNTS.find((a) => a.email.toLowerCase() === cleanEmail);

    // Accept configured credentials (or legacy admin alias)
    const userToUse =
      matched && FALLBACK_PASSWORDS.has(password)
        ? matched.user
        : cleanEmail === "admin@letslivetours.in" && FALLBACK_PASSWORDS.has(password)
        ? FRANCHISE_MOCK_ACCOUNTS[0].user
        : null;

    if (userToUse) {
      set({ user: userToUse });
      if (typeof window !== "undefined") {
        window.localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(userToUse));
      }
      return { success: true };
    }

    return {
      success: false,
      message: "Invalid credentials. Please check your email and password.",
    };
  },

  logout: async () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(STORAGE_USER_KEY);
    }
    set({ user: null });
  },

  checkAuth: async () => {
    if (typeof window !== "undefined") {
      const stored = window.localStorage.getItem(STORAGE_USER_KEY);
      if (stored) {
        try {
          set({ user: JSON.parse(stored), loading: false });
          return;
        } catch {
          window.localStorage.removeItem(STORAGE_USER_KEY);
        }
      }
    }
    set({ user: null, loading: false });
  },
}));
