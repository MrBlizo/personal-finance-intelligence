// Formatting helpers (US conventions: 1,234.50).

const nf = new Map<number, Intl.NumberFormat>();
function fmt(decimals: number) {
  if (!nf.has(decimals)) {
    nf.set(decimals, new Intl.NumberFormat("en-US", {
      minimumFractionDigits: decimals, maximumFractionDigits: decimals,
    }));
  }
  return nf.get(decimals)!;
}

// In right-to-left layouts, numbers such as 53'093 must be kept as one
// left-to-right run, otherwise the bidi algorithm reorders the groups.
// Unicode isolates (LRI ... PDI) do that and are invisible.
const isolate = (s: string) =>
  typeof document !== "undefined" && document.documentElement.dir === "rtl"
    ? `\u2066${s}\u2069` : s;

export function money(v: number | null | undefined, currency?: string,
  decimals = 2): string {
  if (v === null || v === undefined || Number.isNaN(v)) return "—";
  const s = fmt(decimals).format(v);
  return isolate(currency ? `${currency} ${s}` : s);
}

export function num(v: number | null | undefined, decimals = 2): string {
  if (v === null || v === undefined || Number.isNaN(v)) return "—";
  return isolate(fmt(decimals).format(v));
}

export function pct(v: number | null | undefined, decimals = 1): string {
  if (v === null || v === undefined || Number.isNaN(v)) return "—";
  return isolate(`${(v * 100).toFixed(decimals)} %`);
}

// Dates follow the date format chosen in Settings; by default the app
// language: 11/16/2026 in English, 16/11/2026 in French and Arabic.
const LOCALES: Record<string, string> = { en: "en-US", fr: "fr-FR", ar: "ar-MA" };

export function locale(): string {
  const lang = typeof document !== "undefined"
    ? document.documentElement.lang : "en";
  return LOCALES[lang] ?? "en-US";
}

/** The order of day, month and year in dates: chosen in Settings, or by
 *  the app language ("auto": month first in English, day first in French
 *  and Arabic). */
export type DateOrder = "mdy" | "dmy" | "ymd";
export type DateFormatPref = "auto" | DateOrder;

export function dateOrder(): DateOrder {
  const pref = typeof document !== "undefined"
    ? document.documentElement.dataset.dateFormat : undefined;
  if (pref === "mdy" || pref === "dmy" || pref === "ymd") return pref;
  return locale() === "en-US" ? "mdy" : "dmy";
}

/** The pattern shown as a hint in date fields, e.g. "MM/DD/YYYY". */
export function datePattern(order: DateOrder = dateOrder()): string {
  return order === "mdy" ? "MM/DD/YYYY" : order === "dmy" ? "DD/MM/YYYY" : "YYYY-MM-DD";
}

/** A calendar day in the chosen order: 12/07/2026, 07/12/2026 or 2026-12-07. */
export function formatDay(d: Date, order: DateOrder = dateOrder()): string {
  const p = (n: number) => String(n).padStart(2, "0");
  const dd = p(d.getDate()), mm = p(d.getMonth() + 1), yyyy = String(d.getFullYear());
  return order === "mdy" ? `${mm}/${dd}/${yyyy}`
    : order === "dmy" ? `${dd}/${mm}/${yyyy}` : `${yyyy}-${mm}-${dd}`;
}

/** Reads a typed day (any of / . - or space between the parts; a year of
 *  two digits means 20xx) and returns it as YYYY-MM-DD, or null when it is
 *  not a real date. A four-digit first part is always read as the year. */
export function parseDay(text: string, order: DateOrder = dateOrder()): string | null {
  const parts = text.trim().split(/[\s./-]+/).filter(Boolean);
  if (parts.length !== 3 || parts.some((x) => !/^\d+$/.test(x))) return null;
  let y: string, m: string, d: string;
  if (parts[0].length === 4) [y, m, d] = parts;
  else if (order === "mdy") [m, d, y] = parts;
  else if (order === "dmy") [d, m, y] = parts;
  else [y, m, d] = parts;
  const year = y.length === 2 ? 2000 + +y : +y;
  if (y.length !== 2 && y.length !== 4) return null;
  const dt = new Date(year, +m - 1, +d);
  if (dt.getFullYear() !== year || dt.getMonth() !== +m - 1 || dt.getDate() !== +d) return null;
  return iso(dt);
}

export function date(v: string | null | undefined): string {
  if (!v) return "—";
  const d = new Date(v.length === 10 ? v + "T00:00:00" : v);
  return isolate(formatDay(d));
}

export function dateTime(v: string | null | undefined): string {
  if (!v) return "—";
  const d = new Date(v);
  return isolate(`${formatDay(d)} ${d.toLocaleTimeString(locale(), {
    hour: "2-digit", minute: "2-digit" })}`);
}

export function iso(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export const today = () => iso(new Date());

export function signClass(v: number | null | undefined): string {
  if (!v) return "";
  return v > 0 ? "pos" : "neg";
}

export const ACCOUNT_TYPES: Record<string, string> = {
  checking: "Checking", savings: "Savings", cash: "Cash",
  credit_card: "Credit card", investment: "Investment", loan: "Loan",
};
export const ASSET_CLASSES: Record<string, string> = {
  stock: "Stock", etf: "ETF", bond: "Bond", fund: "Fund", crypto: "Crypto",
  real_estate: "Real estate", commodity: "Commodity", cash: "Cash",
  other: "Other",
};
export const FREQUENCIES: Record<string, string> = {
  weekly: "Weekly", biweekly: "Every 2 weeks", monthly: "Monthly",
  quarterly: "Quarterly", yearly: "Yearly",
};
export const CURRENCIES = ["USD", "EUR", "GBP", "CHF", "MAD", "JPY", "CAD",
  "SEK", "NOK", "DKK", "PLN", "CZK", "AUD", "CNY", "TRY", "AED", "SAR"];

/** File size for people: "820 KB", "1.4 MB", "1.2 GB". */
export function bytes(n: number): string {
  if (n < 1048576) return `${num(Math.max(n, 1024) / 1024, 0)} KB`;
  if (n < 1073741824) return `${num(n / 1048576, 1)} MB`;
  return `${num(n / 1073741824, 1)} GB`;
}
