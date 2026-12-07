"use client";
// A date field that shows and reads dates in the order chosen in Settings
// (MM/DD/YYYY, DD/MM/YYYY or YYYY-MM-DD). The browser's own date input
// follows the Windows display language instead, which is how 12/07 could
// be read as 7 December by one person and 12 July by another.
import { Button, Input, Tooltip } from "@fluentui/react-components";
import { useEffect, useRef, useState } from "react";
import { I } from "./icons";
import { useT } from "@/lib/i18n";
import { datePattern, formatDay, parseDay } from "@/lib/format";

const show = (v: string) => (v ? formatDay(new Date(v + "T00:00:00")) : "");

/** A day as YYYY-MM-DD in ``value``; ``onChange`` gets the same form, or
 *  "" when ``allowEmpty`` and the field was cleared. */
export function DateField({ value, onChange, allowEmpty = false, ...rest }: {
  value: string; onChange: (v: string) => void; allowEmpty?: boolean;
  "aria-label"?: string; disabled?: boolean; className?: string;
}) {
  const t = useT();
  const [text, setText] = useState(show(value));
  const [bad, setBad] = useState(false);
  const picker = useRef<HTMLInputElement>(null);
  useEffect(() => { setText(show(value)); setBad(false); }, [value]);

  /** Reads the typed text; true when the date changed (or was refused). */
  const commit = (): boolean => {
    if (!text.trim()) {
      if (allowEmpty) { setBad(false); if (value) { onChange(""); return true; } return false; }
      setText(show(value)); return false;
    }
    const v = parseDay(text);
    if (!v) {
      // Not a real date in this order: show the date that will be kept,
      // flagged red for a moment, so nothing is saved by mistake.
      setText(show(value)); setBad(true);
      window.setTimeout(() => setBad(false), 2500);
      return true;
    }
    setBad(false);
    setText(show(v));
    if (v !== value) { onChange(v); return true; }
    return false;
  };

  return (
    <span className="date-field">
      <Input {...rest} value={text} placeholder={datePattern()} inputMode="numeric"
        className={bad ? "date-bad" : undefined} aria-invalid={bad || undefined}
        title={bad ? t("Type the date as {p}.", { p: datePattern() }) : datePattern()}
        onChange={(_, d) => setText(d.value)}
        onBlur={commit}
        // Enter first takes the typed date; it only sends the form when the
        // date was already taken, so a form never saves the old date.
        onKeyDown={(e) => { if (e.key === "Enter" && commit()) e.preventDefault(); }}
        contentAfter={
          <Tooltip content={t("Pick a date")} relationship="label">
            <Button appearance="transparent" size="small" disabled={rest.disabled}
              icon={<span className="glyph" aria-hidden>{I.calendarMonth}</span>}
              onClick={() => {
                const el = picker.current as HTMLInputElement & { showPicker?: () => void };
                try { el?.showPicker?.(); } catch { el?.focus(); }
              }} />
          </Tooltip>} />
      {/* The browser's calendar, opened by the button; only its pick is used. */}
      <input ref={picker} type="date" className="date-native" tabIndex={-1} aria-hidden
        value={value} onChange={(e) => { if (e.target.value) onChange(e.target.value); }} />
    </span>
  );
}
