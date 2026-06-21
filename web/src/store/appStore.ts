import { create } from "zustand";
import type { BriefCache, RiskPing } from "../db";

export type GeoState = {
  lat: number;
  lng: number;
  accuracy: number | null;
  city: string;
  lastSync: string | null;
};

type AppState = {
  geo: GeoState;
  brief: BriefCache | null;
  briefLoading: boolean;
  riskPings: RiskPing[];
  selectedPin: RiskPing | null;
  alertSent: boolean;
  alertContacts: string[];
  setGeo: (g: Partial<GeoState>) => void;
  setBrief: (b: BriefCache | null) => void;
  setBriefLoading: (v: boolean) => void;
  setRiskPings: (p: RiskPing[]) => void;
  setSelectedPin: (p: RiskPing | null) => void;
  setAlertSent: (v: boolean, contacts?: string[]) => void;
};

export const useAppStore = create<AppState>((set) => ({
  geo: {
    lat: 37.8719,
    lng: -122.2585,
    accuracy: null,
    city: "Berkeley, CA",
    lastSync: null,
  },
  brief: null,
  briefLoading: true,
  riskPings: [],
  selectedPin: null,
  alertSent: false,
  alertContacts: [],
  setGeo: (g) => set((s) => ({ geo: { ...s.geo, ...g } })),
  setBrief: (b) => set({ brief: b }),
  setBriefLoading: (v) => set({ briefLoading: v }),
  setRiskPings: (p) => set({ riskPings: p }),
  setSelectedPin: (p) => set({ selectedPin: p }),
  setAlertSent: (v, contacts = []) => set({ alertSent: v, alertContacts: contacts }),
}));
