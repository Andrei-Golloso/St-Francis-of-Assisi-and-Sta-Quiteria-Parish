import { useEffect, useMemo, useState } from 'react';
import { Clock, Globe2, CalendarDays } from 'lucide-react';
import type { MassSchedule } from '../types/parish';
import { PARISH_TIMEZONE } from '../lib/supabase';

interface NextMassCardProps {
  schedules: MassSchedule[];
  compact?: boolean;
}

interface ManilaClockSnapshot {
  weekdayIndex: number; // 0 = Sun ... 6 = Sat
  weekdayName: string;
  minutesSinceMidnight: number;
  formattedTime: string;
}

const WEEKDAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

function getManilaClock(now: Date = new Date()): ManilaClockSnapshot {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: PARISH_TIMEZONE,
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const weekdayName = parts.find((p) => p.type === 'weekday')?.value ?? 'Sunday';
  const rawHour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0') % 24;
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const weekdayIndex = Math.max(0, WEEKDAY_NAMES.indexOf(weekdayName));

  const formattedTime = new Intl.DateTimeFormat('en-PH', {
    timeZone: PARISH_TIMEZONE,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(now);

  return {
    weekdayIndex,
    weekdayName,
    minutesSinceMidnight: rawHour * 60 + minute,
    formattedTime,
  };
}

function appliesToWeekday(dayGroup: MassSchedule['day_group'], weekdayIndex: number): boolean {
  if (dayGroup === 'Sunday') return weekdayIndex === 0;
  if (dayGroup === 'Monday') return weekdayIndex === 1;
  if (dayGroup === 'Tuesday - Friday') return weekdayIndex >= 2 && weekdayIndex <= 5;
  if (dayGroup === 'Saturday') return weekdayIndex === 6;
  return false;
}

export interface NextMassResult {
  schedule: MassSchedule;
  dayLabel: string;
  minutesUntil: number;
}

export function findNextUpcomingMass(
  schedules: MassSchedule[],
  clock: ManilaClockSnapshot
): NextMassResult | null {
  const weeklyRows = schedules.filter((s) => s.is_active && s.day_group !== 'Feast Day');
  if (weeklyRows.length === 0) return null;

  for (let dayOffset = 0; dayOffset < 7; dayOffset += 1) {
    const targetWeekday = (clock.weekdayIndex + dayOffset) % 7;
    const candidates = weeklyRows
      .filter((row) => appliesToWeekday(row.day_group, targetWeekday))
      .sort((a, b) => a.sort_minutes - b.sort_minutes);

    for (const row of candidates) {
      const minutesUntil = dayOffset * 1440 + (row.sort_minutes - clock.minutesSinceMidnight);
      if (minutesUntil > 0) {
        const dayLabel =
          dayOffset === 0
            ? 'Today'
            : dayOffset === 1
              ? 'Tomorrow'
              : WEEKDAY_NAMES[targetWeekday];
        return { schedule: row, dayLabel, minutesUntil };
      }
    }
  }

  return null;
}

function formatCountdown(totalMinutes: number): string {
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const mins = totalMinutes % 60;

  if (days > 0) {
    return `${days}d ${hours}h ${mins}m`;
  }
  if (hours > 0) {
    return `${hours}h ${mins}m`;
  }
  return `${mins} min`;
}

export default function NextMassCard({ schedules, compact = false }: NextMassCardProps) {
  const [clock, setClock] = useState<ManilaClockSnapshot>(() => getManilaClock());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setClock(getManilaClock());
    }, 30000);
    return () => window.clearInterval(interval);
  }, []);

  const nextMass = useMemo(() => findNextUpcomingMass(schedules, clock), [schedules, clock]);

  if (compact) {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-parchment/95 px-3 py-1 text-xs text-umber shadow-sm">
        <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
        <span className="font-medium">Manila {clock.formattedTime}</span>
        {nextMass && (
          <>
            <span className="text-sandstone">•</span>
            <span className="tabular-schedule font-semibold text-tullahan">
              Next: {nextMass.dayLabel} {nextMass.schedule.mass_time}
            </span>
          </>
        )}
      </div>
    );
  }

  return (
    <aside
      aria-label="Next Holy Mass in Manila Time"
      className="rounded-2xl border border-gold/40 bg-parchment/95 p-5 text-charcoal shadow-sacred backdrop-blur-sm sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sandstone pb-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-tullahan">
          <Clock className="h-4 w-4 text-gold" aria-hidden="true" />
          Next Holy Mass (Manila Time)
        </span>
        <span className="tabular-schedule text-xs font-medium text-charcoal-muted">
          {clock.weekdayName}, {clock.formattedTime}
        </span>
      </div>

      {nextMass ? (
        <div className="mt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <p className="font-editorial text-3xl font-semibold text-umber sm:text-4xl">
                {nextMass.schedule.mass_time}
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-sm font-medium text-charcoal-muted">
                <CalendarDays className="h-4 w-4 text-umber-soft" aria-hidden="true" />
                {nextMass.dayLabel} · {nextMass.schedule.notes || nextMass.schedule.day_group}
              </p>
            </div>

            <div className="text-right">
              <span className="tabular-schedule inline-block rounded-xl bg-tullahan px-3 py-1.5 text-sm font-semibold text-parchment">
                In {formatCountdown(nextMass.minutesUntil)}
              </span>
              <div className="mt-1.5 flex items-center justify-end gap-1 text-xs font-medium text-umber">
                <Globe2 className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span>{nextMass.schedule.language}</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <p className="mt-3 text-sm text-charcoal-muted">
          Loading verified 2025/2026 Mass schedule from Diocese of Kalookan records...
        </p>
      )}
    </aside>
  );
}
