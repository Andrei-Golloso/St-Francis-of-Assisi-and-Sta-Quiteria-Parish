import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedStaffRoute from './components/ProtectedStaffRoute';
import Home from './pages/Home';
import Schedules from './pages/Schedules';
import Sacraments from './pages/Sacraments';
import History from './pages/History';
import Ministries from './pages/Ministries';
import MassIntention from './pages/MassIntention';
import Livestream from './pages/Livestream';
import StaffLogin from './pages/admin/StaffLogin';
import StaffDashboard from './pages/admin/StaffDashboard';
import { isSupabaseConfigured, supabase } from './lib/supabase';
import type { Announcement, MassSchedule } from './types/parish';

export function App() {
  const [schedules, setSchedules] = useState<MassSchedule[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);

  const loadParishData = useCallback(async () => {
    if (!isSupabaseConfigured) return;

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
      setSchedules(schedulesRes.data as MassSchedule[]);
    }
    if (!announcementsRes.error && announcementsRes.data) {
      setAnnouncements(announcementsRes.data as Announcement[]);
    }
  }, []);

  useEffect(() => {
    void loadParishData();
  }, [loadParishData]);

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
            <Route path="/livestream" element={<Livestream />} />
            <Route path="/staff/login" element={<StaffLogin />} />
            <Route
              path="/staff/dashboard"
              element={
                <ProtectedStaffRoute>
                  {(profile) => (
                    <StaffDashboard
                      profile={profile}
                      onRefreshPublicData={loadParishData}
                    />
                  )}
                </ProtectedStaffRoute>
              }
            />
            <Route path="/staff" element={<Navigate to="/staff/dashboard" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
