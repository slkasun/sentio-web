/**
 * Sentio POS page mock-ups as one pure function of a tick (ported from the design's DCLogic).
 * Each section reads its own key: floor, bill, pay, admin, ops, day.
 */
import { rs0 } from "./format";

const ACCENT = "#7CF2D2";
export const fmt = rs0;

export interface PosState {
  adminTab: number | null;
  opsTab: number | null;
  stage: number | null;
}
export const initialState = (): PosState => ({ adminTab: null, opsTab: null, stage: null });

export const MENU: [string, number][] = [
  ["Classic Cheeseburger", 2450], ["Margherita Pizza", 2800], ["Spaghetti Carbonara", 2600],
  ["Chicken Caesar Salad", 1950], ["Fish & Chips", 2750], ["Pad Thai", 2300],
  ["Grilled Salmon", 4200], ["Chicken Burrito", 2200], ["Beef Lasagne", 2900],
];
export const PAY_METHODS = ["Cash", "Points", "Visa", "Master", "Amex", "Bank Transfer", "Advance", "Credit (tab)", "LankaQR", "Genie"];
export const MARQUEE = ["Cash", "Visa", "Master", "Amex", "Bank Transfer", "LankaQR", "Genie", "FriMi", "Google Pay", "Apple Pay", "Points", "Gift card"];
export const ADMIN_TABS = ["Dashboard", "Sales Summary", "Roles & Permissions"];
export const OPS_TABS = ["Inventory & Expenses", "Recipe Costing", "Payroll · EPF/ETF"];
export const STAGES: [string, string][] = [
  ["Prepare", "Products, categories, outlets, permissions and printers."],
  ["Serve", "Dine-in tables, takeaway orders and kitchen tickets."],
  ["Settle", "Payment methods, discounts, advances and receipts."],
  ["Review", "Shift closing, day-end workflows and sales reports."],
];
export const REC_ROWS = [
  ["Minced beef", "1.5", "kg", "Rs 2,400/kg", "Rs 3,600"], ["Lasagne sheets", "0.5", "kg", "Rs 1,800/kg", "Rs 900"],
  ["Tomato passata", "1.2", "L", "Rs 950/L", "Rs 1,140"], ["Mozzarella", "0.6", "kg", "Rs 3,800/kg", "Rs 2,280"],
  ["Parmesan", "0.15", "kg", "Rs 8,000/kg", "Rs 1,200"], ["Béchamel base", "1", "batch", "Rs 875/batch", "Rs 875"],
];
export const PERMS = [
  ["Apply discounts", "Billing"], ["Void items", "Billing"], ["Cancel sent items", "Kitchen"], ["Accept advances", "Payments"],
  ["Close shift & day-end", "Operations"], ["View sales reports", "Reports"], ["Edit products & prices", "Products"], ["Manage floors & tables", "Settings"],
];
/** Subscription plans (priced per outlet, on request). Feeds the pricing cards; no JSON-LD offers until prices are published (Google rejects an Offer without a price). */
export const PLANS = [
  {
    name: "Essential", tag: "For cafés, takeaways and single outlets getting started.", lead: "Everything to take orders and get paid:",
    features: ["POS Terminal for dine-in and takeaway", "Tables, KOT and printed bills", "Cash, card and LankaQR payments", "Discounts, advances and receipts", "Web Admin Portal with sales reports", "User roles and permissions"],
  },
  {
    name: "Growth", tag: "For busy restaurants that want control of stock and food cost.", lead: "Everything in Essential, plus:", popular: true,
    features: ["Inventory, purchases and suppliers", "Goods received notes and stocktakes", "Supplier bill scanning", "Recipe costing and food cost %", "Wastage and low-stock alerts", "Google Calendar Sync for reservations"],
  },
  {
    name: "Complete", tag: "For restaurants and chains running their team on one system.", lead: "Everything in Growth, plus:",
    features: ["Payroll with EPF, ETF and APIT", "Attendance and leave", "Salary advances, loans and payslips", "Reports across all your outlets", "Stock transfers between outlets", "Priority support"],
  },
];
export const FAQS = [
  { q: "What should a growing restaurant look for in a POS system?", a: "One system that covers billing, tables and KOT, inventory, recipe costing and payroll, with reporting across outlets. Sentio POS is built by SentioLogic to cover all of these for restaurants, cafés and chains." },
  { q: "Does Sentio POS include inventory management?", a: "Yes. Track stock on hand, purchases, suppliers, goods received notes, stocktakes, wastage and low-stock alerts. Supplier bills can be scanned and verified before they update stock, and recipes deplete stock as items sell." },
  { q: "Does it handle Sri Lankan payroll, including EPF, ETF and APIT?", a: "Yes. Payroll calculates EPF (8% employee, 12% employer), ETF (3%) and APIT for each employee, with attendance, leave, salary advances, loans and payslips." },
  { q: "Are the POS and Admin Portal separate products?", a: "No. They are two parts of one product: the POS Terminal for service teams and the Web Admin Portal for management." },
  { q: "Can I manage multiple outlets?", a: "Yes. Multi-outlet management works through outlet settings, outlet-based product availability and outlet reporting." },
  { q: "How much does Sentio POS cost?", a: "Sentio POS is a subscription priced per outlet, with three plans: Essential, Growth and Complete. Growth adds inventory and recipe costing, and Complete adds payroll. You can pay monthly or yearly, and the Sentio Manager app is an optional add-on. Contact us for a quote for your outlets." },
  { q: "Do you support delivery, loyalty and split bills?", a: "These are on the product roadmap rather than in the current core offering. Ask us about availability." },
  { q: "Will it work with my existing hardware?", a: "Share your terminal, printer and customer-display models when you enquire and we’ll check compatibility." },
];

const SEATS = [2, 2, 4, 4, 4, 4, 4, 4, 4, 4, 6, 6, 6, 6, 4, 4, 8, 2];
const EVENTS = [
  { k: "Kitchen ticket sent", d: "T4 · 3 items" }, { k: "Bill printed", d: "T2 · Rs 3,240" },
  { k: "Takeaway #12", d: "Awaiting payment" }, { k: "Table T9 seated", d: "4 covers · S. Perera" },
  { k: "Payment complete", d: "Visa + Cash · Rs 4,800" }, { k: "Reservation", d: "Emerald Room · 8:00 PM" },
];
const ORDER_SEQ = [0, 5, 2, 3, 8, 1];
const ORDER_QTY = [2, 1, 1, 1, 1, 1];
const SALES_ROWS = [
  [["Colombo 03", "326", "Rs 412,500", "−Rs 8,200", "Rs 12,400", "Rs 416,700"], ["Kandy", "134", "Rs 138,000", "−Rs 3,100", "Rs 4,300", "Rs 139,200"]],
  [["Cash", "252", "Rs 302,800", "−Rs 6,100", "Rs 9,200", "Rs 305,900"], ["Card", "171", "Rs 199,700", "−Rs 4,000", "Rs 6,000", "Rs 201,700"], ["Bank Transfer", "37", "Rs 48,000", "−Rs 1,200", "Rs 1,500", "Rs 48,300"]],
  [["Dine-in", "193", "Rs 231,200", "−Rs 4,800", "Rs 16,700", "Rs 243,100"], ["Takeaway", "129", "Rs 154,100", "−Rs 3,200", "Rs 0", "Rs 150,900"], ["Delivery · Online", "138", "Rs 165,200", "−Rs 3,300", "Rs 0", "Rs 161,900"]],
];
const SALES_BARS: [string, string, number][][] = [
  [["Colombo 03", "Rs 416,700", 75], ["Kandy", "Rs 139,200", 25], ["All Outlets", "Rs 555,900", 100]],
  [["Cash", "55%", 55], ["Card", "36%", 36], ["Bank Transfer", "9%", 9]],
  [["Dine-in", "44%", 44], ["Takeaway", "27%", 27], ["Delivery · Online", "29%", 29]],
];
const GROUPS = ["Outlet", "Payment Method", "Channel"];
const OCR_FIELDS = [["Supplier", "Cargills"], ["Bill date", "18 Sep"], ["Line items", "12 lines"], ["Total", "Rs 34,800"], ["Confidence", "96%"]];
const EMPLOYEES: [string, number, number, number, number, number, number][] = [
  ["Upul", 27, 275000, 3480, 5220, 1305, 12500], ["Premasiri", 24, 76250, 2680, 4020, 1005, 25000],
  ["Rathnasiri", 31, 147333, 2680, 4020, 1005, 70000], ["Rooban", 30, 88000, 2680, 4020, 1005, 60000],
  ["Dilukshan", 27, 70000, 2680, 4020, 1005, 45000], ["Kandula", 28, 65000, 2680, 4020, 1005, 0],
];

const tabs = (labels: string[], sel: number, pinned: boolean, step: number, period: number) =>
  labels.map((label, i) => ({
    label,
    sel: i === sel ? "true" : "false",
    bg: i === sel ? ACCENT : "transparent",
    fg: i === sel ? "#04120D" : "#C4D2E1",
    prog: i === sel && !pinned ? ((step % period) + 1) / period * 100 + "%" : "0%",
  }));

export function frame(t: number, state: PosState = initialState()) {
  /* Hero floor */
  const counts = { avail: 0, occ: 0, res: 0 };
  const tables = SEATS.map((s, i) => {
    const ph = (Math.floor((t + i * 2) / 6) + i * 3) % 5;
    const st = ph <= 1 ? "a" : ph <= 3 ? "o" : "r";
    if (st === "a") counts.avail++; else if (st === "o") counts.occ++; else counts.res++;
    const mins = 5 + ((i * 7 + t) % 50);
    const amt = Math.round((1800 + ((i * 737 + Math.floor(t / 2) * 260) % 5600)) / 10) * 10;
    return {
      name: "T" + (i + 1),
      seats: s + " seats",
      status: st === "a" ? "Available" : st === "o" ? "Occupied · " + mins + "m" : "Reserved",
      occ: st === "o",
      amt: fmt(amt),
      bg: st === "a" ? "#FFFFFF" : st === "o" ? "#FBE4E4" : "#FBEFCB",
      bd: st === "a" ? "#0F6E56" : st === "o" ? "#C0392B" : "#B7791F",
      fg: st === "a" ? "#4B5563" : st === "o" ? "#B42318" : "#8A5A00",
    };
  });
  const ei = Math.floor(t / 2);
  const floor = {
    tables, ...counts,
    ev: EVENTS[ei % EVENTS.length], ev2: EVENTS[(ei + 3) % EVENTS.length],
    evA: ei % 2 === 0, evB: ei % 2 !== 0,
  };

  /* Billing */
  const bs = t % 10;
  const n = Math.min(bs, 6);
  const sent = bs >= 8;
  const next = bs < 6 ? ORDER_SEQ[bs] : -1;
  const menu = MENU.map((m, i) => ({
    bg: i === next ? "#EAF7F1" : "#FFFFFF",
    bd: i === next ? "#0F6E56" : "#E5E7EB",
    plusBg: i === next ? "#0F6E56" : "#E3F3EC",
    plusFg: i === next ? "#FFFFFF" : "#0F6E56",
    ring: i === next ? "0 0 0 5px rgba(15,110,86,.18)" : "0 0 0 0 rgba(15,110,86,0)",
  }));
  let sub = 0;
  const items = ORDER_SEQ.map((mi, k) => {
    const on = k < n;
    const p = MENU[mi][1] * ORDER_QTY[k];
    if (on) sub += p;
    return {
      op: on ? 1 : 0, tf: on ? "none" : "translateX(18px)", sentOp: sent && on ? 1 : 0,
      bg: on && k === n - 1 && !sent ? "#EAF7F1" : "rgba(255,255,255,0)",
      on, qty: on ? ORDER_QTY[k] : 0,
    };
  });
  const sc = Math.round(sub * 0.1);
  const vat = Math.round((sub + sc) * 0.08);
  const count = items.reduce((a, o) => a + o.qty, 0);
  const hot = bs === 7;
  const bill = {
    menu, items,
    count: count + (count === 1 ? " Item" : " Items"),
    sub: fmt(sub), sc: fmt(sc), vat: fmt(vat), total: fmt(sub + sc + vat),
    kitchenBg: hot || sent ? "#0F6E56" : "#FFFFFF",
    kitchenFg: hot || sent ? "#FFFFFF" : "#1B1F24",
    kitchenBd: hot || sent ? "#0F6E56" : "#D1D5DB",
    kitchenRing: hot,
    sentOp: sent ? 1 : 0,
    stage: bs < 6 ? "> adding items · " + n + "/6" : bs < 8 ? "> sending to kitchen…" : "> KOT printed · kitchen notified",
  };

  /* Split payment */
  const ps = t % 9;
  const active = ps === 1 || ps === 2 ? 2 : ps === 3 || ps === 4 ? 0 : -1;
  const paid = (ps >= 2 ? 3000 : 0) + (ps >= 4 ? 2000 : 0);
  const pay = {
    methods: PAY_METHODS.map((_, i) => ({
      bg: i === active ? "#0F6E56" : i === 6 ? "#F4EEFD" : "#FFFFFF",
      fg: i === active ? "#FFFFFF" : i === 6 ? "#6B46C1" : "#1B1F24",
      bd: i === active ? "#0F6E56" : i === 6 ? "#8B6BD9" : "#E5E7EB",
      tf: i === active ? "scale(1.04)" : "none",
    })),
    input: active === 2 ? "Rs 3,000" : active === 0 ? "Rs 2,000" : "Rs 0",
    visa: ps >= 2, cash: ps >= 4,
    paid: fmt(paid),
    pct: Math.min(100, (paid / 4800) * 100) + "%",
    balLabel: paid >= 4800 ? "Change due" : "Balance due",
    bal: fmt(Math.abs(4800 - paid)),
    btnOp: paid >= 4800 ? 1 : 0.4,
    btnRing: ps === 5,
    done: ps >= 6,
  };

  /* Web Admin Portal */
  const autoTab = Math.floor(t / 8) % 3;
  const tab = state.adminTab ?? autoTab;
  const grp = Math.floor(t / 3) % 3;
  const rows = SALES_ROWS[grp].map((r) => ({ cells: r, show: true, w: 400 }));
  while (rows.length < 3) rows.push({ cells: ["", "", "", "", "", ""], show: false, w: 400 });
  rows.push({ cells: [grp === 0 ? "All Outlets" : "Total", "460", "Rs 550,500", "−Rs 11,300", "Rs 16,700", "Rs 555,900"], show: true, w: 600 });
  const on = (t % 10) + 1;
  const kpi = t % 40;
  const admin = {
    tabs: tabs(ADMIN_TABS, tab, state.adminTab !== null, t, 8),
    title: ADMIN_TABS[tab].replace("Sales Summary", "Sales Summary Report"),
    dash: tab === 0, sales: tab === 1, roles: tab === 2,
    side: { dash: tab === 0 ? "#1FA67A" : "transparent", sales: tab === 1 ? "#264A3E" : "transparent", roles: tab === 2 ? "#1FA67A" : "transparent" },
    kpiSale: fmt(486200 + kpi * 1350), kpiInv: 460 + kpi + " Total Invoices",
    groups: GROUPS.map((_, i) => ({
      bg: i === grp ? "#0F6E56" : "#FFFFFF", fg: i === grp ? "#FFFFFF" : "#1B1F24", bd: i === grp ? "#0F6E56" : "#D1D5DB",
    })),
    groupLabel: GROUPS[grp],
    rows,
    bars: SALES_BARS[grp].map((b) => ({ label: b[0], val: b[1], w: b[2] + "%" })),
    perms: PERMS.map((_, i) => ({ track: i < on ? "#0F6E56" : "#D1D5DB", knob: i < on ? "translateX(18px)" : "none" })),
    permCount: Math.min(on, 8) + " of 8 permissions enabled",
  };

  /* Operations suite */
  const opsAuto = Math.floor((t + 4) / 10) % 3;
  const ot = state.opsTab ?? opsAuto;
  const it = t % 9;
  const prices = [2100, 2900, 3800];
  const fc = (1287 / prices[Math.floor(t / 3) % 3]) * 100;
  const pt = t % 10;
  const pn = Math.min(pt, 6);
  const shown = EMPLOYEES.slice(0, pn);
  const sum = (k: number) => shown.reduce((a, e) => a + (e[k] as number), 0);
  const netTotal = shown.reduce((a, e) => a + (e[2] - e[3] - e[6]), 0);
  const ops = {
    tabs: tabs(OPS_TABS, ot, state.opsTab !== null, t + 4, 10),
    title: ["Inventory & Expenses", "Edit recipe", "Payroll"][ot],
    inv: ot === 0, rec: ot === 1, pay: ot === 2,
    side: { inv: ot === 0 ? "#1FA67A" : "transparent", rec: ot === 1 ? "#1FA67A" : "transparent", pay: ot === 2 ? "#1FA67A" : "transparent" },
    fields: OCR_FIELDS.map((f, i) => ({
      label: f[0], val: it >= i + 1 ? f[1] : "-",
      bg: it >= i + 1 ? "#EAF7F1" : "#FFFFFF", bd: it >= i + 1 ? "#0F6E56" : "#E5E7EB",
    })),
    newRow: it >= 5,
    status: it >= 7 ? "Approved" : "Verify",
    stFg: it >= 7 ? "#0F6E56" : "#8A5A00",
    stock: fmt(1842300 + (it >= 7 ? 34800 : 0)),
    verify: it >= 5 && it < 7 ? 19 : 18,
    price: fmt(prices[Math.floor(t / 3) % 3]),
    pct: fc.toFixed(1) + "%",
    w: Math.min(100, fc) + "%",
    fg: fc > 50 ? "#B42318" : fc > 38 ? "#8A5A00" : "#0F6E56",
    msg: fc > 50 ? "High food cost. Review portion size, supplier prices or selling price." : fc > 38 ? "Above target. Consider a price or portion change." : "Healthy margin. Food cost is within target.",
    emp: EMPLOYEES.map((e, i) => ({
      n: e[0], d: e[1], g: fmt(e[2]), a: fmt(e[3]), b: fmt(e[4]), c: fmt(e[5]), x: e[6] ? fmt(e[6]) : "-", net: fmt(e[2] - e[3] - e[6]),
      op: i < pn ? 1 : 0, tf: i < pn ? "none" : "translateX(18px)",
    })),
    gross: fmt(sum(2)), e8: fmt(sum(3)), e12: fmt(sum(4)), e3: fmt(sum(5)),
    label: pn < 6 ? "Calculating payroll… " + pn + " of 6 employees" : "Net payroll · " + fmt(netTotal),
    btn: pt >= 8 ? "Payroll finalized · Payslips ready" : "Finalize Payroll",
    btnOp: pn >= 6 ? 1 : 0.4,
    btnRing: pt === 7,
  };

  /* Working day */
  const sActive = state.stage ?? Math.floor(t / 4) % 4;
  const day = {
    prog: ((sActive + 1) / 4) * 100 + "%",
    stages: STAGES.map((_, i) => ({
      sel: i === sActive ? "true" : "false",
      bd: i === sActive ? ACCENT : "rgba(150,180,210,.16)",
      bg: i === sActive ? "#0B1A1F" : "#09121D",
      glow: i === sActive ? `0 0 0 1px ${ACCENT}, 0 20px 60px -24px ${ACCENT}` : "none",
      numFg: i === sActive ? ACCENT : "#7D93A8",
    })),
  };

  return { floor, bill, pay, admin, ops, day };
}

/** Ticks used for the static (no-JS / reduced-motion) render: each section at a complete-looking moment. */
export const STATIC_TICKS = { floor: 7, bill: 9, pay: 5, admin: 0, ops: 5, day: 4 } as const;

export function staticFrame(state: PosState = initialState()) {
  const out = {} as ReturnType<typeof frame>;
  for (const [k, t] of Object.entries(STATIC_TICKS)) (out as any)[k] = (frame(t, state) as any)[k];
  return out;
}
