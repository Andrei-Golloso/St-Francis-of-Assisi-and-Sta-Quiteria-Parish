import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { LogOut, CheckCircle2, Trash2, Plus } from 'lucide-react';
import AltarSheetPrint from '../../components/AltarSheetPrint';
import { getManilaTodayISO, supabase } from '../../lib/supabase';
import type {
  Announcement,
  AnnouncementCategory,
  IntentionStatus,
  MassDayGroup,
  MassIntention,
  MassLanguage,
  MassSchedule,
  StaffProfile,
} from '../../types/parish';
import { ParishDropdown, ParishDatePicker, ParishTimePicker, parseScheduleMinutes } from '../../components/admin/ParishControls';

interface StaffDashboardProps {
  profile: StaffProfile;
  onRefreshPublicData: () => Promise<void>;
}

type StaffTab = 'intentions' | 'altar-sheet' | 'schedules' | 'announcements';

export default function StaffDashboard({ profile, onRefreshPublicData }: StaffDashboardProps) {
  const navigate = useNavigate();
  const [tab, setTab] = useState<StaffTab>('intentions');
  const [confirmSignOutOpen, setConfirmSignOutOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  
    const [pendingAction, setPendingAction] = useState<null | { type: 'delete' | 'publish'; label: string; run: () => Promise<void> }>(null);
  const [actionBusy, setActionBusy] = useState(false);
useEffect(() => {
    if (!confirmSignOutOpen && !pendingAction) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !signingOut) {
        setConfirmSignOutOpen(false);
        if (!actionBusy) setPendingAction(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [confirmSignOutOpen, signingOut, pendingAction, actionBusy]);
const [sheetDate, setSheetDate] = useState<string>(() => getManilaTodayISO());

  const [intentions, setIntentions] = useState<MassIntention[]>([]);
  const [schedules, setSchedules] = useState<MassSchedule[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // New Announcement form state
  const [annTitle, setAnnTitle] = useState('');
  const [annCategory, setAnnCategory] = useState<AnnouncementCategory>('Parish Advisory');
  const [annSummary, setAnnSummary] = useState('');
  const [annBody, setAnnBody] = useState('');
  const [annPinned, setAnnPinned] = useState(false);

  // New Schedule form state
  const [schedDayGroup, setSchedDayGroup] = useState<MassDayGroup>('Sunday');
  const [schedTime, setSchedTime] = useState('');
  const [schedLang, setSchedLang] = useState<MassLanguage>('Filipino');
  const [schedNotes, setSchedNotes] = useState('');

  const loadDashboardData = useCallback(async () => {
    const [intRes, schedRes, annRes] = await Promise.all([
      supabase
        .from('mass_intentions')
        .select('*')
        .order('preferred_date', { ascending: true })
        .order('created_at', { ascending: false }),
      supabase
        .from('mass_schedules')
        .select('*')
        .order('day_order', { ascending: true })
        .order('sort_minutes', { ascending: true }),
      supabase
        .from('announcements')
        .select('*')
        .order('is_pinned', { ascending: false })
        .order('created_at', { ascending: false }),
    ]);

    if (!intRes.error && intRes.data) setIntentions(intRes.data as MassIntention[]);
    if (!schedRes.error && schedRes.data) setSchedules(schedRes.data as MassSchedule[]);
    if (!annRes.error && annRes.data) setAnnouncements(annRes.data as Announcement[]);
  }, []);

  useEffect(() => {
    void loadDashboardData();
  }, [loadDashboardData]);

  async function handleIntentionStatus(id: string, nextStatus: IntentionStatus) {
    setStatusMessage(null);
    const payload =
      nextStatus === 'Confirmed'
        ? {
            status: 'Confirmed',
            confirmed_by: profile.id,
            confirmed_at: new Date().toISOString(),
          }
        : nextStatus === 'Printed'
          ? {
              status: 'Printed',
              printed_at: new Date().toISOString(),
            }
          : {
              status: 'Pending',
              confirmed_by: null,
              confirmed_at: null,
              printed_at: null,
            };

    const { error } = await (supabase.from('mass_intentions') as never as {
      update: (v: Record<string, unknown>) => {
        eq: (col: string, val: string) => Promise<{ error: { message: string } | null }>;
      };
    })
      .update(payload)
      .eq('id', id);

    if (error) {
      setStatusMessage(`Update failed: ${error.message}`);
      return;
    }

    setStatusMessage(`Updated intention status to ${nextStatus}.`);
    await loadDashboardData();
  }

  async function handleDeleteIntention(id: string) {
    const { error } = await supabase.from('mass_intentions').delete().eq('id', id);
    if (error) {
      setStatusMessage(`Delete failed: ${error.message}`);
      return;
    }
    setStatusMessage('Removed Mass intention record.');
    await loadDashboardData();
  }

  async function handleMarkSheetPrinted(ids: string[]) {
    for (const id of ids) {
      await handleIntentionStatus(id, 'Printed');
    }
  }

  async function handleCreateAnnouncement(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatusMessage(null);

    const { error } = await (supabase.from('announcements') as never as {
      insert: (v: Record<string, unknown>) => Promise<{ error: { message: string } | null }>;
    }).insert({
      title: annTitle.trim(),
      category: annCategory,
      summary: annSummary.trim(),
      body: annBody.trim(),
      is_pinned: annPinned,
      is_published: true,
      author_id: profile.id,
    });

    if (error) {
      setStatusMessage(`Could not publish announcement: ${error.message}`);
      return;
    }

    setAnnTitle('');
    setAnnSummary('');
    setAnnBody('');
    setAnnPinned(false);
    setStatusMessage('Published parish advisory.');
    await Promise.all([loadDashboardData(), onRefreshPublicData()]);
  }

  async function handleToggleAnnouncement(item: Announcement) {
    const { error } = await (supabase.from('announcements') as never as {
      update: (v: Record<string, unknown>) => {
        eq: (col: string, val: string) => Promise<{ error: { message: string } | null }>;
      };
    })
      .update({ is_published: !item.is_published })
      .eq('id', item.id);

    if (!error) {
      await Promise.all([loadDashboardData(), onRefreshPublicData()]);
    }
  }

  async function handleDeleteAnnouncement(id: string) {
    const { error } = await (supabase.from('announcements') as never as {
      delete: () => {
        eq: (col: string, val: string) => Promise<{ error: { message: string } | null }>;
      };
    })
      .delete()
      .eq('id', id);

    if (error) {
      setStatusMessage(`Unable to delete advisory: ${error.message}`);
      return;
    }
    setStatusMessage('Parish advisory deleted.');
    await Promise.all([loadDashboardData(), onRefreshPublicData()]);
  }

  async function handleCreateSchedule(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatusMessage(null);

    const dayOrderMap: Record<MassDayGroup, number> = {
      Sunday: 1,
      Monday: 2,
      'Tuesday - Friday': 3,
      Saturday: 4,
      'Feast Day': 5,
    };

    const { error } = await (supabase.from('mass_schedules') as never as {
      insert: (v: Record<string, unknown>) => Promise<{ error: { message: string } | null }>;
    }).insert({
      day_group: schedDayGroup,
      day_order: dayOrderMap[schedDayGroup],
      mass_time: schedTime.trim(),
      sort_minutes: parseScheduleMinutes(schedTime),
      language: schedLang,
      notes: schedNotes.trim(),
      is_active: true,
    });

    if (error) {
      setStatusMessage(`Could not add schedule: ${error.message}`);
      return;
    }

    setSchedTime('');
    setSchedNotes('');
    setStatusMessage('Added Mass schedule row.');
    await Promise.all([loadDashboardData(), onRefreshPublicData()]);
  }

  async function handleSignOut() {
    setSigningOut(true);
    try {
      await supabase.auth.signOut();
      setConfirmSignOutOpen(false);
      navigate('/staff/login', { replace: true });
    } finally {
      setSigningOut(false);
    }
  }

  const sheetIntentions = intentions.filter(
    (item) => item.preferred_date === sheetDate && item.status !== 'Pending'
  );


  const actionModalNode = pendingAction
    ? createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="action-dialog-title"
          onClick={() => { if (!actionBusy) setPendingAction(null); }}
          className="!mt-0 fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl border border-sandstone bg-linen p-6 shadow-2xl"
          >
            <h2 id="action-dialog-title" className="font-editorial text-xl font-semibold text-umber">
              {pendingAction.type === 'delete' ? 'Confirm Deletion' : pendingAction.label.startsWith('Confirm Mass intention') ? 'Confirm Intention Status' : 'Confirm Publish'}
            </h2>
            <p className="mt-2 text-sm text-charcoal-muted">
              {pendingAction.label}
            </p>
            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                disabled={actionBusy}
                onClick={() => setPendingAction(null)}
                className="rounded-xl border border-sandstone bg-parchment px-4 py-2 text-sm font-medium text-umber hover:bg-gold-tint disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={actionBusy}
                onClick={async () => {
                  setActionBusy(true);
                  try {
                    await pendingAction.run();
                    setPendingAction(null);
                  } finally {
                    setActionBusy(false);
                  }
                }}
                className={
                  pendingAction.type === 'delete'
                    ? 'rounded-xl bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800 disabled:opacity-60'
                    : 'rounded-xl bg-tullahan px-4 py-2 text-sm font-semibold text-parchment hover:bg-tullahan/90 disabled:opacity-60'
                }
              >
                {actionBusy
                  ? pendingAction.type === 'delete' ? 'Deleting…' : 'Updating…' : pendingAction.type === 'delete' ? 'Confirm Delete' : pendingAction.label.startsWith('Confirm Mass intention') ? 'Confirm Status' : 'Confirm Publish'}
              </button>
            </div>
          </div>
        </div>,
        document.body
      )
    : null;

  return (
    <>
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <div className="no-print flex flex-wrap items-center justify-between gap-4 border-b border-sandstone pb-5">
        <div>
          <span className="rounded-full bg-tullahan-tint px-3 py-1 text-xs font-semibold text-tullahan">
            {profile.role.replace('_', ' ')}
          </span>
          <h1 className="mt-2 font-editorial text-3xl font-semibold text-umber sm:text-4xl">
            Parish Secretariat Dashboard
          </h1>
          <p className="text-xs text-charcoal-muted">
            Signed in as {profile.full_name} ({profile.email})
          </p>
        </div>

        <button
          type="button"
          onClick={() => setConfirmSignOutOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-sandstone bg-linen px-4 py-2 text-sm font-medium text-umber hover:bg-gold-tint"
        >
          <LogOut className="h-4 w-4" /> Sign Out
        </button>
      </div>

      {statusMessage && (
        <div className="no-print rounded-xl border border-tullahan/40 bg-tullahan-tint/60 px-4 py-3 text-sm text-umber">
          {statusMessage}
        </div>
      )}

      <div className="no-print flex flex-wrap gap-2">
        {(
          [
            ['intentions', `Mass Intentions (${intentions.length})`],
            ['altar-sheet', 'Celebrant’s Altar Sheet'],
            ['schedules', `Mass Schedules (${schedules.length})`],
            ['announcements', `Announcements (${announcements.length})`],
          ] as [StaffTab, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={[
              'rounded-xl px-4 py-2 text-sm font-semibold transition-colors',
              tab === key
                ? 'bg-umber text-parchment'
                : 'border border-sandstone bg-linen text-charcoal hover:bg-gold-tint',
            ].join(' ')}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'intentions' && (
        <div className="no-print overflow-x-auto rounded-2xl border border-sandstone bg-linen">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-sandstone bg-parchment text-xs text-umber">
              <tr>
                <th className="px-4 py-3">Reference</th>
                <th className="px-4 py-3">Date &amp; Mass</th>
                <th className="px-4 py-3">Intention</th>
                <th className="px-4 py-3">Requestor</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sandstone/70">
              {intentions.map((item) => (
                <tr key={item.id}>
                  <td className="px-4 py-3 font-mono text-xs font-semibold">{item.reference_code}</td>
                  <td className="px-4 py-3 text-xs">
                    {item.preferred_date} · {item.preferred_mass_time}
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-semibold text-tullahan">{item.intention_type}:</span>{' '}
                    {item.intention_names}
                  </td>
                  <td className="px-4 py-3 text-xs">
                    {item.requestor_name}
                    <br />
                    <span className="text-charcoal-muted">{item.requestor_contact}</span>
                  </td>
                  <td className="px-4 py-3 text-xs font-semibold">{item.status}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1.5">
                      {item.status === 'Pending' && (
                        <button
                          type="button"
                          onClick={() => setPendingAction({
                        type: 'publish',
                        label: `Confirm Mass intention ${item.reference_code} (${item.requestor_name})?`,
                        run: () => handleIntentionStatus(item.id, 'Confirmed'),
                      })}
                          className="inline-flex items-center gap-1 rounded-lg bg-tullahan px-2.5 py-1 text-xs font-semibold text-parchment"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" /> Confirm
                        </button>
                      )}
                      {item.status === 'Confirmed' && (
                        <button
                          type="button"
                          onClick={() => setPendingAction({
                        type: 'publish',
                        label: `Confirm Mass intention ${item.reference_code} (${item.requestor_name})?`,
                        run: () => handleIntentionStatus(item.id, 'Printed'),
                      })}
                          className="rounded-lg bg-umber px-2.5 py-1 text-xs font-semibold text-parchment"
                        >
                          Mark Printed
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setPendingAction({
                        type: 'delete',
                        label: `Delete Mass intention ${item.reference_code} (${item.requestor_name})? This cannot be undone.`,
                        run: () => handleDeleteIntention(item.id),
                      })}
                        aria-label={`Delete ${item.reference_code}`}
                        className="rounded-lg border border-red-300 bg-red-50 p-1.5 text-red-800 hover:bg-red-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'altar-sheet' && (
        <div className="space-y-4">
          <div className="no-print flex flex-wrap items-center gap-3">
            <label htmlFor="sheet_date" className="text-xs font-semibold text-umber">
              Filter Altar Sheet Date:
            </label>
            <ParishDatePicker value={sheetDate} onChange={setSheetDate} />
          </div>
          <AltarSheetPrint
            dateISO={sheetDate}
            intentions={sheetIntentions}
            onMarkPrinted={handleMarkSheetPrinted}
          />
        </div>
      )}

      {tab === 'schedules' && (
        <div className="no-print grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleCreateSchedule}
            className="space-y-3 rounded-2xl border border-sandstone bg-linen p-5 lg:col-span-5"
          >
            <h2 className="font-editorial text-2xl font-semibold text-umber">Add Mass Slot</h2>
            <ParishDropdown<MassDayGroup>
              ariaLabel="Mass day group"
              value={schedDayGroup}
              onChange={setSchedDayGroup}
              options={[
                { value: 'Sunday', label: 'Sunday' },
                { value: 'Monday', label: 'Monday' },
                { value: 'Tuesday - Friday', label: 'Tuesday - Friday' },
                { value: 'Saturday', label: 'Saturday' },
                { value: 'Feast Day', label: 'Feast Day' },
              ]}
            />
            <ParishTimePicker value={schedTime} onChange={setSchedTime} />
<ParishDropdown<MassLanguage>
              ariaLabel="Mass language"
              value={schedLang}
              onChange={setSchedLang}
              options={[
                { value: 'Filipino', label: 'Filipino' },
                { value: 'English', label: 'English' },
              ]}
            />
            <input
              type="text"
              placeholder="Notes"
              value={schedNotes}
              onChange={(e) => setSchedNotes(e.target.value)}
              className="w-full rounded-xl border border-sandstone bg-parchment px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-tullahan px-4 py-2.5 text-sm font-semibold text-parchment"
            >
              <Plus className="h-4 w-4" /> Save Schedule
            </button>
          </form>

          <div className="space-y-2 rounded-2xl border border-sandstone bg-linen p-5 lg:col-span-7">
            <h2 className="font-editorial text-2xl font-semibold text-umber">Active Rows</h2>
            {schedules.map((row) => (
              <div
                key={row.id}
                className="flex items-center justify-between rounded-xl border border-sandstone bg-parchment px-4 py-2.5 text-sm"
              >
                <span>
                  <strong>{row.day_group}</strong> · {row.mass_time} ({row.language})
                </span>
                <span className="text-xs text-charcoal-muted">
                  {row.is_active ? 'Active' : 'Hidden'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'announcements' && (
        <div className="no-print grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={(e) => {
        e.preventDefault();
        setPendingAction({
          type: 'publish',
          label: 'Publish this advisory to the public parish site?',
          run: async () => {
            await handleCreateAnnouncement(e);
          },
        });
      }}
            className="space-y-3 rounded-2xl border border-sandstone bg-linen p-5 lg:col-span-5"
          >
            <h2 className="font-editorial text-2xl font-semibold text-umber">Publish Advisory</h2>
            <input
              type="text"
              placeholder="Advisory title"
              value={annTitle}
              onChange={(e) => setAnnTitle(e.target.value)}
              required
              minLength={3}
              className="w-full rounded-xl border border-sandstone bg-parchment px-3 py-2 text-sm"
            />
            <ParishDropdown<AnnouncementCategory>
              ariaLabel="Advisory category"
              value={annCategory}
              onChange={setAnnCategory}
              options={[
                { value: 'Parish Advisory', label: 'Parish Advisory' },
                { value: 'Feast & Liturgy', label: 'Feast & Liturgy' },
                { value: 'Sacraments', label: 'Sacraments' },
                { value: 'Pastoral Ministry', label: 'Pastoral Ministry' },
              ]}
            />
            <input
              type="text"
              placeholder="Short summary (10+ chars)"
              value={annSummary}
              onChange={(e) => setAnnSummary(e.target.value)}
              required
              minLength={10}
              className="w-full rounded-xl border border-sandstone bg-parchment px-3 py-2 text-sm"
            />
            <textarea
              rows={4}
              placeholder="Full parish bulletin body"
              value={annBody}
              onChange={(e) => setAnnBody(e.target.value)}
              required
              minLength={10}
              className="w-full rounded-xl border border-sandstone bg-parchment px-3 py-2 text-sm"
            />
            <label className="flex items-center gap-2 text-xs font-medium text-umber">
              <input
                type="checkbox"
                checked={annPinned}
                onChange={(e) => setAnnPinned(e.target.checked)}
              />
              Pin to Home page advisories
            </label>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-tullahan px-4 py-2.5 text-sm font-semibold text-parchment"
            >
              <Plus className="h-4 w-4" /> Publish Advisory
            </button>
          </form>

          <div className="space-y-3 rounded-2xl border border-sandstone bg-linen p-5 lg:col-span-7">
            <h2 className="font-editorial text-2xl font-semibold text-umber">Parish Advisories</h2>
            {announcements.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-xl border border-sandstone bg-parchment p-4 text-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="break-words font-semibold text-umber">{item.title}</p>
                    <p className="text-xs text-charcoal-muted">
                      {item.category}{(item as Announcement & { is_pinned_home?: boolean }).is_pinned_home ? ' \u00b7 Pinned on Home' : ''}
                    </p>
                    {item.summary && (
                      <p className="mt-1.5 break-words text-xs text-charcoal">{item.summary}</p>
                    )}
                    {item.body && (
                      <details className="mt-2">
                        <summary className="cursor-pointer text-xs font-medium text-tullahan hover:underline">
                          Preview bulletin body
                        </summary>
                        <p className="mt-1 whitespace-pre-line break-words rounded-lg bg-linen p-2.5 text-xs text-charcoal">
                          {item.body}
                        </p>
                      </details>
                    )}
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                  type="button"
                  onClick={() => void handleToggleAnnouncement(item)}
                  className="rounded-lg border border-sandstone bg-linen px-3 py-1 text-xs font-semibold text-umber"
                >
                  {item.is_published ? 'Published (Hide)' : 'Draft (Publish)'}
                </button>
                    <button
                      type="button"
                      onClick={() =>
                        setPendingAction({
                          type: 'delete',
                          label: `Delete advisory "${item.title}"? This cannot be undone.`,
                          run: () => handleDeleteAnnouncement(item.id),
                        })
                      }
                      className="rounded-lg border border-red-300 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-100"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {confirmSignOutOpen && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="signout-dialog-title"
          className="!mt-0 fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]"
          onClick={() => { if (!signingOut) setConfirmSignOutOpen(false); }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl border border-sandstone bg-linen p-6 shadow-2xl"
          ><h2 id="signout-dialog-title" className="font-editorial text-xl font-semibold text-umber">
              Sign out of Secretariat?
            </h2>
            <p className="mt-2 text-sm text-charcoal-muted">
              You will need to sign in again to manage Mass intentions, schedules, or announcements.
            </p>
            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                disabled={signingOut}
                onClick={() => setConfirmSignOutOpen(false)}
                className="rounded-xl border border-sandstone bg-parchment px-4 py-2 text-sm font-medium text-umber hover:bg-gold-tint disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={signingOut}
                onClick={() => void handleSignOut()}
                className="rounded-xl bg-tullahan px-4 py-2 text-sm font-semibold text-parchment hover:bg-tullahan/90 disabled:opacity-60"
              >
                {signingOut ? 'Signing out…' : 'Confirm Sign Out'}
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
      {actionModalNode}
    </>
  );
}
