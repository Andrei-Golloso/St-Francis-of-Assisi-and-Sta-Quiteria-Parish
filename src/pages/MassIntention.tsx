import { useMemo, useState, type FormEvent } from 'react';
import {
  BookOpen,
  Printer,
  Search,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
import {
  formatManilaDate,
  generateIntentionReferenceCode,
  getManilaTodayISO,
  supabase,
} from '../lib/supabase';
import {
  INTENTION_TYPES,
  massIntentionFormSchema,
  receiptLookupSchema,
} from '../lib/intentionValidation';
import { PARISH_INFO } from '../data/parishDirectory';
import type {
  IntentionReceiptRecord,
  IntentionType,
  MassSchedule,
} from '../types/parish';

interface MassIntentionProps {
  schedules: MassSchedule[];
}

function getMassOptionsForDate(isoDate: string, schedules: MassSchedule[]): string[] {
  const activeWeekly = schedules.filter((s) => s.is_active && s.day_group !== 'Feast Day');
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return ['6:00 AM (Filipino)', '6:00 PM (Filipino)'];

  const weekday = new Date(Date.UTC(y, m - 1, d, 12, 0, 0)).getUTCDay();
  const matching = activeWeekly
    .filter((row) => {
      if (row.day_group === 'Sunday') return weekday === 0;
      if (row.day_group === 'Monday') return weekday === 1;
      if (row.day_group === 'Tuesday - Friday') return weekday >= 2 && weekday <= 5;
      if (row.day_group === 'Saturday') return weekday === 6;
      return false;
    })
    .sort((a, b) => a.sort_minutes - b.sort_minutes);

  if (matching.length === 0) {
    return weekday === 0
      ? [
          '6:00 AM (Filipino)',
          '7:30 AM (Filipino)',
          '9:30 AM (Filipino)',
          '3:30 PM (Filipino)',
          '5:00 PM (Filipino)',
          '7:00 PM (English)',
        ]
      : weekday === 1
        ? ['6:00 AM (Filipino)']
        : ['6:00 AM (Filipino)', '6:00 PM (Filipino)'];
  }

  return matching.map((row) => `${row.mass_time} (${row.language})`);
}

export default function MassIntention({ schedules }: MassIntentionProps) {
  const todayManila = useMemo(() => getManilaTodayISO(), []);

  const [intentionType, setIntentionType] = useState<IntentionType>('Thanksgiving');
  const [intentionNames, setIntentionNames] = useState('');
  const [preferredDate, setPreferredDate] = useState(todayManila);
  const availableSlots = useMemo(
    () => getMassOptionsForDate(preferredDate, schedules),
    [preferredDate, schedules]
  );
  const [preferredMassTime, setPreferredMassTime] = useState('');
  const [requestorName, setRequestorName] = useState('');
  const [requestorContact, setRequestorContact] = useState('');
  const [stipendNote, setStipendNote] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [submittedReceipt, setSubmittedReceipt] = useState<IntentionReceiptRecord | null>(null);

  // Verification Lookup State
  const [lookupCode, setLookupCode] = useState('');
  const [lookupContact, setLookupContact] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [verifiedReceipt, setVerifiedReceipt] = useState<IntentionReceiptRecord | null>(null);

  const selectedSlot = availableSlots.includes(preferredMassTime)
    ? preferredMassTime
    : (availableSlots[0] ?? '6:00 AM (Filipino)');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormErrors([]);

    const parsed = massIntentionFormSchema.safeParse({
      intention_type: intentionType,
      intention_names: intentionNames,
      preferred_date: preferredDate,
      preferred_mass_time: selectedSlot,
      requestor_name: requestorName,
      requestor_contact: requestorContact,
      stipend_note: stipendNote,
      website_url: honeypot,
    });

    if (!parsed.success) {
      setFormErrors(parsed.error.issues.map((issue) => issue.message));
      return;
    }

    setSubmitting(true);
    const referenceCode = generateIntentionReferenceCode();

    const { error } = await (supabase.from('mass_intentions') as never as { insert: (v: Record<string, unknown>) => Promise<{ error: { message: string } | null }> }).insert({
      reference_code: referenceCode,
      intention_type: parsed.data.intention_type,
      intention_names: parsed.data.intention_names,
      preferred_date: parsed.data.preferred_date,
      preferred_mass_time: parsed.data.preferred_mass_time,
      requestor_name: parsed.data.requestor_name,
      requestor_contact: parsed.data.requestor_contact,
      stipend_note: parsed.data.stipend_note,
    });

    setSubmitting(false);

    if (error) {
      setFormErrors([
        `Could not record Mass intention: ${error.message}. Please verify your date and try again.`,
      ]);
      return;
    }

    setSubmittedReceipt({
      reference_code: referenceCode,
      intention_type: parsed.data.intention_type,
      intention_names: parsed.data.intention_names,
      preferred_date: parsed.data.preferred_date,
      preferred_mass_time: parsed.data.preferred_mass_time,
      requestor_name: parsed.data.requestor_name,
      status: 'Pending',
      created_at: new Date().toISOString(),
    });
    setLookupCode(referenceCode);
    setLookupContact(parsed.data.requestor_contact);
    setIntentionNames('');
    setStipendNote('');
  }

  async function handleLookup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLookupError(null);
    setVerifiedReceipt(null);

    const parsed = receiptLookupSchema.safeParse({
      reference_code: lookupCode,
      requestor_contact: lookupContact,
    });

    if (!parsed.success) {
      setLookupError(parsed.error.issues[0]?.message ?? 'Invalid lookup input.');
      return;
    }

    setLookupLoading(true);
    const { data, error } = await (supabase.rpc as unknown as (fn: string, args: { p_reference_code: string; p_requestor_contact: string }) => Promise<{ data: IntentionReceiptRecord[] | null; error: { message: string } | null }>)('lookup_intention_receipt', {
      p_reference_code: parsed.data.reference_code,
      p_requestor_contact: parsed.data.requestor_contact,
    });
    setLookupLoading(false);

    if (error) {
      setLookupError(`Verification error: ${error.message}`);
      return;
    }

    const match = Array.isArray(data) ? data[0] : null;
    if (!match) {
      setLookupError(
        'No matching Mass intention found. Confirm both your SFASQ reference code and the exact mobile number or email entered during submission.'
      );
      return;
    }

    setVerifiedReceipt(match);
  }

  const printableSlip = verifiedReceipt ?? submittedReceipt;

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <div className="no-print space-y-3">
        <h1 className="font-editorial text-4xl font-semibold text-umber sm:text-5xl">
          Online Mass Intention Desk
        </h1>
        <p className="editorial-measure text-sm leading-relaxed text-charcoal-muted sm:text-base">
          Encode your Thanksgiving, Souls, Healing, or Special Mass intention ahead of time. Upon
          submission, you will receive an official <strong>SFASQ</strong> reference slip to present
          at the Parish Office (28 Tullahan Road, Tuesday–Sunday) or verify anytime below.
        </p>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-12">
        {/* Left Column: Intention Form or Printable Confirmation Receipt */}
        <div className="space-y-6 lg:col-span-7">
          {submittedReceipt && (
            <section
              aria-label="Mass Intention Reference Slip"
              className="print-sheet rounded-2xl border-2 border-gold bg-parchment p-6 shadow-sacred sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-sandstone pb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-tullahan-tint px-3 py-1 text-xs font-semibold text-tullahan">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Intention Encoded ({submittedReceipt.status})
                  </span>
                  <h2 className="mt-2 font-editorial text-2xl font-semibold text-umber sm:text-3xl">
                    {PARISH_INFO.officialName}
                  </h2>
                  <p className="text-xs text-charcoal-muted">{PARISH_INFO.address}</p>
                </div>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="no-print inline-flex items-center gap-1.5 rounded-xl bg-umber px-4 py-2 text-xs font-semibold text-parchment hover:bg-umber-soft"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  Print Reference Slip
                </button>
              </div>

              <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                <div className="rounded-xl bg-linen p-3">
                  <dt className="text-xs font-medium text-charcoal-muted">Reference Code</dt>
                  <dd className="mt-0.5 font-mono text-base font-bold text-umber">
                    {submittedReceipt.reference_code}
                  </dd>
                </div>
                <div className="rounded-xl bg-linen p-3">
                  <dt className="text-xs font-medium text-charcoal-muted">Scheduled Holy Mass</dt>
                  <dd className="mt-0.5 font-semibold text-charcoal">
                    {formatManilaDate(submittedReceipt.preferred_date)} ·{' '}
                    {submittedReceipt.preferred_mass_time}
                  </dd>
                </div>
                <div className="rounded-xl bg-linen p-3">
                  <dt className="text-xs font-medium text-charcoal-muted">Intention Category</dt>
                  <dd className="mt-0.5 font-semibold text-tullahan">
                    {submittedReceipt.intention_type}
                  </dd>
                </div>
                <div className="rounded-xl bg-linen p-3">
                  <dt className="text-xs font-medium text-charcoal-muted">Requested By</dt>
                  <dd className="mt-0.5 font-semibold text-charcoal">
                    {submittedReceipt.requestor_name}
                  </dd>
                </div>
                <div className="rounded-xl bg-linen p-3 sm:col-span-2">
                  <dt className="text-xs font-medium text-charcoal-muted">
                    Intention Name(s) for the Altar Sheet
                  </dt>
                  <dd className="mt-0.5 font-medium text-charcoal">
                    {submittedReceipt.intention_names}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-xs leading-relaxed text-charcoal-muted">
                Please present this reference code at the Parish Office (Tuesday–Sunday, at least
                30 minutes before Mass) to complete your voluntary Mass stipend offering and confirm
                inclusion on the Celebrant’s Altar Sheet.
              </p>
            </section>
          )}

          <form
            onSubmit={handleSubmit}
            noValidate
            className="no-print space-y-5 rounded-2xl border border-sandstone bg-linen p-6 shadow-sm sm:p-8"
          >
            <div className="flex items-center gap-2 border-b border-sandstone pb-3">
              <BookOpen className="h-5 w-5 text-tullahan" aria-hidden="true" />
              <h2 className="font-editorial text-2xl font-semibold text-umber">
                Submit a New Mass Intention
              </h2>
            </div>

            {formErrors.length > 0 && (
              <div
                role="alert"
                className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900"
              >
                <p className="flex items-center gap-1.5 font-semibold">
                  <AlertCircle className="h-4 w-4 shrink-0" /> Please check the following:
                </p>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs">
                  {formErrors.map((err) => (
                    <li key={err}>{err}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Honeypot anti-bot field hidden from human users */}
            <div aria-hidden="true" className="hidden">
              <label htmlFor="website_url">Leave this field blank</label>
              <input
                id="website_url"
                name="website_url"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="intention_type"
                  className="block text-xs font-semibold text-umber"
                >
                  Intention Category *
                </label>
                <select
                  id="intention_type"
                  value={intentionType}
                  onChange={(e) => setIntentionType(e.target.value as IntentionType)}
                  className="mt-1.5 w-full rounded-xl border border-sandstone bg-parchment px-3.5 py-2.5 text-sm text-charcoal"
                >
                  {INTENTION_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="preferred_date"
                  className="block text-xs font-semibold text-umber"
                >
                  Preferred Mass Date (Manila Time) *
                </label>
                <input
                  id="preferred_date"
                  type="date"
                  min={todayManila}
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-sandstone bg-parchment px-3.5 py-2.5 text-sm text-charcoal"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="preferred_mass_time"
                className="block text-xs font-semibold text-umber"
              >
                Scheduled Mass Time for Selected Day *
              </label>
              <select
                id="preferred_mass_time"
                value={selectedSlot}
                onChange={(e) => setPreferredMassTime(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-sandstone bg-parchment px-3.5 py-2.5 text-sm text-charcoal"
              >
                {availableSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="intention_names"
                className="block text-xs font-semibold text-umber"
              >
                Name(s) to Be Remembered at Mass *
              </label>
              <textarea
                id="intention_names"
                rows={3}
                maxLength={300}
                placeholder="Example: + Juan Dela Cruz, + Maria Santos (for Souls) or Family of Reyes (for Thanksgiving)"
                value={intentionNames}
                onChange={(e) => setIntentionNames(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-sandstone bg-parchment px-3.5 py-2.5 text-sm text-charcoal"
                required
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="requestor_name"
                  className="block text-xs font-semibold text-umber"
                >
                  Your Full Name (Requestor) *
                </label>
                <input
                  id="requestor_name"
                  type="text"
                  maxLength={120}
                  placeholder="Full name"
                  value={requestorName}
                  onChange={(e) => setRequestorName(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-sandstone bg-parchment px-3.5 py-2.5 text-sm text-charcoal"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="requestor_contact"
                  className="block text-xs font-semibold text-umber"
                >
                  Mobile Number or Email (Used to Verify Receipt) *
                </label>
                <input
                  id="requestor_contact"
                  type="text"
                  maxLength={120}
                  placeholder="0917XXXXXXX or email@example.com"
                  value={requestorContact}
                  onChange={(e) => setRequestorContact(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-sandstone bg-parchment px-3.5 py-2.5 text-sm text-charcoal"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="stipend_note" className="block text-xs font-semibold text-umber">
                Optional Note for Parish Secretary
              </label>
              <input
                id="stipend_note"
                type="text"
                maxLength={200}
                placeholder="Optional note (e.g., will drop off stipend at Parish Office Saturday morning)"
                value={stipendNote}
                onChange={(e) => setStipendNote(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-sandstone bg-parchment px-3.5 py-2.5 text-sm text-charcoal"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-tullahan px-5 py-3 text-sm font-semibold text-parchment shadow-sm transition-colors hover:bg-tullahan-soft disabled:opacity-60"
            >
              {submitting ? 'Recording Mass Intention...' : 'Generate Mass Intention Reference Slip'}
            </button>
          </form>
        </div>

        {/* Right Rail: Two-Factor Receipt Lookup & RA 10173 Privacy Assurance (No h-full) */}
        <div className="no-print space-y-6 lg:col-span-5">
          <section className="rounded-2xl border border-sandstone bg-parchment p-6 shadow-sm">
            <div className="flex items-center gap-2">
              <Search className="h-5 w-5 text-gold" aria-hidden="true" />
              <h2 className="font-editorial text-2xl font-semibold text-umber">
                Verify Existing Intention Status
              </h2>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-charcoal-muted">
              Enter your <strong>SFASQ</strong> reference code together with the exact mobile number
              or email address you provided to check whether your intention is{' '}
              <strong>Pending</strong>, <strong>Confirmed</strong>, or <strong>Printed</strong>.
            </p>

            <form onSubmit={handleLookup} className="mt-4 space-y-3.5">
              <div>
                <label htmlFor="lookup_code" className="block text-xs font-semibold text-umber">
                  Reference Code
                </label>
                <input
                  id="lookup_code"
                  type="text"
                  placeholder="SFASQ-20261221-XXXX"
                  value={lookupCode}
                  onChange={(e) => setLookupCode(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-sandstone bg-linen px-3.5 py-2 font-mono text-sm uppercase text-charcoal"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="lookup_contact"
                  className="block text-xs font-semibold text-umber"
                >
                  Registered Mobile Number or Email
                </label>
                <input
                  id="lookup_contact"
                  type="text"
                  placeholder="0917XXXXXXX or email@example.com"
                  value={lookupContact}
                  onChange={(e) => setLookupContact(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-sandstone bg-linen px-3.5 py-2 text-sm text-charcoal"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={lookupLoading}
                className="w-full rounded-xl bg-umber px-4 py-2.5 text-sm font-semibold text-parchment hover:bg-umber-soft disabled:opacity-60"
              >
                {lookupLoading ? 'Verifying Receipt...' : 'Check Status'}
              </button>
            </form>

            {lookupError && (
              <p
                role="alert"
                className="mt-4 rounded-xl border border-red-300 bg-red-50 p-3 text-xs text-red-900"
              >
                {lookupError}
              </p>
            )}

            {verifiedReceipt && (
              <div className="mt-4 space-y-2 rounded-xl border border-tullahan/40 bg-tullahan-tint/60 p-4 text-xs text-charcoal">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-umber">
                    {verifiedReceipt.reference_code}
                  </span>
                  <span className="rounded-full bg-tullahan px-2.5 py-0.5 font-semibold text-parchment">
                    {verifiedReceipt.status}
                  </span>
                </div>
                <p>
                  <strong>Mass:</strong> {formatManilaDate(verifiedReceipt.preferred_date)} ·{' '}
                  {verifiedReceipt.preferred_mass_time}
                </p>
                <p>
                  <strong>Intention ({verifiedReceipt.intention_type}):</strong>{' '}
                  {verifiedReceipt.intention_names}
                </p>
                <p>
                  <strong>Requestor:</strong> {verifiedReceipt.requestor_name}
                </p>
                {printableSlip && (
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-umber px-3 py-1.5 font-semibold text-parchment hover:bg-umber-soft"
                  >
                    <Printer className="h-3.5 w-3.5" /> Print Verified Slip
                  </button>
                )}
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-sandstone bg-linen p-6 text-xs leading-relaxed text-charcoal-muted">
            <p className="flex items-center gap-1.5 font-semibold text-umber">
              <ShieldCheck className="h-4 w-4 text-tullahan" aria-hidden="true" />
              Parishioner Privacy Protection (RA 10173)
            </p>
            <p className="mt-2">
              Submitted Mass intentions are protected by database Row-Level Security. Public
              directory listing is disabled—only authorized parish office staff and holders of both
              the unique <strong>SFASQ</strong> code and matching contact details can view a slip.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
