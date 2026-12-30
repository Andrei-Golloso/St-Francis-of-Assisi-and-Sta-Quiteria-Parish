import { useEffect, useRef, useState } from 'react';

export interface ParishDropdownOption<T extends string> {
  value: T;
  label: string;
}

export function ParishDropdown<T extends string>({
  ariaLabel,
  value,
  options,
  onChange,
}: {
  ariaLabel: string;
  value: T;
  options: ParishDropdownOption<T>[];
  onChange: (next: T) => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const current = options.find((o) => o.value === value) ?? options[0];

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-label={ariaLabel}
        aria-expanded={open}
        onClick={() => setOpen((p) => !p)}
        className={`flex w-full items-center justify-between rounded-xl border bg-parchment px-3.5 py-2.5 text-left text-sm font-medium text-umber transition focus:outline-none ${
          open
            ? 'border-gold ring-2 ring-gold/30'
            : 'border-sandstone hover:border-gold/70 focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/30'
        }`}
      >
        <span className="truncate">{current?.label ?? value}</span>
        <svg
          className={`ml-2 h-4 w-4 shrink-0 text-umber/70 transition-transform ${open ? 'rotate-180 text-gold' : ''}`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={ariaLabel}
          className="absolute left-0 right-0 z-40 mt-1.5 overflow-hidden rounded-xl border border-gold bg-parchment shadow-xl"
        >
          {options.map((opt) => {
            const selected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm transition ${
                  selected
                    ? 'bg-gold/20 font-semibold text-umber'
                    : 'text-charcoal hover:bg-gold-tint hover:text-umber'
                }`}
              >
                <span>{opt.label}</span>
                {selected && <span className="text-xs font-semibold text-tullahan">Selected</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function formatIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function shiftIsoDate(iso: string, deltaDays: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y || 2026, (m || 1) - 1, (d || 1) + deltaDays);
  return formatIsoDate(dt);
}

export function ParishDatePicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (nextIso: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const parts = value.split('-').map(Number);
  const selectedYear = parts[0] || new Date().getFullYear();
  const selectedMonth = (parts[1] || 1) - 1;
  const selectedDay = parts[2] || 1;

  const [viewYear, setViewYear] = useState(selectedYear);
  const [viewMonth, setViewMonth] = useState(selectedMonth);

  useEffect(() => {
    setViewYear(selectedYear);
    setViewMonth(selectedMonth);
  }, [selectedYear, selectedMonth]);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const firstWeekday = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const cells: Array<{ day: number | null; iso?: string }> = [];
  for (let i = 0; i < firstWeekday; i++) cells.push({ day: null });
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({
      day: d,
      iso: `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`,
    });
  }

  return (
    <div ref={rootRef} className="relative inline-flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={() => onChange(shiftIsoDate(value, -1))}
        className="rounded-xl border border-sandstone bg-parchment px-2.5 py-2 text-xs font-semibold text-umber hover:bg-gold-tint"
      >
        Prev
      </button>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex items-center gap-2.5 rounded-xl border bg-parchment px-3.5 py-2 text-sm font-medium text-umber transition focus:outline-none ${
          open
            ? 'border-gold ring-2 ring-gold/30'
            : 'border-sandstone hover:border-gold/70 focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/30'
        }`}
      >
        <span>{value}</span>
        <span className="text-xs font-semibold text-tullahan">Calendar</span>
      </button>
      <button
        type="button"
        onClick={() => onChange(formatIsoDate(new Date()))}
        className="rounded-xl border border-sandstone bg-linen px-2.5 py-2 text-xs font-semibold text-umber hover:bg-gold-tint"
      >
        Today
      </button>
      <button
        type="button"
        onClick={() => onChange(shiftIsoDate(value, 1))}
        className="rounded-xl border border-sandstone bg-parchment px-2.5 py-2 text-xs font-semibold text-umber hover:bg-gold-tint"
      >
        Next
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-2 w-72 rounded-2xl border border-gold bg-parchment p-3.5 shadow-2xl">
          <div className="mb-3 flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                if (viewMonth === 0) {
                  setViewMonth(11);
                  setViewYear((y) => y - 1);
                } else setViewMonth((m) => m - 1);
              }}
              className="rounded-lg border border-sandstone bg-linen px-2.5 py-1 text-xs font-semibold text-umber hover:bg-gold-tint"
            >
              &lt;
            </button>
            <span className="text-sm font-semibold text-umber">{monthLabel}</span>
            <button
              type="button"
              onClick={() => {
                if (viewMonth === 11) {
                  setViewMonth(0);
                  setViewYear((y) => y + 1);
                } else setViewMonth((m) => m + 1);
              }}
              className="rounded-lg border border-sandstone bg-linen px-2.5 py-1 text-xs font-semibold text-umber hover:bg-gold-tint"
            >
              &gt;
            </button>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-charcoal-muted">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
              <div key={d} className="py-1">{d}</div>
            ))}
          </div>
          <div className="mt-1 grid grid-cols-7 gap-1 text-center text-xs">
            {cells.map((cell, idx) => {
              if (!cell.day || !cell.iso) return <div key={idx} className="h-8" />;
              const selected =
                viewYear === selectedYear && viewMonth === selectedMonth && cell.day === selectedDay;
              return (
                <button
                  key={cell.iso}
                  type="button"
                  onClick={() => {
                    onChange(cell.iso!);
                    setOpen(false);
                  }}
                  className={`h-8 rounded-lg font-medium transition ${
                    selected
                      ? 'bg-tullahan font-semibold text-parchment'
                      : 'text-umber hover:bg-gold/25'
                  }`}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

const PARISH_MASS_TIME_PRESETS = ['6:00 AM', '7:30 AM', '9:30 AM', '3:30 PM', '5:00 PM', '6:00 PM', '7:00 PM'] as const;

function parseClockValue(timeText: string): { hour: number; minute: number; period: 'AM' | 'PM' } {
  const m = timeText.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!m) return { hour: 6, minute: 0, period: 'AM' };
  const rawHour = Number(m[1]);
  const hour = rawHour >= 1 && rawHour <= 12 ? rawHour : 6;
  const rawMin = Number(m[2]);
  const minute = rawMin >= 0 && rawMin <= 59 ? rawMin : 0;
  const period: 'AM' | 'PM' = m[3].toUpperCase() === 'PM' ? 'PM' : 'AM';
  return { hour, minute, period };
}

function formatClockValue(hour: number, minute: number, period: 'AM' | 'PM'): string {
  const mm = String(minute).padStart(2, '0');
  return `${hour}:${mm} ${period}`;
}

export function ParishTimePicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (next: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<'hour' | 'minute'>('hour');
  const rootRef = useRef<HTMLDivElement | null>(null);

  const parsed = parseClockValue(value);
  const [hour, setHour] = useState(parsed.hour);
  const [minute, setMinute] = useState(parsed.minute);
  const [period, setPeriod] = useState<'AM' | 'PM'>(parsed.period);

  useEffect(() => {
    const next = parseClockValue(value);
    setHour(next.hour);
    setMinute(next.minute);
    setPeriod(next.period);
  }, [value]);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const commit = (h: number, m: number, p: 'AM' | 'PM') => {
    setHour(h);
    setMinute(m);
    setPeriod(p);
    onChange(formatClockValue(h, m, p));
  };

  const hours = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  const minuteTicks = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];

  const activeIndex = mode === 'hour' ? hour % 12 : Math.round(minute / 5) % 12;
  const angleRad = ((activeIndex * 30) - 90) * (Math.PI / 180);
  const cx = 104;
  const cy = 104;
  const handRadius = 68;
  const handX = cx + Math.cos(angleRad) * handRadius;
  const handY = cy + Math.sin(angleRad) * handRadius;

  return (
    <div ref={rootRef} className="relative">
      <div className="flex items-center gap-2">
        <input
          type="text"
          placeholder="Mass time (e.g. 6:00 AM)"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required
          className="w-full rounded-xl border border-sandstone bg-parchment px-3 py-2 text-sm text-umber focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
        />
        <button
          type="button"
          aria-expanded={open}
          onClick={() => {
            setMode('hour');
            setOpen((o) => !o);
          }}
          className={`shrink-0 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
            open
              ? 'border-gold bg-gold/20 text-umber ring-2 ring-gold/30'
              : 'border-sandstone bg-parchment text-umber hover:bg-gold-tint'
          }`}
        >
          Clock
        </button>
      </div>

      {open && (
        <div className="absolute left-0 right-0 z-40 mt-1.5 rounded-2xl border border-gold bg-parchment p-3.5 shadow-2xl">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1 rounded-xl border border-sandstone bg-linen p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setMode('hour')}
                className={`rounded-lg px-2.5 py-1 transition ${
                  mode === 'hour' ? 'bg-tullahan text-parchment' : 'text-umber hover:bg-gold/20'
                }`}
              >
                {String(hour).padStart(2, '0')}h
              </button>
              <span className="text-charcoal-muted">:</span>
              <button
                type="button"
                onClick={() => setMode('minute')}
                className={`rounded-lg px-2.5 py-1 transition ${
                  mode === 'minute' ? 'bg-tullahan text-parchment' : 'text-umber hover:bg-gold/20'
                }`}
              >
                {String(minute).padStart(2, '0')}m
              </button>
            </div>

            <div className="flex items-center gap-1 rounded-xl border border-sandstone bg-linen p-1 text-xs font-semibold">
              {(['AM', 'PM'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => commit(hour, minute, p)}
                  className={`rounded-lg px-2.5 py-1 transition ${
                    period === p ? 'bg-tullahan text-parchment' : 'text-umber hover:bg-gold/20'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="mx-auto relative h-[208px] w-[208px] rounded-full border border-sandstone bg-linen">
            <svg viewBox="0 0 208 208" className="h-full w-full" aria-hidden="true">
              <line
                x1={cx}
                y1={cy}
                x2={handX}
                y2={handY}
                stroke="currentColor"
                strokeWidth="2.5"
                className="text-tullahan"
              />
              <circle cx={cx} cy={cy} r="4.5" className="fill-tullahan" />
            </svg>

            {(mode === 'hour' ? hours : minuteTicks).map((val, idx) => {
              const rad = ((idx * 30) - 90) * (Math.PI / 180);
              const r = 76;
              const left = cx + Math.cos(rad) * r;
              const top = cy + Math.sin(rad) * r;
              const isSelected = mode === 'hour' ? hour === val : Math.round(minute / 5) % 12 === idx;
              const label = mode === 'hour' ? String(val) : String(val).padStart(2, '0');
              return (
                <button
                  key={label}
                  type="button"
                  style={{ left: `${left}px`, top: `${top}px` }}
                  onClick={() => {
                    if (mode === 'hour') {
                      commit(val, minute, period);
                      setMode('minute');
                    } else {
                      commit(hour, val, period);
                    }
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition ${
                    isSelected
                      ? 'bg-tullahan text-parchment shadow'
                      : 'text-umber hover:bg-gold/25'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => commit(hour, (minute + 59) % 60, period)}
                className="rounded-lg border border-sandstone bg-linen px-2 py-1 font-medium text-umber hover:bg-gold/20"
              >
                -1m
              </button>
              <button
                type="button"
                onClick={() => commit(hour, (minute + 1) % 60, period)}
                className="rounded-lg border border-sandstone bg-linen px-2 py-1 font-medium text-umber hover:bg-gold/20"
              >
                +1m
              </button>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg bg-tullahan px-3 py-1 font-semibold text-parchment hover:bg-tullahan/90"
            >
              Done
            </button>
          </div>

          <div className="mt-2.5 border-t border-sandstone/70 pt-2">
            <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wide text-charcoal-muted">
              Quick Mass Presets
            </p>
            <div className="flex flex-wrap gap-1">
              {PARISH_MASS_TIME_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    onChange(preset);
                    setOpen(false);
                  }}
                  className="rounded-md border border-sandstone bg-parchment px-2 py-0.5 text-[11px] font-medium text-umber hover:bg-gold/20"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function parseScheduleMinutes(timeText: string): number {
  const m = timeText.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!m) return 0;
  let hours = Number(m[1]) % 12;
  const mins = Number(m[2]);
  if (m[3].toUpperCase() === 'PM') hours += 12;
  return hours * 60 + mins;
}
