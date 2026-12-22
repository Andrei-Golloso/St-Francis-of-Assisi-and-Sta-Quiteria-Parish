import { Printer } from 'lucide-react';
import { formatManilaDate } from '../lib/supabase';
import { PARISH_INFO } from '../data/parishDirectory';
import type { MassIntention } from '../types/parish';

interface AltarSheetPrintProps {
  dateISO: string;
  intentions: MassIntention[];
  onMarkPrinted?: (ids: string[]) => Promise<void>;
}

export default function AltarSheetPrint({
  dateISO,
  intentions,
  onMarkPrinted,
}: AltarSheetPrintProps) {
  const grouped = intentions.reduce<Record<string, MassIntention[]>>((acc, item) => {
    const slot = item.preferred_mass_time;
    acc[slot] = acc[slot] ? [...acc[slot], item] : [item];
    return acc;
  }, {});

  const slots = Object.keys(grouped).sort();

  async function handlePrintSheet() {
    const printableIds = intentions
      .filter((i) => i.status === 'Confirmed')
      .map((i) => i.id);
    window.print();
    if (onMarkPrinted && printableIds.length > 0) {
      await onMarkPrinted(printableIds);
    }
  }

  return (
    <section className="print-sheet space-y-6 rounded-2xl border border-sandstone bg-parchment p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-sandstone pb-4">
        <div>
          <p className="text-xs font-semibold text-tullahan">Celebrant’s Altar Sheet</p>
          <h2 className="font-editorial text-2xl font-semibold text-umber">
            {PARISH_INFO.officialName}
          </h2>
          <p className="text-xs text-charcoal-muted">
            Liturgical Date: <strong>{formatManilaDate(dateISO)}</strong> · {intentions.length}{' '}
            intention(s)
          </p>
        </div>

        <button
          type="button"
          onClick={() => void handlePrintSheet()}
          className="no-print inline-flex items-center gap-1.5 rounded-xl bg-umber px-4 py-2 text-xs font-semibold text-parchment hover:bg-umber-soft"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          Print Altar Sheet
        </button>
      </div>

      {slots.length === 0 ? (
        <p className="text-sm text-charcoal-muted">
          No Confirmed or Printed intentions recorded for {formatManilaDate(dateISO)}.
        </p>
      ) : (
        <div className="space-y-6">
          {slots.map((slot) => (
            <div key={slot} className="space-y-2">
              <h3 className="border-b border-gold/40 pb-1 font-editorial text-xl font-semibold text-umber">
                {slot}
              </h3>
              <ul className="space-y-2 text-sm">
                {grouped[slot].map((item) => (
                  <li
                    key={item.id}
                    className="flex flex-wrap items-baseline justify-between gap-2 rounded-lg bg-linen px-3.5 py-2"
                  >
                    <div>
                      <span className="font-semibold text-tullahan">[{item.intention_type}]</span>{' '}
                      <span className="font-medium text-charcoal">{item.intention_names}</span>
                    </div>
                    <span className="font-mono text-xs text-charcoal-muted">
                      {item.reference_code} · {item.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
