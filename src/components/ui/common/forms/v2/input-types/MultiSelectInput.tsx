"use client";

import React, { useEffect, useRef, useState } from "react";
import { Option } from "@/types";

/**
 * Tick-box multi-select dropdown for FormV2 (`type: "multi-select"`, options in `dropdown`).
 *
 * Value contract: the field value is the ticked option VALUES joined with ", " (e.g. "Latest prices, Price forecast"; "" = none), so it
 * round-trips through FormProviderV2's string-only formData and can be sent as-is. Change events are synthesised as
 * `{ target: { name, value } }` — all FormProviderV2.handleChange reads.
 *
 * Styling: uses the `.ms / .ms-btn / .ms-val / .ms-chip / .ms-panel / .ms-opt / .ms-box` class family, whose CSS currently ships with the
 * resource-center v6 design (`rc6.css` / `rc6d.css`). Using this type on another page means giving it that skin (or a Tailwind one).
 */
type Props = {
  id: string;
  name: string;
  value?: string;
  dropdown?: Option[];
  placeholder?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
};

const MultiSelectInput: React.FC<Props> = ({ id, name, value = "", dropdown = [], placeholder = "Select", onChange, error }) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const opts = dropdown.map((o) => o.value);
  const picked = value ? value.split(", ").filter((v) => opts.includes(v)) : [];
  const allOn = opts.length > 0 && picked.length === opts.length;

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);

  const emit = (next: string[]) =>
    // keep the option order stable regardless of tick order
    onChange({ target: { name, value: opts.filter((o) => next.includes(o)).join(", ") } } as React.ChangeEvent<HTMLInputElement>);
  const toggle = (v: string) => emit(picked.includes(v) ? picked.filter((x) => x !== v) : [...picked, v]);

  return (
    <div className={`ms${open ? " open" : ""}`} ref={rootRef}>
      <button
        type="button"
        id={id}
        className="ms-btn"
        aria-haspopup="true"
        aria-expanded={open}
        aria-invalid={error ? "true" : "false"}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}
      >
        <span className={`ms-val${picked.length ? "" : " ph"}`}>
          {picked.length === 0 ? placeholder : allOn ? (
            <span className="ms-chip">All selected</span>
          ) : (
            <>
              <span className="ms-chip">{picked[0]}</span>
              {picked.length > 1 && <span className="ms-chip more">+{picked.length - 1}</span>}
            </>
          )}
        </span>
      </button>
      <div className="ms-panel" role="group" aria-label={placeholder}>
        <label className="ms-opt ms-all">
          <input type="checkbox" checked={allOn} ref={(el) => { if (el) el.indeterminate = picked.length > 0 && !allOn; }} onChange={() => emit(allOn ? [] : opts)} />
          <span className="ms-box"></span>Select all
        </label>
        {dropdown.map((o) => (
          <label className="ms-opt" key={o.value}>
            <input type="checkbox" value={o.value} checked={picked.includes(o.value)} onChange={() => toggle(o.value)} />
            <span className="ms-box"></span>{o.label}
          </label>
        ))}
      </div>
      {/* mirrors the value so a plain DOM read (e.g. Freshworks) sees it */}
      <input type="hidden" name={name} value={value} readOnly />
    </div>
  );
};

export default MultiSelectInput;
