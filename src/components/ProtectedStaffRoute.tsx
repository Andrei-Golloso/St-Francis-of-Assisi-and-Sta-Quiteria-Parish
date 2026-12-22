import { useEffect, useState, type ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import type { StaffProfile } from '../types/parish';

interface ProtectedStaffRouteProps {
  children: (profile: StaffProfile) => ReactNode;
}

export default function ProtectedStaffRoute({ children }: ProtectedStaffRouteProps) {
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<StaffProfile | null>(null);
  const [deniedReason, setDeniedReason] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function verifyStaff() {
      const { data: sessionData } = await supabase.auth.getSession();
      const user = sessionData.session?.user;

      if (!user) {
        if (active) {
          setProfile(null);
          setLoading(false);
        }
        return;
      }

      const { data, error } = await supabase
        .from('staff_profiles')
        .select('*')
        .eq('id', user.id)
        .maybeSingle();

      if (!active) return;

      if (error || !data) {
        setDeniedReason('Your account does not have an active parish staff profile.');
        setProfile(null);
        setLoading(false);
        return;
      }

      const staffRow = data as StaffProfile;
      if (!staffRow.is_active) {
        setDeniedReason('This parish staff account is currently deactivated.');
        setProfile(null);
        setLoading(false);
        return;
      }

      setProfile(staffRow);
      setLoading(false);
    }

    void verifyStaff();

    const { data: authListener } = supabase.auth.onAuthStateChange(() => {
      setLoading(true);
      void verifyStaff();
    });

    return () => {
      active = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  if (loading) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center text-sm text-charcoal-muted">
        Verifying parish staff credentials...
      </div>
    );
  }

  if (!profile) {
    if (deniedReason) {
      return (
        <div className="mx-auto max-w-xl px-4 py-16">
          <div className="rounded-2xl border border-red-300 bg-red-50 p-6 text-sm text-red-900">
            <h1 className="font-editorial text-2xl font-semibold">Staff Access Denied</h1>
            <p className="mt-2">{deniedReason}</p>
          </div>
        </div>
      );
    }
    return <Navigate to="/staff/login" state={{ from: location.pathname }} replace />;
  }

  return <>{children(profile)}</>;
}
