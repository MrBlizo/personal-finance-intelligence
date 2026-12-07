// Typed client for the Personal Finance backend. In production the UI is served by the
// backend itself (same origin); with `next dev` on port 3000 it calls the
// API on 127.0.0.1:8765.

export type Id = number;

export interface Settings {
  base_currency: string;
  currencies_in_use: string[];
  schema_version: number;
  fx_auto_update: boolean;
  fx_last_update: string | null;
  price_auto_update: boolean;
  price_last_update: string | null;
  language: "en" | "fr" | "ar";
  date_format: "auto" | "mdy" | "dmy" | "ymd";
  theme: "system" | "light" | "dark";
  app_lock: "off" | "hello";
  lock_after_minutes: number;
  auto_categorize: boolean;
  auto_categorize_threshold: number;
  allocation_targets: Record<string, number>;
  stooq_api_key_set: boolean;
  stooq_api_key_hint: string | null;
  twelvedata_api_key_set: boolean;
  twelvedata_api_key_hint: string | null;
  alphavantage_api_key_set: boolean;
  alphavantage_api_key_hint: string | null;
  budget_mode: "limits" | "envelope";
  accent_color: string | null;
  home_layout: HomeCard[];
  setup_done: boolean;
  update_check: boolean;
}
export type HomeCardId = "review" | "cash_flow" | "spending" | "budgets"
  | "net_worth" | "upcoming" | "insights" | "accounts" | "goals";
export interface HomeCard { id: HomeCardId; hidden: boolean }
export interface Backup {
  name: string; kind: string; size: number; created: string;
  folder: string; encrypted: boolean; legacy: boolean; warning: string | null;
}
export interface SyncDevice { id: string; name: string; seen: string | null }
export interface SyncStatus {
  enabled: boolean; folder: string | null; device_id: string | null;
  device_name: string | null; last_sync: string | null; last_error: string | null;
  sent: number; received: number; pending: number; devices: SyncDevice[];
  suggestions: { provider: string; path: string }[];
  phone_ready: boolean; folder_label: string | null;
  google_available: boolean; google_signed_in: boolean;
}
export interface BackupList {
  folder: string; default_folder: string; chosen_folder: string | null;
  folder_warning: string | null; encrypt: boolean; has_password: boolean;
  available: boolean; backups: Backup[];
}
export interface DebtInfo {
  currency: string; warnings: string[];
  debts: {
    account_id: Id; name: string; type: string; currency: string; owed: number;
    owed_base: number | null; apr: number; min_payment: number;
    min_payment_base: number | null; has_terms: boolean;
  }[];
}
export interface PayoffPlan {
  strategy: string; months: number | null; payoff_date: string | null;
  interest: number; paid: number; schedule: number[];
  debts: { account_id: Id; name: string; payoff_month: number | null;
    payoff_date: string | null; interest: number }[];
}
export interface DebtPlan {
  currency: string; extra: number; start: string; warnings: string[];
  plans: Record<"avalanche" | "snowball" | "minimum", PayoffPlan>;
}
export interface CalendarData {
  year: number; currency: string; first_year: number; missing_fx: string[];
  max_spend: number; days: { date: string; spend: number; income: number }[];
  review: {
    spend: number; income: number; net: number; savings_rate: number | null;
    days: number; spend_days: number; no_spend_days: number; daily_average: number;
    top_categories: { category: string; spend: number; share: number }[];
    biggest: { date: string; description: string; spend: number } | null;
    busiest_weekday: number | null; highest_month: number | null; lowest_month: number | null;
    months: { month: number; name: string; spend: number; income: number }[];
    previous: { spend: number; income: number; spend_change: number | null; income_change: number | null };
  };
}
export interface ReconcileData {
  account_id: Id; account_name: string; currency: string; statement_date: string;
  cleared_balance: number; balance: number;
  last: { statement_date: string; statement_balance: number } | null;
  transactions: Txn[];
}
export interface BulkResult {
  updated: number; deleted: number; skipped: number; reasons: Record<string, number>;
}
export interface LegacyData {
  size: number; items: string[]; dumps: number; dump_size: number;
}
export interface SplitPart {
  category_id: Id | null; amount: number; note: string | null;
  category_name?: string | null;
}
export interface Attachment {
  id: Id; filename: string; size: number; content_type: string;
  created_at: string | null;
}
export interface TagInfo { id: Id; name: string; count: number }
export interface Account {
  id: Id; name: string; type: string; currency: string;
  institution: string | null; opening_balance: number; opening_date: string;
  is_archived: boolean; is_demo: boolean; notes: string | null;
  balance: number; balance_base: number | null; holdings_base: number;
}
export interface Category {
  id: Id; name: string; kind: "income" | "expense";
  parent_id: Id | null; color: string | null; full_name: string;
  icon: string | null;
}
export interface Txn {
  id: Id; account_id: Id; account_name: string; currency: string;
  txn_date: string; amount: number; amount_base: number | null;
  kind: "income" | "expense" | "transfer"; description: string;
  merchant: string | null; category_id: Id | null;
  category_name: string | null; transfer_group: string | null;
  import_batch_id: Id | null; trade_id: Id | null; notes: string | null;
  splits: SplitPart[]; tags: string[]; attachments: number;
  cleared: boolean; reconciled: boolean; reviewed: boolean;
}
// --- 0.6 -----------------------------------------------------------------
export interface EnvelopeTarget {
  kind: "monthly" | "weekly" | "yearly" | "by_date"; amount: number;
  due_date: string | null;
}
export interface EnvelopeRow {
  category_id: Id | null; name: string; parent_id: Id | null;
  icon: string | null; color: string | null;
  carry_in: number; assigned: number; activity: number; available: number;
  target: EnvelopeTarget | null; need: number; shortfall: number;
  status: "ok" | "funded" | "underfunded" | "overspent";
}
export interface EnvelopeMonth {
  month: string; currency: string; ready_to_assign: number;
  assigned_in_future: number; total_assigned: number; total_activity: number;
  total_available: number; overspent: number; underfunded: number;
  groups: { id: Id | null; name: string | null; items: EnvelopeRow[] }[];
  missing_fx: string[];
}
export interface QuickAssign {
  changes: { category_id: Id; name: string; old: number; new: number }[];
  applied: boolean; total: number;
}
export interface PeriodBudget {
  id: Id; name: string; amount: number; period: "weekly" | "monthly" | "custom";
  start_date: string; end_date: string | null; tag_id: Id | null;
  tag: string | null; category_ids: Id[]; categories: string[];
  notes: string | null; currency: string;
  current: {
    start: string; end: string; spent: number; remaining: number;
    pct: number | null; days_left: number; per_day: number;
    upcoming: boolean; ended: boolean;
  };
  history: { start: string; end: string; spent: number }[];
}
export interface Iou {
  id: Id; person: string; direction: "lent" | "borrowed"; amount: number;
  currency: string; iou_date: string; due_date: string | null;
  note: string | null; settled_on: string | null; repaid: number;
  open: number; overdue: boolean;
  payments: { id: Id; paid_on: string; amount: number; note: string | null }[];
}
export interface IouSummary {
  currency: string; items: Iou[];
  people: { person: string; balance: number }[];
  owed_to_me: number; owed_by_me: number; missing_fx: string[];
}
export interface LoanSchedule {
  account_id: Id; name: string; currency: string; owed: number; apr: number;
  payment: number; finish_by?: string; payment_to_finish?: number;
  schedule: {
    rows: { date: string; payment: number; interest: number;
      principal: number; balance: number }[];
    months: number | null; total_interest: number | null;
    payoff_date: string | null; never: boolean;
  };
}
export interface PayeeHint {
  payee: string; count: number; last_date: string;
  category_id: Id | null; kind: string | null; last_amount: number | null;
}
export interface PayeeTotal {
  payee: string; total: number; count: number; average: number; last_date: string;
}
export interface YnabReport {
  accounts_created: string[]; categories_created: string[];
  transactions: number; transfers: number; splits: number; duplicates: number;
  assignments: number; skipped: string[]; checked_month: string | null;
  differences: { category: string; ynab: number; pfi: number; difference: number }[];
}

export interface FxRate {
  id: Id; rate_date: string; from_currency: string; to_currency: string;
  rate: number; source: string;
}
export interface Rule {
  id: Id; pattern: string; match_field: string; is_regex: boolean;
  category_id: Id; priority: number;
}
export interface Recurring {
  id: Id; name: string; account_id: Id; category_id: Id | null;
  amount: number; frequency: string; start_date: string;
  end_date: string | null; is_active: boolean; next_date: string | null;
  auto_post: boolean; remind_days: number; last_posted: string | null;
}
export interface Reminder {
  key: string; item_id: Id; name: string; date: string; amount: number;
  currency: string; account: string; days_left: number; auto_post: boolean;
}
export interface LearnStatus {
  examples: number; min_examples: number; n_train: number; n_test: number;
  accuracy: number | null; baseline: number | null; categories: number;
  coverage_at_threshold: number | null; accuracy_at_threshold: number | null;
  threshold: number;
}
export interface Suggestion {
  id: Id; txn_date: string; description: string; merchant: string | null;
  amount: number; currency: string; category_id: Id; category_name: string;
  confidence: number; why: string[];
}
export interface PerfHolding {
  id: Id; symbol: string; name: string; asset_class: string;
  value_base: number | null; xirr: number | null; dividends_12m: number;
  yield_12m: number | null;
}
export interface AllocationRow {
  asset_class: string; value: number; actual_pct: number;
  target_pct: number | null; drift_pp: number | null; rebalance: number | null;
}
export interface Performance {
  base_currency: string; holdings: PerfHolding[];
  total: { value: number; xirr: number | null; twr_cumulative: number | null;
    twr_annualised: number | null; dividends_12m: number };
  twr_months: { month: string; return: number | null; value: number }[];
  dividends_by_year: { year: number; amount: number }[];
  allocation: AllocationRow[];
}
export interface MonthlyReport {
  month: string; currency: string; income: number; expenses: number;
  net: number; savings_rate: number | null; net_worth: number;
  net_worth_change: number;
  categories: { category: string; this: number; prev: number; avg3: number }[];
  budgets: BudgetItem[];
  largest: { date: string; description: string; category: string; amount: number }[];
  payees: { payee: string; amount: number; count: number }[];
  portfolio_value: number; month_return: number | null; dividends: number;
  uncategorised: { count: number; amount: number }; missing_fx: string[];
}
export interface NetWorthPoint {
  date: string; total: number; liquid: number; investments: number;
  change?: number;
}
export interface BudgetItem {
  id: Id; category_id: Id; category: string; budget: number; spent: number;
  remaining: number; pct: number | null; projected: number;
  status: "ok" | "at_risk" | "over";
}
export interface BudgetStatus {
  month: string; currency: string; days_elapsed: number;
  days_in_month: number; total_budget: number; total_spent: number;
  items: BudgetItem[]; missing_fx: string[];
}
export interface Goal {
  id: Id; name: string; currency: string; target_amount: number;
  target_date: string | null; account_id: Id | null; saved_amount: number;
  manual_saved_amount: number; priority: number; notes: string | null;
  progress: number; remaining: number; months_left: number | null;
  required_monthly: number | null; recent_monthly_saving: number | null;
  projected_completion: string | null; status: string; note: string | null;
}
export interface Holding {
  id: Id; account_id: Id; symbol: string; name: string; asset_class: string;
  currency: string; quantity: number; avg_cost: number; cost_basis: number;
  last_price: number | null; price_date: string | null;
  market_value: number | null; unrealized_pl: number | null;
  unrealized_pl_pct: number | null; realized_pl: number; dividends: number;
  market_value_base: number | null; cost_basis_base: number | null;
  price_source: "manual" | "yahoo" | "stooq" | "twelvedata" | "alphavantage" | "coingecko"; price_symbol: string | null;
  notes: string | null;
}
export interface Trade {
  id: Id; holding_id: Id; trade_date: string; trade_type: string;
  quantity: number; price: number; fees: number; cash_amount: number | null;
  notes: string | null;
}
export interface Summary {
  currency: string; start: string; end: string; income: number;
  expenses: number; net: number; savings_rate: number | null;
  avg_monthly_income: number; avg_monthly_expenses: number;
  transactions: number; net_worth: number; liquid: number;
  investments: number; liabilities: number; missing_fx: string[];
  unpriced_holdings: string[];
}
export interface Insight {
  type: string; severity: "info" | "warning" | "positive";
  title: string; detail: string; data: Record<string, unknown>;
  i18n?: { title: string; title_vars: Record<string, string | number>;
    detail: string; detail_vars: Record<string, string | number> };
}

const TRANSLATED_VARS = new Set(["cat", "cadence", "month"]);
/** Translated title and detail of an insight (English if no template). */
export function insightText(i: Insight, t: (k: string, v?: Record<string, string | number>) => string) {
  if (!i.i18n) return { title: i.title, detail: i.detail };
  const tr = (vars: Record<string, string | number>) => Object.fromEntries(
    Object.entries(vars).map(([k, v]) => [k, TRANSLATED_VARS.has(k) ? t(String(v)) : v]));
  return { title: t(i.i18n.title, tr(i.i18n.title_vars)),
    detail: t(i.i18n.detail, tr(i.i18n.detail_vars)) };
}
export interface Forecast {
  base_currency: string; origin: string; horizon_days: number;
  simulations: number; lookback_days_used: number; start_balance: number;
  dates: string[]; p5: number[]; p50: number[]; p95: number[];
  expected_end: number; threshold: number; prob_below_threshold: number;
  discretionary_daily_mean: number; scheduled_total: number;
  upcoming: { date: string; name: string; amount_base: number }[];
  notes: string[]; method: string; figure: PlotFigure;
}
export interface ImportPreview {
  filename: string; sha256: string; already_imported: boolean;
  delimiter: string; encoding: string; columns: string[];
  rows: Record<string, string | null>[];
  guess: Record<string, string | boolean | null>;
  preset: { id: Id | null; name: string; builtin?: boolean;
    mapping: Record<string, unknown> } | null;
  format: "csv" | "ofx" | "qif" | "camt";
  skip_rows?: number;
}
export interface ImportResult {
  batch_id: Id; rows_total: number; rows_imported: number;
  rows_duplicate: number; rows_failed: number; errors: string[];
  categorized: number; learned?: number; preset?: string | null;
  rows_skipped?: number;
}
export interface PossibleDuplicate {
  line: number; txn_date: string; amount: number; description: string;
  merchant: string | null;
  existing: { id: Id; txn_date: string; description: string; merchant: string | null };
}
export interface ImportCheck {
  rows_total: number; rows_new: number; rows_duplicate: number;
  rows_failed: number; errors: string[]; possible: PossibleDuplicate[];
}
export interface ImportBatch {
  id: Id; account_id: Id; filename: string; rows_total: number;
  rows_imported: number; rows_duplicate: number; rows_failed: number;
  imported_at: string;
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type PlotFigure = { data: any[]; layout: Record<string, any> };

export class ApiError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

function base(): string {
  if (typeof window === "undefined") return "";
  return window.location.port === "3000" ? "http://127.0.0.1:8765" : "";
}

function detail(body: unknown, status: number): string {
  if (body && typeof body === "object" && "detail" in body) {
    const d = (body as { detail: unknown }).detail;
    if (typeof d === "string") return d;
    if (Array.isArray(d)) {
      return d.map((e) => {
        const loc = Array.isArray(e.loc) ? e.loc.slice(1).join(".") : "";
        return `${loc ? loc + ": " : ""}${e.msg}`;
      }).join("; ");
    }
  }
  return `Request failed (HTTP ${status}).`;
}

export async function api<T>(path: string, init: RequestInit & {
  json?: unknown; query?: Record<string, unknown>;
} = {}): Promise<T> {
  const { json, query, ...rest } = init;
  let url = base() + path;
  if (query) {
    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries(query)) {
      if (v === undefined || v === null || v === "") continue;
      if (Array.isArray(v)) v.forEach((x) => qs.append(k, String(x)));
      else qs.append(k, String(v));
    }
    const s = qs.toString();
    if (s) url += "?" + s;
  }
  const headers: Record<string, string> = {};
  if (json !== undefined) headers["Content-Type"] = "application/json";
  let res: Response;
  try {
    res = await fetch(url, {
      credentials: "include", ...rest, headers,
      body: json !== undefined ? JSON.stringify(json) : rest.body,
    });
  } catch {
    throw new ApiError(0, "Cannot reach the Personal Finance backend. If you are " +
      "developing, start it with `python run.py`; otherwise restart Personal Finance.");
  }
  if (res.status === 204) return undefined as T;
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(res.status, detail(body, res.status));
  return body as T;
}

export const get = <T>(path: string, query?: Record<string, unknown>) =>
  api<T>(path, { query });
export const post = <T>(path: string, json?: unknown,
  query?: Record<string, unknown>) =>
  api<T>(path, { method: "POST", json, query });
export const put = <T>(path: string, json: unknown) =>
  api<T>(path, { method: "PUT", json });
export const patch = <T>(path: string, json: unknown) =>
  api<T>(path, { method: "PATCH", json });
/** URL for a file download (the WebView saves it to Downloads). */
export function downloadUrl(path: string, query?: Record<string, unknown>) {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(query ?? {})) {
    if (v !== undefined && v !== null && v !== "") qs.append(k, String(v));
  }
  const s = qs.toString();
  return base() + path + (s ? "?" + s : "");
}

export const del = <T = void>(path: string,
  query?: Record<string, unknown>) =>
  api<T>(path, { method: "DELETE", query });
