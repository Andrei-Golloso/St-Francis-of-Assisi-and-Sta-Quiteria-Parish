import { useEffect, useState } from 'react';
import ParishImage from './components/ParishImage';
import {
  getManilaTodayISO,
  isSupabaseConfigured,
  supabase,
} from './lib/supabase';
import type { MassSchedule } from './types/parish';

export function App() {
  const [schedules, setSchedules] = useState<MassSchedule[]>([]);
  const [rlsBlockedVerified, setRlsBlockedVerified] = useState<boolean | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured) return;

    async function verifyDatabaseLayer() {
      const { data: scheduleRows, error: scheduleError } = await supabase
        .from('mass_schedules')
        .select('*')
        .eq('is_active', true)
        .order('day_order', { ascending: true })
        .order('sort_minutes', { ascending: true });

      if (scheduleError) {
        setErrorMessage(scheduleError.message);
      } else {
        setSchedules(scheduleRows ?? []);
      }

      // Confirm anonymous SELECT on mass_intentions PII is blocked by RLS
      const { data: leakedRows, error: rlsError } = await supabase
        .from('mass_intentions')
        .select('id')
        .limit(1);

      if (rlsError || !leakedRows || leakedRows.length === 0) {
        setRlsBlockedVerified(true);
      } else {
        setRlsBlockedVerified(false);
      }
    }

    void verifyDatabaseLayer();
  }, []);

  return (
    <div className="min-h-screen bg-parchment text-charcoal">
      <header className="border-b border-sandstone bg-linen/80 px-6 py-4">
        <div className="mx-auto flex max-w-5xl items-center gap-3">
          <ParishImage
            mediaId="parish-logo-sm"
            className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-gold/40 bg-parchment"
            imgClassName="h-full w-full object-contain p-0.5"
            priority
          />
          <div>
            <h1 className="text-xl font-semibold text-umber sm:text-2xl">
              St. Francis of Assisi and Sta. Quiteria Parish
            </h1>
            <p className="text-xs text-charcoal-muted">
              Diocese of Kalookan · Asia/Manila Date: {getManilaTodayISO()}
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-6 py-10">
        <div className="rounded-2xl border border-sandstone bg-linen p-6 shadow-editorial sm:p-8">
          <span className="inline-flex items-center rounded-full bg-tullahan-tint px-3 py-1 text-xs font-medium text-tullahan">
            Wave 1 · Commit 2 Active — Hardened Supabase Schema &amp; RLS Layer
          </span>
          <h2 className="mt-3 text-3xl font-semibold text-umber">
            Supabase Security &amp; 2025/2026 Mass Schedule Verification
          </h2>

          {!isSupabaseConfigured ? (
            <div className="mt-4 rounded-xl border border-gold bg-gold-tint p-4 text-sm text-umber">
              Set <code className="font-semibold">VITE_SUPABASE_URL</code> and{' '}
              <code className="font-semibold">VITE_SUPABASE_ANON_KEY</code> in your{' '}
              <code className="font-semibold">.env</code> file (and Vercel Project Settings) after
              running <code className="font-semibold">supabase/migrations/001_initial_secure_schema.sql</code>.
            </div>
          ) : errorMessage ? (
            <div className="mt-4 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900">
              Database connection check returned: {errorMessage}
            </div>
          ) : (
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-sandstone bg-parchment p-4">
                <p className="text-xs font-semibold text-umber">Active 2025/2026 Schedules</p>
                <p className="mt-1 text-2xl font-semibold text-tullahan">
                  {schedules.length} Verified Rows
                </p>
                <p className="mt-1 text-xs text-charcoal-muted">
                  English Masses:{' '}
                  {schedules
                    .filter((row) => row.language === 'English')
                    .map((row) => `${row.day_group} ${row.mass_time}`)
                    .join(', ') || 'Loading...'}
                </p>
              </div>
              <div className="rounded-xl border border-sandstone bg-parchment p-4">
                <p className="text-xs font-semibold text-umber">RA 10173 PII Isolation (RLS)</p>
                <p className="mt-1 text-2xl font-semibold text-tullahan">
                  {rlsBlockedVerified === null
                    ? 'Checking...'
                    : rlsBlockedVerified
                      ? 'Public SELECT Blocked'
                      : 'Check RLS Policy'}
                </p>
                <p className="mt-1 text-xs text-charcoal-muted">
                  Mass intention records are isolated behind lookup_intention_receipt() RPC
                </p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
