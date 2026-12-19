"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export type SelectOption = {
  value: string;
  label: string;
  meta?: string;
  flag?: string;
};

export function SearchableSelect({
  label,
  options,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const selected = options.find((option) => option.value === value);
  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    return options
      .filter((option) =>
        `${option.label} ${option.meta ?? ""} ${option.value}`
          .toLocaleLowerCase()
          .includes(normalized),
      );
  }, [options, query]);

  useEffect(() => {
    const handlePointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", handlePointer);
    return () => document.removeEventListener("pointerdown", handlePointer);
  }, []);

  return (
    <div className="searchable-select" ref={rootRef}>
      <button
        type="button"
        className="searchable-select__trigger"
        aria-label={label}
        aria-expanded={open}
        onClick={() => {
          setOpen((current) => !current);
          setQuery("");
        }}
      >
        <span className="searchable-select__value">
          {selected?.flag && <span aria-hidden="true">{selected.flag}</span>}
          <span>{selected?.label ?? placeholder}</span>
        </span>
        <span aria-hidden="true">⌄</span>
      </button>

      {open && (
        <div className="searchable-select__popover">
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={placeholder}
            aria-label={`${label}: ${placeholder}`}
          />
          <div className="searchable-select__options" role="listbox">
            {filtered.map((option) => (
              <button
                type="button"
                role="option"
                aria-selected={option.value === value}
                key={option.value}
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
              >
                {option.flag && <span aria-hidden="true">{option.flag}</span>}
                <span>
                  <strong>{option.label}</strong>
                  {option.meta && <small>{option.meta}</small>}
                </span>
              </button>
            ))}
            {filtered.length === 0 && (
              <p className="searchable-select__empty">No matches</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
