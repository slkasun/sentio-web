/**
 * Case study mock-ups (vehicle recovery marketplace) as a pure function of a tick.
 */
const money = (n: number) => "$" + n.toFixed(2);
const C = "#7CF2D2", O = "#6FB8FF", P = "#FFC870";

export const FLOW: [string, string, string, string][] = [
  ["Request", "Books a time, vehicle, pickup and drop-off.", "CUSTOMER", C],
  ["Card hold", "Quote shown; the amount is held, not charged.", "CUSTOMER", C],
  ["Approve", "Ops checks the request and confirms the price.", "OPERATIONS", O],
  ["Assign or bid", "Sent to one operator or opened for timed bids.", "OPERATIONS", O],
  ["Award", "Lowest bid by default; overrides need a reason.", "OPERATIONS", O],
  ["Tow & prove", "Live status plus pickup and drop-off photos.", "PARTNER", P],
  ["Pay out", "Customer charged; operator paid after proof.", "OPERATIONS", O],
];
export const CUST_ROWS = [["When", "Fri · 10:30 am"], ["Contact", "Customer A ✓"], ["Vehicle", "Hatchback · SAMPLE-01"], ["Pickup", "Roadside · Suburb A"], ["Drop-off", "Suburb B · 14 km"], ["Job", "Won’t start"]];
export const BIDS: [string, number, string, string, number][] = [
  ["Operator 1", 140, "25 min", "4.8", 1], ["Operator 2", 146, "18 min", "4.9", 3],
  ["Operator 3", 152, "30 min", "4.5", 2], ["Operator 4", 159, "15 min", "4.7", 4],
];
export const PART_STEPS = ["Accepted", "On the way", "At pickup", "Loaded", "Delivered"];
export const BRANDS = [
  { caption: "BRAND A", name: "Brand A", mark: "A", primary: "#4C6FFF", onPrimary: "#FFFFFF", dark: "#1B2436", markR: "8px", chipR: "10px", btnR: "10px", fieldR: "10px", edge: "rgba(76,111,255,.5)", glow: "rgba(76,111,255,.55)" },
  { caption: "BRAND B", name: "Brand B", mark: "B", primary: "#FF7A45", onPrimary: "#1B120D", dark: "#22160F", markR: "50%", chipR: "999px", btnR: "999px", fieldR: "999px", edge: "rgba(255,122,69,.5)", glow: "rgba(255,122,69,.5)" },
];
const TITLES = ["When do you need us?", "Verify your mobile", "Tell us about the vehicle", "Where’s the vehicle?", "Where is it going?", "What happened?", "Review & pay"];
const CALLOUTS = [["PICKUP", "Suburb A"], ["PICKUP", "Suburb A"], ["PICKUP", "Suburb A"], ["PICKUP", "Suburb A"], ["ROUTE", "A → B · 14 km"], ["ROUTE", "14 km · ~25 min"], ["QUOTE", "$200.00 held"]];
const NEXT = ["Start driving", "Arrived at pickup", "Add pickup photos", "Add pickup photos", "Mark vehicle as loaded", "Drive to drop-off", "Add drop-off photos", "Add drop-off photos", "Job complete", "Job complete"];

export function frame(t: number) {
  /* Lifecycle */
  const fa = t % 8;
  const flow = FLOW.map((f, i) => {
    const on = (i <= fa && fa < 7) || fa === 7;
    const cur = i === fa;
    const dot = on ? f[3] : "rgba(150,180,210,.25)";
    return {
      dotGlow: "0 0 12px " + dot,
      bd: cur ? f[3] : on ? "rgba(150,180,210,.3)" : "rgba(150,180,210,.14)",
      bg: cur ? "#0D1A24" : "#09121D",
      glow: cur ? `0 0 0 1px ${f[3]}, 0 18px 50px -22px ${f[3]}` : "none",
      dot,
    };
  });

  /* Customer booking */
  const c = t % 10;
  const cs = Math.min(c, 6);
  const cust = {
    stepLabel: c >= 7 ? "Submitted" : "Step " + (cs + 1) + " of 7",
    title: c >= 7 ? (c >= 8 ? "Approved. Your tow is booked" : "Waiting for approval") : TITLES[cs],
    bar: [0, 1, 2, 3, 4, 5, 6].map((i) => ({ bg: i <= cs ? "#7FA2FF" : "rgba(255,255,255,.18)" })),
    rows: CUST_ROWS.map((_, i) => ({ op: i < cs || c >= 7 ? 1 : 0.18, tf: i < cs || c >= 7 ? "none" : "translateY(6px)" })),
    pinA: cs >= 3 ? "translate(-50%, -100%)" : "translate(-50%, -100%) translateY(-26px)", pinAOp: cs >= 3 ? 1 : 0,
    pinB: cs >= 4 ? "translate(-50%, -100%)" : "translate(-50%, -100%) translateY(-26px)", pinBOp: cs >= 4 ? 1 : 0,
    routeOp: cs >= 4 ? 1 : 0,
    calloutOp: cs >= 3 ? 1 : 0, calloutK: CALLOUTS[cs][0], calloutV: CALLOUTS[cs][1],
    btn: c >= 7 ? (c >= 8 ? "Booked ✓" : "Request sent") : cs === 6 ? "Request tow · hold $200.00" : "Continue",
    btnBg: c >= 8 ? "#1E9E6A" : "#4C6FFF",
    done: c >= 7,
    doneTitle: c >= 8 ? "Approved and booked" : "Request sent",
    doneSub: c >= 8 ? "Card charged and an operator is being assigned. Live updates by SMS." : "$200.00 is held on the card. It’s only charged once the job is approved.",
  };

  /* Operations bidding */
  const b = t % 11;
  const visible = BIDS.filter((r) => b >= r[4]);
  const low = visible.length ? Math.min(...visible.map((r) => r[1])) : 0;
  const awarded = b >= 7;
  const mins = Math.max(0, 30 - b * 4);
  const bid = {
    rows: BIDS.map((r) => {
      const on = b >= r[4];
      const isLow = on && r[1] === low;
      return {
        op: on ? 1 : 0, tf: on ? "none" : "translateY(10px)", lowOp: isLow ? 1 : 0,
        bg: isLow ? (awarded ? "#E3F6EC" : "#FFF7E0") : "#FFFFFF",
        bd: isLow ? (awarded ? "#1E9E6A" : "#F0B400") : "#E4E7EC",
        radio: isLow ? "#141A26" : "#C8D2E0", radioFill: isLow ? "#141A26" : "#FFFFFF",
      };
    }),
    status: awarded ? "Awarded · " + visible.length + " bids" : b >= 6 ? "Bidding closed · " + visible.length + " bids" : "Closes in " + mins + ":00 · " + visible.length + (visible.length === 1 ? " bid" : " bids"),
    clockFg: awarded ? "#11714A" : "#8A5A00",
    btn: awarded ? "Awarded to Operator 1 ✓" : visible.length ? "Award to Operator 1 · " + money(low) : "Waiting for bids…",
    btnBg: awarded ? "#1E9E6A" : visible.length ? "#4C6FFF" : "#A7B1C2",
    btnRing: b === 6,
  };

  /* Partner job */
  const p = t % 10;
  const stg = [0, 1, 2, 2, 2, 3, 3, 4, 5, 5][p];
  const photo = (on: boolean) => ({ style: on ? "solid" : "dashed", bd: on ? "#C8D2E0" : "#9AA6B8", bg: on ? "#DCE3EC" : "#FFFFFF", camOp: on ? 1 : 0, addOp: on ? 0 : 1 });
  const pk = [p >= 3, p >= 4];
  const dp = [p >= 7, p >= 8];
  const part = {
    steps: PART_STEPS.map((_, i) => ({ bar: i < stg ? "#1E9E6A" : i === stg ? "#F0B400" : "#DDE2EA" })),
    pick: pk.map(photo), drop: dp.map(photo),
    stepTitle: "Step " + Math.min(stg + 1, 5) + " of 5 · " + PART_STEPS[Math.min(stg, 4)],
    pickCount: "· " + pk.filter(Boolean).length + " of 2", dropCount: "· " + dp.filter(Boolean).length + " of 2",
    btn: NEXT[p], btnBg: p >= 8 ? "#1E9E6A" : "#141A26", btnRing: p === 4 || p === 7,
    pay: p >= 9 ? "Paid ✓ Photos approved" : p >= 8 ? "Photos submitted · awaiting approval" : "Paid after pickup and drop-off photos are approved",
    payFg: p >= 9 ? "#11714A" : "#6B4A00",
  };

  return { flow, cust, bid, part };
}

export const STATIC_TICKS = { flow: 7, cust: 6, bid: 5, part: 7 } as const;

export function staticFrame() {
  const out = {} as ReturnType<typeof frame>;
  for (const [k, t] of Object.entries(STATIC_TICKS)) (out as any)[k] = (frame(t) as any)[k];
  return out;
}
