"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Badge, Button, Select, Switch, Tooltip,
} from "@fluentui/react-components";
import {
  Add20Regular, ArrowDownload20Regular, ArrowSync20Regular, Delete20Regular,
  Edit20Regular, LockClosed20Regular,
} from "@fluentui/react-icons";
import { usePrefs } from "@/components/AppFrame";
import { BackupPanel } from "@/components/BackupPanel";
import { BankSyncPanel } from "@/components/BankSyncPanel";
import { SyncPanel } from "@/components/SyncPanel";
import { OldDataRow } from "@/components/OldDataRow";
import { ConflictsRow, DataCheckRow, UpdateRow } from "@/components/TrustPanels";
import { CategoryDialog } from "@/components/CategoryDialog";
import { CategoryIcon } from "@/components/CategoryIcon";
import { ACCENTS, ThemePref, useTheme } from "@/components/Theme";
import { catLabel, categoryOptions, useRefs } from "@/components/refs";
import {
  Banner, Confirm, Empty, FormModal, PageHead, SettingRow, Spinner, useLoad,
} from "@/components/ui";
import {
  Category, FxRate, LearnStatus, Rule, Settings, del, downloadUrl,
  get, post, put,
} from "@/lib/api";
import { CURRENCIES, date, formatDay, num, pct, today, type DateFormatPref } from "@/lib/format";
import { LANGS, Lang, translate, useT } from "@/lib/i18n";
import { inShell, notifyLockSettings, queryHello, requestLock } from "@/lib/shell";
import { I } from "@/components/icons";
import { GUIDE_URL } from "@/components/CommandPalette";

/** 31 December: day and month can never be mixed up in the examples. */
const SAMPLE = new Date(2026, 11, 31);

type Info = { version: string; data_dir: string; database: string; database_file?: string; empty?: boolean };

export default function SettingsPage() {
  const t = useT();
  const { setLang, setDateFormat } = usePrefs();
  const theme = useTheme();
  const refs = useRefs();
  const rates = useLoad(() => get<FxRate[]>("/api/fx-rates"));
  const missing = useLoad(() => get<{ missing: string[] }>("/api/fx-rates/missing"));
  const rules = useLoad(() => get<Rule[]>("/api/rules"));
  const info = useLoad(() => get<Info>("/api/info"));
  const learn = useLoad(() => get<LearnStatus>("/api/learn/status"));
  const presets = useLoad(() => get<{ id: number; name: string }[]>("/api/import/presets"));
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ kind: "success" | "error" | "warning"; text: string } | null>(null);
  const [rateModal, setRateModal] = useState(false);
  const [showRates, setShowRates] = useState(false);
  const [catModal, setCatModal] = useState<Category | "new" | null>(null);
  const [ruleModal, setRuleModal] = useState<Rule | "new" | null>(null);
  const [confirm, setConfirm] = useState<{ text: string; run: () => Promise<void>; danger?: boolean } | null>(null);
  const [hello, setHello] = useState<boolean | null>(null);
  useEffect(() => { queryHello().then(setHello); }, []);
  const s = refs.data?.settings;
  const cats = refs.data?.categories ?? [];
  const catName = (id: number) => catLabel(cats.find((c) => c.id === id)?.full_name, t) || `#${id}`;
  const run = async (f: () => Promise<string>) => {
    try { setMsg({ kind: "success", text: await f() }); }
    catch (e) { setMsg({ kind: "error", text: (e as Error).message }); }
  };
  const save = async (body: Partial<Settings>) => {
    const out = await put<Settings>("/api/settings", body);
    refs.reload();
    return out;
  };
  const shell = typeof window !== "undefined" && inShell();

  return (
    <>
      <PageHead title={t("Settings")} />
      {msg && <Banner kind={msg.kind} onClose={() => setMsg(null)}>{msg.text}</Banner>}
      {!s && <Spinner />}
      {s && (
        <div className="settings-cols">
          <section className="settings-block">
            <div className="group-title">{t("General")}</div>
            <div className="settings-group">
              <SettingRow icon={I.translate} title={t("Language")}
                description={t("Language of the app and the monthly PDF report (Arabic reports are generated in English).")}>
                <Select value={s.language} onChange={(_, d) => run(async () => {
                  await save({ language: d.value as Lang });
                  setLang(d.value as Lang);
                  return translate(d.value as Lang, "Language changed.");
                })}>
                  {LANGS.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
                </Select>
              </SettingRow>
              <SettingRow icon={I.calendarMonth} title={t("Date format")}
                description={t("How dates are shown and typed. Automatic follows the language: month first in English, day first in French and Arabic.")}>
                <Select value={s.date_format ?? "auto"} onChange={(_, d) => run(async () => {
                  const f = d.value as DateFormatPref;
                  await save({ date_format: f });
                  setDateFormat(f);
                  return t("Date format changed.");
                })}>
                  <option value="auto">{t("Automatic ({example})", { example: formatDay(SAMPLE, s.language === "en" ? "mdy" : "dmy") })}</option>
                  <option value="mdy">{`MM/DD/YYYY (${formatDay(SAMPLE, "mdy")})`}</option>
                  <option value="dmy">{`DD/MM/YYYY (${formatDay(SAMPLE, "dmy")})`}</option>
                  <option value="ymd">{`YYYY-MM-DD (${formatDay(SAMPLE, "ymd")})`}</option>
                </Select>
              </SettingRow>
              <SettingRow icon={I.contrast} title={t("Theme")}
                description={t("Light, dark, or the same as Windows. Also in the top right corner of every page.")}>
                <Select value={theme.pref} onChange={(_, d) => theme.setPref(d.value as ThemePref)}>
                  <option value="system">{t("Same as Windows")}</option>
                  <option value="light">{t("Light")}</option>
                  <option value="dark">{t("Dark")}</option>
                </Select>
              </SettingRow>
              <SettingRow icon={I.palette} title={t("Accent colour")}
                description={t("Colours buttons, highlights and menus. Indigo matches the phone app and the website. Tiles and charts keep the same calm colours in light and dark mode.")}>
                <div className="swatches">
                  {ACCENTS.map((a) => (
                    <Tooltip key={a.id || "default"} content={t(a.label)} relationship="label">
                      <button type="button" className={`swatch ${theme.accent === a.id ? "selected" : ""}`}
                        style={{ background: a.hex }} onClick={() => theme.setAccent(a.id)} />
                    </Tooltip>))}
                </div>
              </SettingRow>
              <SettingRow icon={I.payments} title={t("Reporting currency")}
                description={t("Currencies in use: {list}", { list: s.currencies_in_use.join(", ") || "—" })}>
                <Select value={s.base_currency} onChange={(_, d) => run(async () => {
                  await save({ base_currency: d.value }); missing.reload();
                  return t("Reports are now shown in {cur}.", { cur: d.value });
                })}>
                  {CURRENCIES.map((c) => <option key={c}>{c}</option>)}
                </Select>
              </SettingRow>
            </div>
          </section>

          <section className="settings-block">
            <div className="group-title">{t("Privacy & security")}</div>
            <div className="settings-group">
              <SettingRow icon={I.lock} title={t("App lock with Windows Hello")}
                description={!shell ? t("Only available in the desktop app.")
                  : hello === false ? t("Windows Hello is not set up on this PC. Set up a PIN, fingerprint or face in Windows Settings › Accounts › Sign-in options.")
                  : t("Ask for your face, fingerprint or Windows PIN when Personal Finance opens and after it has been idle.")}>
                {s.app_lock === "hello" && shell && (
                  <Button icon={<LockClosed20Regular />} onClick={() => requestLock()}>{t("Lock now")}</Button>)}
                <Switch checked={s.app_lock === "hello"} disabled={!shell || hello === false}
                  onChange={(_, d) => run(async () => {
                    const mode = d.checked ? "hello" : "off";
                    const out = await save({ app_lock: mode });
                    notifyLockSettings(mode, out.lock_after_minutes);
                    return d.checked ? t("App lock is on.") : t("App lock is off.");
                  })} />
              </SettingRow>
              {s.app_lock === "hello" && (
                <SettingRow title={t("Lock after inactivity")}
                  description={t("Also locks when the window is minimised for this long.")}>
                  <Select value={String(s.lock_after_minutes)} onChange={(_, d) => run(async () => {
                    const out = await save({ lock_after_minutes: Number(d.value) });
                    notifyLockSettings(out.app_lock, out.lock_after_minutes);
                    return t("Saved.");
                  })}>
                    {[1, 5, 15, 30, 60, 0].map((m) => (
                      <option key={m} value={m}>{m === 0 ? t("Only when the app starts")
                        : t("{n} minutes", { n: m })}</option>))}
                  </Select>
                </SettingRow>)}
              <div className="caption" style={{ padding: "4px 16px" }}>
                {t("The lock protects the app window. Your data stays on this PC; to encrypt the disk use BitLocker or Device encryption.")}</div>
            </div>
          </section>

          <section className="settings-block">
            <div className="group-title">{t("Smart categories")}</div>
            <div className="settings-group">
              <SettingRow icon={I.autoAwesome} title={t("Categorise imports automatically")}
                description={t("Uses what Personal Finance learned from the transactions you categorised yourself. Rules always come first.")}>
                <Switch checked={s.auto_categorize} onChange={(_, d) => run(async () => {
                  await save({ auto_categorize: d.checked });
                  return d.checked ? t("Automatic categorisation is on.") : t("Automatic categorisation is off.");
                })} />
              </SettingRow>
              <SettingRow title={t("Minimum confidence")}
                description={t("Suggestions below this are left for you to review.")}>
                <Select value={String(s.auto_categorize_threshold)} onChange={(_, d) => run(async () => {
                  await save({ auto_categorize_threshold: Number(d.value) }); learn.reload();
                  return t("Saved.");
                })}>
                  {[0.6, 0.7, 0.8, 0.9, 0.95].map((x) => <option key={x} value={x}>{pct(x, 0)}</option>)}
                </Select>
              </SettingRow>
              <SettingRow title={t("How well it works on your data")}
                description={learn.data?.accuracy == null
                  ? t("Needs at least {n} categorised transactions in 2+ categories ({have} so far).",
                    { n: learn.data?.min_examples ?? 20, have: learn.data?.examples ?? 0 })
                  : t("Trained on your older {a} transactions and tested on the newest {b}: {acc} correct (always guessing the most common category: {base}). At {thr} confidence it decides {cov} of them, {acc2} correctly.", {
                    a: learn.data.n_train, b: learn.data.n_test, acc: pct(learn.data.accuracy, 0),
                    base: pct(learn.data.baseline, 0), thr: pct(learn.data.threshold, 0),
                    cov: pct(learn.data.coverage_at_threshold, 0),
                    acc2: pct(learn.data.accuracy_at_threshold, 0) })}>
                <Link href="/transactions/?uncategorized=1"><Button>{t("Review uncategorised")}</Button></Link>
              </SettingRow>
            </div>
          </section>

          <section className="settings-block">
            <div className="group-title">{t("Exchange rates & prices")}</div>
            <div className="settings-group">
              <SettingRow icon={I.currencyExchange} title={t("Update exchange rates automatically")}
                description={(s.fx_last_update ? t("Last update {d}.", { d: date(s.fx_last_update) }) + " " : "")
                  + t("Free Exchange API, once a day; only currency codes are sent.")}>
                <Button icon={<ArrowSync20Regular />} disabled={busy === "fx"} onClick={() => run(async () => {
                  setBusy("fx");
                  try {
                    const r = await post<{ stored: number; currencies: string[]; missing: string[]; date: string | null }>(
                      "/api/fx-rates/fetch");
                    rates.reload(); missing.reload(); refs.reload();
                    return r.currencies.length
                      ? t("Downloaded rates of {d} for {list} ({n} new values incl. monthly history).",
                        { d: r.date ?? "", list: r.currencies.join(", "), n: r.stored })
                        + (r.missing.length ? " " + t("Not available: {list}.", { list: r.missing.join(", ") }) : "")
                      : t("Only the reporting currency is in use; no rates needed.");
                  } finally { setBusy(null); }
                })}>{busy === "fx" ? t("Downloading…") : t("Update now")}</Button>
                <Switch checked={s.fx_auto_update} onChange={(_, d) => run(async () => {
                  await save({ fx_auto_update: d.checked });
                  return d.checked ? t("Rates will be updated automatically once a day.")
                    : t("Automatic rate updates are off.");
                })} />
              </SettingRow>
              {!!missing.data?.missing.length && (
                <Banner kind="warning">{t("Missing a rate to {cur} for: {list}.",
                  { cur: s.base_currency, list: missing.data.missing.join(", ") })}</Banner>)}
              <SettingRow title={t("Exchange-rate table")}
                description={t("Each transaction uses the latest rate on or before its date; inverse and cross rates are derived automatically.")}>
                <Button icon={<Add20Regular />} onClick={() => setRateModal(true)}>{t("Add rate")}</Button>
                <Button appearance="subtle" onClick={() => setShowRates(!showRates)}>
                  {showRates ? t("Hide") : t("Show ({n})", { n: rates.data?.length ?? 0 })}</Button>
              </SettingRow>
              {showRates && (
                <div className="setting-body table-wrap" style={{ maxHeight: 320 }}>
                  {rates.data?.length === 0 && <Empty>{t("No rates yet.")}</Empty>}
                  {!!rates.data?.length && (
                    <table><thead><tr><th>{t("Date")}</th><th>{t("Pair")}</th><th className="num">{t("Rate")}</th>
                      <th>{t("Source")}</th><th /></tr></thead>
                      <tbody>{rates.data.map((r) => (
                        <tr key={r.id}><td>{date(r.rate_date)}</td>
                          <td>1 {r.from_currency} = … {r.to_currency}</td>
                          <td className="num">{num(r.rate, 6)}</td><td className="muted">{r.source}</td>
                          <td className="actions"><Button appearance="subtle" size="small" icon={<Delete20Regular />}
                            aria-label={t("Delete")} onClick={async () => {
                              await del(`/api/fx-rates/${r.id}`); rates.reload(); missing.reload();
                            }} /></td></tr>))}</tbody></table>)}
                </div>)}
              <SettingRow icon={I.trendingUp} title={t("Update investment prices automatically")}
                description={(s.price_last_update ? t("Last update {d}.", { d: date(s.price_last_update) }) + " " : "")
                  + t("Once a day for holdings with an online price source; only the symbol and that provider's key are sent.")}>
                <Switch checked={s.price_auto_update} onChange={(_, d) => run(async () => {
                  await save({ price_auto_update: d.checked });
                  return t("Saved.");
                })} />
              </SettingRow>
            </div>
          </section>

          <section className="settings-block wide">
            <div className="group-title">{t("Categories & rules")}</div>
            <div className="grid g2">
              <section className="card section">
                <div className="section-head">
                  <h2>{t("Categories")}</h2>
                  <Button size="small" icon={<Add20Regular />} onClick={() => setCatModal("new")}>{t("Add")}</Button>
                </div>
                <div className="table-wrap" style={{ maxHeight: 420 }}>
                  <table><tbody>{cats.map((c) => (
                    <tr key={c.id}>
                      <td><span className="cat-cell" style={{ paddingInlineStart: c.parent_id ? 20 : 0 }}>
                        <CategoryIcon name={c.name} icon={c.icon} color={c.color} size={26} />
                        <span>{catLabel(c.full_name, t)}</span></span></td>
                      <td><Badge appearance="tint" color={c.kind === "income" ? "success" : "informative"}>
                        {t(c.kind === "income" ? "Income" : "Expense")}</Badge></td>
                      <td className="actions">
                        <Button appearance="subtle" size="small" icon={<Edit20Regular />} aria-label={t("Edit")}
                          onClick={() => setCatModal(c)} />
                        <Button appearance="subtle" size="small" icon={<Delete20Regular />} aria-label={t("Delete")}
                          onClick={() => setConfirm({ danger: true,
                            text: t("Delete “{c}”? Its transactions become uncategorised.", { c: catLabel(c.full_name, t) }),
                            run: async () => { await del(`/api/categories/${c.id}`); refs.reload(); } })} />
                      </td>
                    </tr>))}</tbody></table>
                </div>
              </section>
              <section className="card section">
                <div className="section-head">
                  <div><h2>{t("Categorisation rules")}</h2>
                    <div className="caption">{t("Text that appears in a description or payee gets the category. Higher priority wins.")}</div></div>
                  <div className="commands">
                    <Button size="small" onClick={() => run(async () => {
                      const r = await post<{ updated: number }>("/api/rules/apply");
                      return t("{n} uncategorised transactions were categorised.", { n: r.updated });
                    })}>{t("Apply to uncategorised")}</Button>
                    <Button size="small" icon={<Add20Regular />} onClick={() => setRuleModal("new")}>{t("Add")}</Button>
                  </div>
                </div>
                {rules.data?.length === 0 && <Empty>{t("No rules yet. Example: “migros” → Groceries.")}</Empty>}
                {!!rules.data?.length && (
                  <div className="table-wrap"><table><thead><tr><th>{t("Pattern")}</th><th>{t("Category")}</th>
                    <th className="num">{t("Priority")}</th><th /></tr></thead>
                    <tbody>{rules.data.map((r) => (
                      <tr key={r.id}><td><code>{r.pattern}</code>{" "}
                        {r.is_regex && <Badge appearance="outline" size="small">regex</Badge>}</td>
                        <td>{catName(r.category_id)}</td><td className="num">{r.priority}</td>
                        <td className="actions">
                          <Button appearance="subtle" size="small" icon={<Edit20Regular />} aria-label={t("Edit")}
                            onClick={() => setRuleModal(r)} />
                          <Button appearance="subtle" size="small" icon={<Delete20Regular />} aria-label={t("Delete")}
                            onClick={async () => { await del(`/api/rules/${r.id}`); rules.reload(); }} /></td>
                      </tr>))}</tbody></table></div>)}
              </section>
            </div>
          </section>

          <section className="settings-block">
            <div className="group-title">{t("Sync")}</div>
            <div className="settings-group">
              <SyncPanel onMessage={setMsg} onSynced={() => { refs.reload(); rules.reload(); }} />
              <ConflictsRow />
            </div>
          </section>

          <section className="settings-block">
            <div className="group-title">{t("Bank sync")}</div>
            <div className="settings-group">
              <BankSyncPanel onMessage={setMsg} />
            </div>
          </section>

          <section className="settings-block">
            <div className="group-title">{t("Backup & data")}</div>
            <div className="settings-group">
              <BackupPanel onMessage={setMsg} onRestored={() => {
                refs.reload(); rates.reload(); rules.reload(); presets.reload();
              }} />
              <div id="data" />
              <DataCheckRow onMessage={setMsg} />
              <OldDataRow onMessage={setMsg} />
              <SettingRow icon={I.download} title={t("Import presets")}
                description={t("Saved column settings per bank file format, applied automatically to files with the same columns.")}>
                {presets.data?.length === 0 && <span className="caption">{t("None yet")}</span>}
              </SettingRow>
              {!!presets.data?.length && (
                <div className="setting-body">
                  {presets.data.map((p) => (
                    <div className="list-row" key={p.id}><span className="grow">{p.name}</span>
                      <Button appearance="subtle" size="small" icon={<Delete20Regular />} aria-label={t("Delete")}
                        onClick={async () => { await del(`/api/import/presets/${p.id}`); presets.reload(); }} /></div>))}
                </div>)}
              <SettingRow icon={I.fileSave} title={t("Export everything")}
                description={t("All transactions, accounts, holdings and monthly summaries as an Excel workbook.")}>
                <Button icon={<ArrowDownload20Regular />} as="a" href={downloadUrl("/api/export/workbook.xlsx")}>
                  {t("Excel workbook")}</Button>
              </SettingRow>
{refs.data?.accounts.some((a) => a.is_demo) && (
                <SettingRow icon={I.science} title={t("Demo data")}
                  description={t("Demo data from an earlier version of Personal Finance is still here. Remove it to keep only your own data.")}>
                  <Button onClick={() => setConfirm({ danger: true,
                    text: t("Remove all demo accounts, transactions, goals, budgets and demo rates?"),
                    run: async () => { await del("/api/demo"); refs.reload(); rates.reload();
                      setMsg({ kind: "success", text: t("Demo data removed.") }); } })}>{t("Remove")}</Button>
                </SettingRow>)}
            </div>
          </section>

          {info.data && (
            <section className="settings-block">
              <div className="group-title">{t("About")}</div>
              <div className="settings-group">
              <SettingRow icon={I.help} title={t("User guide")}
                description={t("Every feature explained step by step, with keyboard shortcuts.")}>
                <a className="link" href={GUIDE_URL} target="_blank" rel="noreferrer">{t("Open the guide")}</a>
              </SettingRow>
              <SettingRow icon={I.info} title={`Personal Finance ${info.data.version}`}
                description={<>{t("Database: {d}", { d: info.data.database })} · {t("Data folder:")}{" "}
                  <code>{info.data.data_dir}</code></>}>
                <a className="link" href="https://github.com/MrBlizo/personal-finance-intelligence"
                  target="_blank" rel="noreferrer">GitHub</a>
              </SettingRow>
              <SettingRow icon={I.volunteerActivism} title={t("Support Personal Finance")}
                description={t("Personal Finance is free and stays free. If it helps you, you can support its development. A donation unlocks nothing; every feature is for everyone.")}>
                <a className="link" href="https://mrblizo.github.io/personal-finance-intelligence/support/"
                  target="_blank" rel="noreferrer">{t("Support Personal Finance")} ♥</a>
              </SettingRow>
              <UpdateRow onMessage={setMsg} />
              <SettingRow icon={I.lock} title={t("License")}
                description={t("Free to use. The source code is public so anyone can check it, but Personal Finance may not be sold, redistributed or published in changed versions.")}>
                <a className="link" href="https://github.com/MrBlizo/personal-finance-intelligence/blob/main/LICENSE"
                  target="_blank" rel="noreferrer">PolyForm Strict</a>
              </SettingRow>
              </div>
            </section>)}
        </div>)}

      {rateModal && (
        <FormModal title={t("Add exchange rate")} onClose={() => setRateModal(false)}
          initial={{ rate_date: today(), from_currency: missing.data?.missing[0] ?? "EUR",
            to_currency: s?.base_currency ?? "USD", rate: "" }}
          fields={[
            { name: "rate_date", label: t("Valid from"), type: "date", required: true },
            { name: "rate", label: t("Rate"), type: "number", step: "any", required: true,
              help: t("How many units of the second currency one unit of the first buys.") },
            { name: "from_currency", label: t("1 unit of"), type: "select", required: true,
              options: CURRENCIES.map((c) => ({ value: c, label: c })) },
            { name: "to_currency", label: t("equals … of"), type: "select", required: true,
              options: CURRENCIES.map((c) => ({ value: c, label: c })) },
          ]}
          onSubmit={async (v) => {
            await post("/api/fx-rates", { ...v, rate: String(v.rate) });
            rates.reload(); missing.reload(); refs.reload();
          }} />)}
      {catModal && <CategoryDialog category={catModal === "new" ? null : catModal} all={cats}
        onClose={() => setCatModal(null)} onSaved={() => refs.reload()} />}
      {ruleModal && (() => {
        const r = ruleModal === "new" ? null : ruleModal;
        return (
          <FormModal title={r ? t("Edit rule") : t("Add rule")} onClose={() => setRuleModal(null)}
            initial={r ? { ...r } as never : { pattern: "", match_field: "any", is_regex: false, category_id: "", priority: 0 }}
            fields={[
              { name: "pattern", label: t("Text contains"), required: true },
              { name: "category_id", label: t("Category"), type: "select", required: true,
                options: categoryOptions(cats, undefined, t) },
              { name: "match_field", label: t("Look in"), type: "select", required: true, options: [
                { value: "any", label: t("Description or payee") }, { value: "description", label: t("Description") },
                { value: "merchant", label: t("Payee") }] },
              { name: "priority", label: t("Priority"), type: "number" },
              { name: "is_regex", label: t("Pattern is a regular expression"), type: "switch", full: true },
            ]}
            onSubmit={async (v) => {
              const body = { ...v, category_id: Number(v.category_id), priority: Number(v.priority || 0) };
              if (r) await put(`/api/rules/${r.id}`, body); else await post("/api/rules", body);
              rules.reload();
            }} />);
      })()}
      {confirm && <Confirm danger={confirm.danger} text={confirm.text} onYes={confirm.run}
        onClose={() => setConfirm(null)} />}
    </>
  );
}
