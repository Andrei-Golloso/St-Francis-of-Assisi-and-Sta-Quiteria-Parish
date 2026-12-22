import { useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ShieldCheck, AlertCircle } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { PARISH_INFO } from '../../data/parishDirectory';

export default function StaffLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const fromPath = (location.state as { from?: string } | null)?.from || '/staff/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error || !data.user) {
      setSubmitting(false);
      setErrorMsg(error?.message ?? 'Unable to sign in. Check your email and password.');
      return;
    }

    const { data: profile, error: profileErr } = await supabase
      .from('staff_profiles')
      .select('is_active')
      .eq('id', data.user.id)
      .maybeSingle();

    setSubmitting(false);

    if (profileErr || !profile || !(profile as { is_active?: boolean }).is_active) {
      await supabase.auth.signOut();
      setErrorMsg('Signed in, but no active parish staff profile is linked to this account.');
      return;
    }

    navigate(fromPath, { replace: true });
  }

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <div className="rounded-2xl border border-sandstone bg-linen p-7 shadow-editorial">
        <div className="flex items-center gap-2 text-tullahan">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          <span className="text-xs font-semibold">Parish Secretariat Portal</span>
        </div>
        <h1 className="mt-2 font-editorial text-3xl font-semibold text-umber">Staff Sign In</h1>
        <p className="mt-1 text-xs text-charcoal-muted">
          {PARISH_INFO.officialName} · Authorized personnel only.
        </p>

        {errorMsg && (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 p-3 text-xs text-red-900"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSignIn} className="mt-5 space-y-4">
          <div>
            <label htmlFor="staff_email" className="block text-xs font-semibold text-umber">
              Staff Email
            </label>
            <input
              id="staff_email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-xl border border-sandstone bg-parchment px-3.5 py-2.5 text-sm text-charcoal"
            />
          </div>

          <div>
            <label htmlFor="staff_password" className="block text-xs font-semibold text-umber">
              Password
            </label>
            <input
              id="staff_password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-xl border border-sandstone bg-parchment px-3.5 py-2.5 text-sm text-charcoal"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-tullahan px-4 py-2.5 text-sm font-semibold text-parchment hover:bg-tullahan-soft disabled:opacity-60"
          >
            {submitting ? 'Signing in...' : 'Sign In to Dashboard'}
          </button>
        </form>
      </div>
    </div>
  );
}
