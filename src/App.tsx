import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Schedules from './pages/Schedules';
import Sacraments from './pages/Sacraments';
import History from './pages/History';
import Ministries from './pages/Ministries';
import MassIntention from './pages/MassIntention';
import { isSupabaseConfigured, supabase } from './lib/supabase';
import type { Announcement, MassSchedule } from './types/parish';

function StaffPortalPlaceholder() {
  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <div className="rounded-2xl border border-sandstone bg-linen p-8 shadow-sm">
        <span className="inline-block rounded-full bg-tullahan-tint px-3 py-1 text-xs font-semibold text-tullahan">
          Wave 3 · Next Milestone
        </span>
        <h1 className="mt-3 font-editorial text-3xl font-semibold text-umber">
          Parish Staff &amp; Celebrant Altar Portal
        </h1>
        <p className="mt-2 text-sm text-charcoal-muted">
          Authenticated staff sign-in, intention confirmation queue, and printable Celebrant’s
          Altar Sheet are scheduled for Wave 3 (Commit 4).
        </p>
        <Link
          to="/"
          className="mt-5 inline-block rounded-xl bg-umber px-4 py-2.5 text-sm font-semibold text-parchment"
        >
          Return to Parish Home
        </Link>
      </div>
    </div>
  );
}

export function App() {
  const [schedules, setSchedules] = useState<MassSchedule[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);

  useEffect(() => {
    if (!isSupabaseConfigured) return;

    async function loadParishData() {
      const [schedulesRes, announcementsRes] = await Promise.all([
        supabase
          .from('mass_schedules')
          .select('*')
          .eq('is_active', true)
          .order('day_order', { ascending: true })
          .order('sort_minutes', { ascending: true }),
        supabase
          .from('announcements')
          .select('*')
          .eq('is_published', true)
          .order('is_pinned', { ascending: false })
          .order('created_at', { ascending: false }),
      ]);

      if (!schedulesRes.error && schedulesRes.data) {
        setSchedules(schedulesRes.data);
      }
      if (!announcementsRes.error && announcementsRes.data) {
        setAnnouncements(announcementsRes.data);
      }
    }

    void loadParishData();
  }, []);

  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-parchment text-charcoal">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={<Home schedules={schedules} announcements={announcements} />}
            />
            <Route path="/schedules" element={<Schedules schedules={schedules} />} />
            <Route path="/sacraments" element={<Sacraments />} />
            <Route path="/history" element={<History />} />
            <Route path="/ministries" element={<Ministries />} />
            <Route path="/mass-intention" element={<MassIntention schedules={schedules} />} />
            <Route path="/staff/*" element={<StaffPortalPlaceholder />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
