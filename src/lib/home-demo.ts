/**
 * Home page product cards as one pure function of a tick (ported from the design's DCLogic):
 * pos (Sentio POS floor footer, sync chip and toast), mgr (Sentio Manager queue), ph (pharmacy mini bill).
 */
import { rs2 } from "./format";

const G = "#0F6E56";

const POS_TOASTS: [string, string][] = [
  ["KOT sent to kitchen", "T3 · 4 items"], ["Bill printed", "T5 · Rs 4,180.00"],
  ["Payment received", "T2 · LankaQR · Rs 2,950.00"], ["New takeaway order", "Order #24 · 3 items"],
];
/** [title, one item, several items] */
export const MGR_TILES: [string, string, string][] = [
  ["Expenses", "bill to review", "bills to review"], ["People Requests", "leave or advance request", "leave & advances"], ["Day End", "report to check", "reports to check"],
];
const MGR_COUNTS = [[4, 3, 3], [3, 3, 3], [3, 2, 3], [3, 2, 2], [2, 2, 2], [2, 1, 2], [2, 1, 1], [1, 1, 1]];
const MGR_TOASTS: [string, string][] = [
  ["Expense approved", "Ceylon Electricity Board · Rs 76,120.00"], ["Advance approved", "Sameera Silva · Rs 25,000.00"], ["Day-end verified", "Colombo 03 · 6 reports"],
];
/** [generic, brand · batch, price, expiry tag, short-dated] */
export const PH_ITEMS: [string, string, number, string, boolean][] = [
  ["Paracetamol 500 mg", "Panadol · Batch PA2411", 360, "Exp Aug 2027", false],
  ["Amoxicillin 250 mg", "Amoxil · Batch AM2409", 945, "1 month left", true],
  ["Cetirizine 10 mg", "Zyrtec · Batch CZ2502", 320, "Exp Nov 2028", false],
];

export function frame(t: number) {
  /* Sentio POS card */
  const tp = Math.floor(t / 3) % POS_TOASTS.length;
  const live = Math.floor(t / 3) % 4 !== 3;
  const pos = {
    orders: String(118 + Math.floor(t / 2)),
    sales: rs2(132400 + Math.floor(t / 2) * 1850),
    chip: live ? "Live" : "Syncing", chipBg: live ? "#DCFCE7" : "#E8EEFB", chipFg: live ? "#166534" : "#2B5CB8",
    tTitle: POS_TOASTS[tp][0], tSub: POS_TOASTS[tp][1],
  };

  /* Sentio Manager card: the queue empties as items are approved */
  const h = t % 8;
  const counts = MGR_COUNTS[h];
  const hi = h === 0 ? -1 : (h - 1) % 3;
  const mt = Math.floor(t / 3) % MGR_TOASTS.length;
  const mgr = {
    rows: MGR_TILES.map((d, i) => ({
      sub: counts[i] + " " + (counts[i] === 1 ? d[1] : d[2]), count: String(counts[i]),
      bg: i === hi ? "#E8EEFB" : "#FFFFFF", bd: i === hi ? "#C9D6F5" : "#FFFFFF", tf: i === hi ? "translateY(-2px)" : "none",
      cBg: i === hi ? "#2F5BB7" : "#EEF2F0", cFg: i === hi ? "#FFFFFF" : G,
    })),
    tTitle: MGR_TOASTS[mt][0], tSub: MGR_TOASTS[mt][1],
  };

  /* Pharmacy card: scan three items, then paid by LankaQR */
  const p = t % 7;
  const shown = Math.min(p, 3);
  let sum = 0;
  const rows = PH_ITEMS.map((it, i) => {
    const on = i < shown;
    if (on) sum += it[2];
    return { op: on ? 1 : 0.25, tf: on ? "none" : "translateY(6px)", bd: i === shown - 1 && p <= 3 ? G : "#FFFFFF" };
  });
  const paid = p >= 5;
  const scanning = p >= 1 && p <= 3;
  const ph = {
    query: scanning ? PH_ITEMS[p - 1][0] : "Scan or search",
    tag: scanning ? "Scanned" : paid ? "Paid" : "Ready",
    tagBg: scanning ? "#DCFCE7" : paid ? "#E4F1EA" : "#EEF0F2", tagFg: scanning ? "#166534" : paid ? G : "#4B5563",
    rows,
    totLabel: paid ? "Paid · LankaQR" : "Total · " + shown + (shown === 1 ? " item" : " items"),
    total: rs2(sum), totBg: paid ? G : "#E4F1EA", totFg: paid ? "#FFFFFF" : "#1C2421",
  };

  return { pos, mgr, ph };
}

/** Ticks for the static (no-JS / reduced-motion) render: each card at a complete-looking moment. */
export const STATIC_TICKS = { pos: 0, mgr: 0, ph: 3 } as const;

export function staticFrame() {
  const out = {} as ReturnType<typeof frame>;
  for (const [k, t] of Object.entries(STATIC_TICKS)) (out as any)[k] = (frame(t) as any)[k];
  return out;
}
