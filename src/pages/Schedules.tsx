import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Globe2, Info, BookOpen } from 'lucide-react';
import NextMassCard from '../components/NextMassCard';
import { PARISH_INFO } from '../data/parishDirectory';
import type { MassDayGroup, MassSchedule } from '../types/parish';

interface SchedulesProps {
  schedules: MassSchedule[];
}

type ScheduleFilter = 'All' | 'Sunday' | 'Weekdays' | 'Saturday' | 'English' | 'Feast Day';

const DAY_GROUP_ORDER: MassDayGroup[] = [
  'Sunday',
  'Monday',
  'Tuesday - Friday',
  'Saturday',
  'Feast Day',
];

export default function Schedules({ schedules }: SchedulesProps) {
  const [filter, setFilter] = useState<ScheduleFilter>('All');

  const filteredSchedules = useMemo(() => {
    return schedules.filter((row) => {
      if (!row.is_active) return false;
      if (filter === 'Sunday') return row.day_group === 'Sunday';
      if (filter === 'Weekdays')
        return row.day_group === 'Monday' || row.day_group === 'Tuesday - Friday';
      if (filter === 'Saturday') return row.day_group === 'Saturday';
      if (filter === 'English') return row.language === 'English';
      if (filter === 'Feast Day') return row.day_group === 'Feast Day';
      return true;
    });
  }, [schedules, filter]);

  const groupedSchedules = useMemo(() => {
    return DAY_GROUP_ORDER.map((group) => ({
      group,
      items: filteredSchedules
        .filter((item) => item.day_group === group)
        .sort((a, b) => a.sort_minutes - b.sort_minutes),
    })).filter((section) => section.items.length > 0);
  }, [filteredSchedules]);

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid items-start gap-8 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          <h1 className="font-editorial text-4xl font-semibold text-umber sm:text-5xl">
            Holy Mass &amp; Confession Schedules
          </h1>
          <p className="editorial-measure text-sm leading-relaxed text-charcoal-muted sm:text-base">
            Verified 2025/2026 liturgical schedule at 28 Tullahan Road, Baesa, Caloocan City. All
            weekly and Sunday Masses are celebrated in <strong>Filipino</strong>, except the{' '}
            <strong>Sunday 7:00 PM Mass</strong>, which is celebrated in <strong>English</strong>.
          </p>
        </div>
        <div className="lg:col-span-5">
          <NextMassCard schedules={schedules} />
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-sandstone py-4">
        <div role="group" aria-label="Filter Mass schedules" className="flex flex-wrap gap-2">
          {(['All', 'Sunday', 'Weekdays', 'Saturday', 'English', 'Feast Day'] as ScheduleFilter[]).map(
            (tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={[
                  'rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
                  filter === tab
                    ? 'bg-umber text-parchment'
                    : 'border border-sandstone bg-linen text-charcoal hover:bg-gold-tint',
                ].join(' ')}
              >
                {tab === 'English' ? 'English Mass Only' : tab}
              </button>
            )
          )}
        </div>

        <Link
          to="/mass-intention"
          className="inline-flex items-center gap-1.5 rounded-xl bg-tullahan px-4 py-2 text-sm font-semibold text-parchment hover:bg-tullahan-soft"
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          Submit Mass Intention
        </Link>
      </div>

      {/* Grouped Schedule Cards */}
      <div className="space-y-6">
        {groupedSchedules.map(({ group, items }) => (
          <section
            key={group}
            className="overflow-hidden rounded-2xl border border-sandstone bg-linen shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sandstone bg-parchment px-6 py-4">
              <h2 className="font-editorial text-2xl font-semibold text-umber">{group}</h2>
              <span className="text-xs font-medium text-charcoal-muted">
                {items.length} {items.length === 1 ? 'scheduled liturgy' : 'scheduled liturgies'}
              </span>
            </div>

            <div className="divide-y divide-sandstone/80">
              {items.map((row) => (
                <div
                  key={row.id}
                  className="flex flex-col justify-between gap-3 px-6 py-4 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="tabular-schedule inline-flex items-center gap-1.5 text-lg font-semibold text-umber">
                        <Clock className="h-4 w-4 text-gold" aria-hidden="true" />
                        {row.mass_time}
                      </span>
                      <span
                        className={[
                          'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold',
                          row.language === 'English'
                            ? 'bg-tullahan text-parchment'
                            : 'bg-parchment text-umber border border-sandstone',
                        ].join(' ')}
                      >
                        <Globe2 className="h-3 w-3" aria-hidden="true" />
                        {row.language}
                      </span>
                    </div>
                    {row.notes && <p className="text-sm text-charcoal-muted">{row.notes}</p>}
                  </div>

                  {row.day_group !== 'Feast Day' && (
                    <Link
                      to="/mass-intention"
                      className="self-start text-xs font-semibold text-tullahan underline-offset-4 hover:underline sm:self-center"
                    >
                      Offer Intention for this Mass
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Confession & Parish Office Advisory */}
      <section className="grid gap-6 rounded-2xl border border-gold/40 bg-gold-tint/50 p-6 md:grid-cols-2 sm:p-8">
        <div className="space-y-2">
          <h2 className="flex items-center gap-2 font-editorial text-2xl font-semibold text-umber">
            <Info className="h-5 w-5 text-gold" aria-hidden="true" />
            Sacrament of Confession
          </h2>
          <p className="text-sm leading-relaxed text-charcoal">{PARISH_INFO.confessionNote}</p>
        </div>
        <div className="space-y-2">
          <h2 className="font-editorial text-2xl font-semibold text-umber">Parish Office Hours</h2>
          <ul className="space-y-1 text-sm text-charcoal">
            {PARISH_INFO.officeHours.map((slot) => (
              <li key={slot.days}>
                <strong>{slot.days}:</strong> {slot.hours}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
