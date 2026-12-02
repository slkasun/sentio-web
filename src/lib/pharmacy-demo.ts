/**
 * Sentio POS for Pharmacies mock-ups as one pure function of a tick (ported from the design's DCLogic).
 * Sections: counter (hero billing screen) and expiry (Expiring soon board).
 */
import { rs2 } from "./format";

const ACCENT = "#7CF2D2";
const G = "#0F6E56";

export interface PharmacyState {
  /** Expiring soon window picked by the visitor (index into WINDOWS); null = auto-advance */
  window: number | null;
}
export const initialState = (): PharmacyState => ({ window: null });

/** [generic, brand · pack, batch, expiry, short-dated tag, qty, unit price] */
export const COUNTER_ITEMS: [string, string, string, string, string, number, number][] = [
  ["Paracetamol 500 mg", "Panadol · strip of 12", "PA2411", "Aug 2027", "", 2, 180],
  ["Amoxicillin 250 mg", "Amoxil · capsules x 21", "AM2409", "Jan 2027", "1 month left", 1, 945],
  ["Cetirizine 10 mg", "Zyrtec · tablets x 10", "CZ2502", "Nov 2028", "", 1, 320],
  ["Oral rehydration salts", "Jeevanee · sachets x 5", "JV2506", "Jun 2028", "", 2, 250],
  ["Vitamin C 500 mg", "Celin · tablets x 30", "VC2412", "Feb 2027", "2 months left", 1, 610],
];
/** What the cashier types or scans for each line (by generic, brand or barcode) */
const QUERIES = ["Scan or search", "paracetamol", "Amoxil", "8901234567890", "jeevanee", "vitamin c"];
export const PAY = ["Cash", "Card", "LankaQR"];

export const FEATURES: [string, string, string][] = [
  ["Batch and expiry tracking", "Record batch numbers and expiry dates on every delivery. The counter sells the earliest-expiring batch first and flags short-dated stock.", "M8 2h8M9 2v3M15 2v3M5 7h14v14H5zM9 12h6M9 16h4"],
  ["Generic and brand names", "Search by generic name or brand at the counter and in stock, so staff find the right medicine either way.", "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3M8 11h6"],
  ["Prescriptions", "Attach a prescription to the bill with the doctor’s name and a photo, and find it again from the customer or the bill.", "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h4"],
  ["Barcode scanning", "Scan to bill in a second, receive deliveries by scanning, and print shelf labels for items without a barcode.", "M3 5v14M6 5v14M10 5v14M13 5v14M17 5v14M21 5v14"],
  ["Supplier returns", "Return expired, short-dated or damaged stock against the original goods received note and track the credit due.", "M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3"],
  ["Regular customer discounts", "Keep a customer list with their usual discount, and apply it automatically when they come back.", "M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8zM7.5 7.5h.01"],
];

export const WINDOWS = [30, 60, 90];
/** [name, batch, quantity, days left, expiry date, suggested action] */
export const EXPIRY_ROWS: [string, string, string, number, string, string][] = [
  ["Amoxicillin 250 mg", "AM2409", "40 capsules", 28, "14 Jan 2027", "Return to supplier"],
  ["Vitamin C 500 mg", "VC2412", "3 boxes", 54, "09 Feb 2027", "Discount 20%"],
  ["Salbutamol inhaler", "SB2410", "6 units", 77, "04 Mar 2027", "Sell first"],
  ["Ibuprofen 400 mg", "IB2501", "12 strips", 88, "15 Mar 2027", "Sell first"],
];
/** Colour band by days left: red ≤30, amber ≤60, accent beyond */
export const expiryColour = (days: number) => (days <= 30 ? "#FF8A8A" : days <= 60 ? "#FFC870" : ACCENT);

export function frame(t: number, state: PharmacyState = initialState()) {
  /* Live counter: 10-tick cycle (scan 5 lines, total, pick LankaQR, paid) */
  const c = t % 10;
  const shown = Math.min(c, 5);
  let sub = 0;
  let count = 0;
  const lines = COUNTER_ITEMS.map((it, i) => {
    const on = i < shown;
    if (on) { sub += it[5] * it[6]; count += it[5]; }
    const cur = i === shown - 1 && c <= 5;
    return {
      op: on ? 1 : 0.15, tf: on ? "none" : "translateY(6px)",
      bg: cur ? "#ECF7F2" : "#FFFFFF", bd: cur ? G : "#E5E7EB",
    };
  });
  const disc = Math.round(sub * 0.05);
  const payIdx = c >= 7 ? 2 : -1;
  const paid = c >= 8;
  const scanning = c >= 1 && c <= 5;
  const counter = {
    query: c <= 5 ? QUERIES[c] : "Scan or search",
    scanLabel: scanning ? "Scanned" : "Ready to scan",
    scanBg: scanning ? "#DCFCE7" : "#EEF0F2", scanFg: scanning ? "#166534" : "#4B5563",
    lines, rx: c >= 2, count: String(count),
    sub: rs2(sub), disc: "- " + rs2(disc), total: rs2(sub - disc),
    pay: PAY.map((_, i) => ({ bg: i === payIdx ? G : "#FFFFFF", fg: i === payIdx ? "#FFFFFF" : "#1B1F24", bd: i === payIdx ? G : "#D1D5DB" })),
    btn: paid ? "Paid · receipt printed" : c >= 6 ? "Take payment" : "Charge " + rs2(sub - disc),
    btnBg: paid ? "#16A34A" : G,
  };

  /* Expiring soon: 9-tick cycle over the 30 / 60 / 90 day windows */
  const e = t % 9;
  const tab = state.window ?? (e < 3 ? 0 : e < 6 ? 1 : 2);
  const lim = WINDOWS[tab];
  const expiry = {
    tabs: WINDOWS.map((_, i) => ({
      sel: i === tab ? "true" : "false",
      bd: i === tab ? ACCENT : "rgba(150,180,210,.25)", fg: i === tab ? "#04120D" : "#C4D2E1", bg: i === tab ? ACCENT : "transparent",
    })),
    rows: EXPIRY_ROWS.map((r) => {
      const inR = r[3] <= lim;
      return {
        op: inR ? 1 : 0.3, bd: inR ? "rgba(150,180,210,.22)" : "rgba(150,180,210,.1)",
        actBg: inR ? "rgba(124,242,210,.12)" : "rgba(150,180,210,.08)", actFg: inR ? "#C4FFF0" : "#7D93A8",
      };
    }),
  };

  return { counter, expiry };
}

/** Ticks for the static (no-JS / reduced-motion) render: a complete bill and the full 90-day window. */
export const STATIC_TICKS = { counter: 7, expiry: 8 } as const;

export function staticFrame(state: PharmacyState = initialState()) {
  const out = {} as ReturnType<typeof frame>;
  for (const [k, t] of Object.entries(STATIC_TICKS)) (out as any)[k] = (frame(t, state) as any)[k];
  return out;
}
