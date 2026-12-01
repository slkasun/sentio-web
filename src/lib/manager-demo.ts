/**
 * Sentio Manager page phone mock-ups as a pure function of a tick (ported from the design's DCLogic).
 */
const ACCENT = "#7CF2D2";
const G = "#0E6B52", BD = "#DCE3E0", GL = "#E4F1EA", MU = "#5F6B66";

export const HOME_ROWS = [
  ["Expenses", " bills and expenses to review", "M6 2h12v20l-3-2-3 2-3-2-3 2zM9 7h6M9 11h6"],
  ["People Requests", " leave and advance requests", "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 21c0-3.9 3.1-7 7-7s7 3.1 7 7M17 4a3 3 0 0 1 0 6"],
  ["Day End", " reports awaiting checks", "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6"],
];
export const QUEUE: [string, string, number][] = [
  ["Bills to verify", "Check each uploaded bill against its photo before it goes for approval.", 4],
  ["Expenses to approve", "Approve, edit or reject, with the bill beside the numbers.", 3],
  ["Leave & advances", "Requests from staff, with salary and past advances shown.", 3],
  ["Day-end reports", "Reports from each outlet waiting for totals and checks.", 2],
  ["Cheques due", "Supplier cheques overdue or due in the next two days.", 2],
];
export const EX_FIELDS = [["Supplier", "Ceylon Electricity Board"], ["Category", "Utilities · Electricity"], ["Bill Date / Invoice", "02 Nov 2026 · CEB-009183"], ["Amount", "Rs 76,120.00"]];
export const DAY_GROUPS = [["Outlet Documents", "Petty cash book and cash drawer report"], ["POS Float Reports", "POS 01 and POS 02"], ["Payment POS Reports", "Payment POS 01 and Payment POS 02"]];
export const DAY_ROWS = [["Cash", "Rs 182,000.00", "Expected Rs 182,400.00 · Rs 400.00 short", "#B7791F"], ["Card", "Rs 241,600.00", "Matches POS", G], ["LankaQR", "Rs 38,900.00", "Matches POS", G]];
export const CHEQUES = [["004822", "Metro Packaging", "Due 05 Nov 2026", "Rs 12,500.00"], ["004823", "Colombo Produce", "Due 05 Nov 2026", "Rs 10,000.00"], ["004824", "City Gas", "Due 09 Nov 2026", "Rs 18,750.00"]];
export const STOCK_NAMES = ["Chicken breast", "Mozzarella", "Basmati rice", "Cooking gas"];
export const CAPS = [
  ["Every outlet, or just one", "Switch outlets in a tap, or view all of them together. Built to stay usable for companies with ten or more outlets.", "M12 22s7-7.2 7-12.5A7 7 0 0 0 5 9.5C5 14.8 12 22 12 22zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"],
  ["Access by role", "Each manager sees only the modules, outlets and approvals that belong to their role.", "M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5zM9 12l2 2 4-4"],
  ["PIN and fingerprint", "Sign in once, then unlock with a PIN or fingerprint. A recovery flow covers a forgotten PIN.", "M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5zM12 15v2"],
  ["English, Sinhala and Tamil", "Teams can use the app in the language they work in day to day.", "M4 5h10M9 3v2M6 5c0 4 3 7 7 8M12 5c0 4-3 7-7 8M14 21l4-9 4 9M15.5 18h5"],
  ["Notifications", "Alerts for new approvals, missing day-end reports and cheques that are about to fall due.", "M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0"],
  ["Same data as Sentio POS", "Sales, staff and stock come from the same system your outlets bill on, so the numbers always agree.", "M4 7c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 7v10c0 1.7 3.6 3 8 3s8-1.3 8-3V7M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"],
];
const PROFILE = [4, 6, 10, 22, 34, 30, 18, 14, 16, 22, 36, 58, 74, 100, 66, 40, 22, 10];

export function frame(t: number) {
  /* Hero: manager home */
  const h = t % 8;
  const allOut = h >= 4;
  const left = [[4, 3, 3], [3, 3, 3], [3, 2, 3], [3, 2, 2], [9, 7, 6], [8, 7, 6], [8, 6, 6], [8, 6, 5]][h];
  const hiRow = h % 4 === 0 ? -1 : (h % 4) - 1;
  const home = {
    outlet: allOut ? "All outlets · 4" : "Colombo 03",
    pending: left[0] + left[1] + left[2] + " Pending ›",
    sales: allOut ? "Rs 486,200.00 today · 4 outlets" : "Rs 132,400.00 today · 118 bills",
    rows: HOME_ROWS.map((r, i) => ({ sub: left[i] + r[1], bg: i === hiRow ? "#E8EEFB" : "#FFFFFF", bd: i === hiRow ? "#C9D6F5" : BD })),
  };

  /* My Work queue */
  const qa = t % 5;
  const queue = QUEUE.map((_, i) => ({
    bd: i === qa ? ACCENT : "rgba(150,180,210,.16)",
    bg: i === qa ? "#0D1A24" : "#09121D",
    glow: i === qa ? `0 0 0 1px ${ACCENT}, 0 18px 50px -22px ${ACCENT}` : "none",
    cc: i === qa ? ACCENT : "#8FA3B8",
  }));

  /* Expenses: capture -> verify -> approve */
  const e = t % 9;
  const filled = e <= 1 ? 0 : e === 2 ? 1 : e === 3 ? 3 : 4;
  const approving = e >= 5;
  const ex = {
    title: e <= 1 ? "Upload Bill" : e <= 4 ? "Verify Bill" : "Review Expense",
    sub: e <= 1 ? "Colombo 03 · Photograph the bill" : e <= 4 ? "Compare the photo with the details" : "Submitted by N. Perera · Verified by K. Silva",
    camH: e <= 1 ? "300px" : "150px",
    camBg: e <= 1 ? "#1E2623" : "#EEF2F0",
    billTf: e <= 1 ? "none" : "scale(.78)",
    scanning: e <= 1,
    camTag: e === 0 ? "Camera" : e === 1 ? "Uploading…" : "CEB-009183.jpg · Bill attached",
    fields: EX_FIELDS.map((_, i) => ({ op: i < filled ? 1 : 0.15, tf: i < filled ? "none" : "translateY(6px)", bd: approving && i === 3 ? G : BD })),
    btn: e <= 1 ? "Capture Bill" : e <= 4 ? "Mark as Verified" : "Approve As Submitted",
    btn2: e <= 1 ? "Expense Without Bill" : e <= 4 ? "Request Correction" : "Edit & Approve",
    btnBg: e === 4 || e === 6 ? "#0A4F3C" : G,
    done: e >= 7,
  };

  /* Advance: L1 -> L2 -> approved -> paid */
  const a = t % 8;
  const st = a <= 1 ? 0 : a <= 3 ? 1 : a <= 5 ? 2 : 3;
  const pills = [["Level 1 review", "#E3EBFB", "#2F5BB7"], ["Level 2 review", "#EFE6FB", "#6B3FB0"], ["Approved · awaiting payment", "#FBEBD3", "#9A5B12"], ["Paid · Rs 25,000.00", GL, G]];
  const adv = {
    steps: [0, 1, 2, 3].map((i) => ({ bg: i <= st ? G : "#E3E8E5" })),
    pill: pills[st][0], pillBg: pills[st][1], pillFg: pills[st][2],
    amtLabel: st >= 2 ? "Approved amount" : "Requested amount",
    paid: st === 3,
    btn: ["Approve For Level 2", "Approve Advance", "Record Payment", "Done"][st],
    btn2: ["Change Amount And Approve", "Change Amount And Approve", "Bank Transfer · Upload Receipt", "View Employee"][st],
    btnBg: a % 2 === 1 ? "#0A4F3C" : G,
  };

  /* Day end */
  const d = t % 10;
  const att = Math.min(d, 6);
  const totals = d >= 7;
  const day = {
    state: att >= 6 ? "Attachments complete" : att + " of 6 attached",
    banner: att >= 6 ? (totals ? "Totals entered · 1 variance to review" : "All 6 reports attached") : "Attach the day-end reports",
    bannerBg: att >= 6 ? (totals ? "#FBEFD9" : GL) : "#F1F4F2",
    bannerFg: att >= 6 ? (totals ? "#9A5B12" : G) : "#1C2421",
    pct: Math.round((att / 6) * 100) + "%",
    groups: DAY_GROUPS.map((_, i) => {
      const n = Math.max(0, Math.min(2, att - i * 2));
      return { count: n + " of 2 attached", bg: n === 2 ? GL : "#F1F4F2", fg: n === 2 ? G : MU };
    }),
    totals,
    btn: att >= 6 ? (totals ? "Submit for Verification" : "Enter Actual Totals") : "Upload Report",
  };

  /* Cheques */
  const c = t % 6;
  const chq = CHEQUES.map((_, i) => ({ bd: i === c % 3 ? "#C9D6F5" : BD, bg: i === c % 3 ? "#F3F6FD" : "#FFFFFF" }));

  /* Sales */
  const s = t % 12;
  const grow = Math.min(1, 0.35 + s * 0.11);
  const peak = PROFILE.indexOf(100);
  const sales = {
    total: "Rs " + (Math.round((486200 * grow) / 100) * 100).toLocaleString("en-US") + ".00",
    bills: Math.round(460 * grow) + " bills",
    bars: PROFILE.map((p, i) => ({ h: Math.max(4, Math.round(p * (i <= s + 6 ? 1 : 0.15))) + "%", bg: i === peak && s >= 7 ? ACCENT : "rgba(124,242,210,.32)" })),
  };

  /* Stock */
  const k = t % 4;
  const stock = ([[62, "In stock"], [k >= 2 ? 18 : 24, k >= 2 ? "Low · reorder" : "Low"], [78, "In stock"], [k === 3 ? 92 : 40, k === 3 ? "Transfer received" : "In stock"]] as [number, string][])
    .map(([w, lvl]) => ({ w: w + "%", lvl, c: w < 30 ? "#FFC870" : ACCENT }));

  return { home, queue, ex, adv, day, chq, sales, stock };
}

export const STATIC_TICKS = { home: 1, queue: 0, ex: 5, adv: 6, day: 8, chq: 0, sales: 11, stock: 2 } as const;

export function staticFrame() {
  const out = {} as ReturnType<typeof frame>;
  for (const [k, t] of Object.entries(STATIC_TICKS)) (out as any)[k] = (frame(t) as any)[k];
  return out;
}
