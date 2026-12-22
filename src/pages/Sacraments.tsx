import { useState } from 'react';
import { ChevronDown, CheckCircle2, Phone } from 'lucide-react';
import { PARISH_INFO, SACRAMENT_GUIDES } from '../data/parishDirectory';

export default function Sacraments() {
  const [openId, setOpenId] = useState<string>(SACRAMENT_GUIDES[0].id);

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-3">
        <h1 className="font-editorial text-4xl font-semibold text-umber sm:text-5xl">
          Sacraments &amp; Canonical Requirements
        </h1>
        <p className="editorial-measure text-sm leading-relaxed text-charcoal-muted sm:text-base">
          Preparation guidelines for Baptism, Confirmation, Holy Matrimony, Confession, and
          Anointing of the Sick at St. Francis of Assisi and Sta. Quiteria Parish. Please submit
          original and photocopied documents at the Parish Office Tuesday through Sunday.
        </p>
      </div>

      <div className="space-y-4">
        {SACRAMENT_GUIDES.map((guide) => {
          const isOpen = openId === guide.id;
          return (
            <section
              key={guide.id}
              className="overflow-hidden rounded-2xl border border-sandstone bg-linen shadow-sm"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? '' : guide.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 bg-parchment px-6 py-5 text-left transition-colors hover:bg-linen/60"
              >
                <div>
                  <h2 className="font-editorial text-2xl font-semibold text-umber">
                    {guide.title}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-tullahan">
                    {guide.scheduleSummary} · Lead time: {guide.leadTime}
                  </p>
                </div>
                <ChevronDown
                  className={[
                    'h-5 w-5 shrink-0 text-umber transition-transform',
                    isOpen ? 'rotate-180' : '',
                  ].join(' ')}
                />
              </button>

              {isOpen && (
                <div className="space-y-4 border-t border-sandstone px-6 py-5">
                  <h3 className="text-sm font-semibold text-umber">Required Documents &amp; Steps</h3>
                  <ul className="space-y-2.5 text-sm text-charcoal">
                    {guide.requirements.map((req) => (
                      <li key={req} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-tullahan"
                          aria-hidden="true"
                        />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="rounded-xl border border-gold/30 bg-gold-tint/50 p-3.5 text-xs text-umber">
                    <strong>Pastoral Note:</strong> {guide.notes}
                  </p>
                </div>
              )}
            </section>
          );
        })}
      </div>

      <div className="rounded-2xl border border-sandstone bg-parchment p-6 text-sm text-charcoal-muted">
        <p className="font-semibold text-umber">Need Assistance Before Visiting the Office?</p>
        <p className="mt-1 flex flex-wrap items-center gap-2">
          <Phone className="h-4 w-4 text-tullahan" aria-hidden="true" />
          <span>
            Call {PARISH_INFO.landline} or {PARISH_INFO.mobile} (Tuesday – Sunday, 8:00 AM – 11:30
            AM &amp; 2:00 PM – 5:30 PM; Sunday opens at 7:00 AM). Closed Mondays.
          </span>
        </p>
      </div>
    </div>
  );
}
