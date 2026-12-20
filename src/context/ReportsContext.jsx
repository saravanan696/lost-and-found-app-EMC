import { createContext, useContext, useEffect, useMemo, useReducer } from "react";

const ReportsContext = createContext(null);
const STORAGE_KEY = "traceit-reports";

export const initialReports = [
  {
    id: "sample-1",
    type: "found",
    name: "Leather card holder",
    category: "Accessories",
    location: "Riverside Park, Brooklyn",
    date: "2026-12-18",
    description: "Found near the north entrance, beside the small coffee kiosk. It has a few cards inside.",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85",
    ownerId: "community-1",
    ownerName: "Nina Patel",
    createdAt: "2026-12-18T10:15:00.000Z",
    status: "open",
    claims: [],
  },
  {
    id: "sample-2",
    type: "lost",
    name: "Silver over-ear headphones",
    category: "Electronics",
    location: "Greenpoint Library",
    date: "2026-12-17",
    description: "Light silver headphones left around the reading tables. The case has a small blue sticker.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",
    ownerId: "community-2",
    ownerName: "Jordan Lee",
    createdAt: "2026-12-17T15:40:00.000Z",
    status: "open",
    claims: [],
  },
  {
    id: "sample-3",
    type: "found",
    name: "Canvas daypack",
    category: "Bags",
    location: "Prospect Park, near the lake",
    date: "2026-12-16",
    description: "Olive canvas backpack found on a bench. No identifying details visible from the outside.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85",
    ownerId: "community-3",
    ownerName: "Maya Chen",
    createdAt: "2026-12-16T13:20:00.000Z",
    status: "open",
    claims: [],
  },
  {
    id: "sample-4",
    type: "lost",
    name: "Black film camera",
    category: "Electronics",
    location: "Bedford Avenue subway station",
    date: "2026-12-15",
    description: "Small black point-and-shoot camera, likely left on the station platform around noon.",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85",
    ownerId: "community-4",
    ownerName: "Elliot James",
    createdAt: "2026-12-15T12:05:00.000Z",
    status: "open",
    claims: [],
  },
  {
    id: "sample-5",
    type: "found",
    name: "Gold wristwatch",
    category: "Accessories",
    location: "Corner of 5th Ave & Union Street",
    date: "2026-12-14",
    description: "A gold-tone wristwatch found outside the bakery. Please describe the watch face to claim it.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
    ownerId: "community-5",
    ownerName: "Sam Rivera",
    createdAt: "2026-12-14T09:30:00.000Z",
    status: "open",
    claims: [],
  },
  {
    id: "sample-6",
    type: "lost",
    name: "Red running shoes",
    category: "Clothing",
    location: "McCarren Park running track",
    date: "2026-12-13",
    description: "Red running shoes in a gray drawstring bag, left by the water fountain after a morning run.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
    ownerId: "community-6",
    ownerName: "Alex Morgan",
    createdAt: "2026-12-13T08:45:00.000Z",
    status: "open",
    claims: [],
  },
];

function readReports() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : initialReports;
  } catch {
    return initialReports;
  }
}

function reportsReducer(state, action) {
  switch (action.type) {
    case "add":
      return [action.report, ...state];
    case "claim":
      return state.map((report) => report.id === action.reportId
        ? { ...report, claims: [...(report.claims || []), action.claim] }
        : report);
    case "claim-decision":
      return state.map((report) => {
        if (report.id !== action.reportId) return report;
        const claims = report.claims.map((claim) => claim.id === action.claimId
          ? { ...claim, status: action.decision }
          : claim);
        return {
          ...report,
          claims,
          status: action.decision === "accepted" ? "claimed" : report.status,
        };
      });
    default:
      return state;
  }
}

export function ReportsProvider({ children }) {
  const [reports, dispatch] = useReducer(reportsReducer, undefined, readReports);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
    } catch {
      // Reports remain available for the current session if storage is disabled.
    }
  }, [reports]);

  const value = useMemo(() => ({ reports, dispatch }), [reports]);
  return <ReportsContext.Provider value={value}>{children}</ReportsContext.Provider>;
}

export function useReports() {
  const context = useContext(ReportsContext);
  if (!context) {
    throw new Error("useReports must be used within ReportsProvider");
  }
  return context;
}
