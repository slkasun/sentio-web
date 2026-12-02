/** Rupee formatting shared by the product mock-ups. */
const whole = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const cents = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** "Rs 1,234" */
export const rs0 = (n: number) => "Rs " + whole.format(Math.round(n));
/** "Rs 1,234.00" */
export const rs2 = (n: number) => "Rs " + cents.format(n);
