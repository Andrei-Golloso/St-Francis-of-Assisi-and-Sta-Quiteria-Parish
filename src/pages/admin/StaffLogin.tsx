import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, Eye, EyeOff, ArrowLeft, KeyRound, CheckCircle2 } from 'lucide-react';
import ParishImage from '../../components/ParishImage';
import { PARISH_INFO } from '../../data/parishDirectory';
import { isSupabaseConfigured, supabase } from '../../lib/supabase';

export default function StaffLogin() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<'login' | 'reset' | 'recovery'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    const hash = window.location.hash || '';
    const searchParams = new URLSearchParams(window.location.search);
    const code = searchParams.get('code');

    const hashError = new URLSearchParams(hash.replace(/^#/, '')).get('error_description');
    if (hashError) {
      setError(decodeURIComponent(hashError.replace(/\+/g, ' ')));
    }

    if (hash.includes('type=recovery')) {
      setMode('recovery');
    }

    if (code) {
      void supabase.auth.exchangeCodeForSession(code).then(({ error: exchangeError }) => {
        if (exchangeError) {
          setError(exchangeError.message);
        } else {
          setMode('recovery');
        }
      });
    }

    const { data: authListener } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') {
        setError(null);
        setNotice('Recovery link verified. Enter your new staff password below.');
        setMode('recovery');
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const handleSignIn = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setNotice(null);

    if (!isSupabaseConfigured || !supabase) {
      setError('Authentication service is not configured for this environment.');
      return;
    }

    setLoading(true);
    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError) {
        setError(signInError.message);
        return;
      }

      navigate('/staff/dashboard', { replace: true });
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordReset = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setNotice(null);

    if (!isSupabaseConfigured || !supabase) {
      setError('Authentication service is not configured for this environment.');
      return;
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError('Enter the registered staff email address first.');
      return;
    }

    setLoading(true);
    try {
      const redirectTo = `${window.location.origin}/staff/login`;
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(trimmedEmail, {
        redirectTo,
      });

      if (resetError) {
        setError(resetError.message);
        return;
      }

      setNotice(`Recovery email sent to ${trimmedEmail}. Open the link once to set a new password.`);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePassword = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setNotice(null);

    if (!isSupabaseConfigured || !supabase) {
      setError('Authentication service is not configured for this environment.');
      return;
    }

    if (newPassword.length < 8) {
      setError('Use at least 8 characters for the new password.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const { error: updateError } = await supabase.auth.updateUser({ password: newPassword });
      if (updateError) {
        setError(updateError.message);
        return;
      }

      window.history.replaceState({}, document.title, `${window.location.origin}/staff/login`);
      setNewPassword('');
      setConfirmPassword('');
      setMode('login');
      setNotice('Password updated. Sign in with your new password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="grid overflow-hidden rounded-2xl border border-sandstone bg-linen shadow-sm lg:grid-cols-12">
        <aside className="flex flex-col justify-between bg-umber-deep p-7 text-parchment sm:p-9 lg:col-span-5">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <ParishImage
                mediaId="parish-logo-sm"
                className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-gold/60 bg-parchment"
                imgClassName="h-full w-full object-contain p-0.5"
              />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
                  Parish Secretariat
                </p>
                <p className="font-editorial text-lg font-semibold leading-snug">
                  {PARISH_INFO.officialName}
                </p>
              </div>
            </div>

            <div className="h-px w-full bg-parchment/15" />

            <div className="space-y-2.5">
              <h2 className="font-editorial text-2xl font-semibold text-parchment">
                Authorized Staff Desk
              </h2>
              <p className="text-sm leading-relaxed text-parchment/80">
                Manage Holy Mass schedules, Mass Intention records, and parish announcements for{' '}
                {PARISH_INFO.diocese}.
              </p>
            </div>

            <ul className="space-y-2 text-xs text-parchment/80">
              <li>• Mass &amp; confession schedule updates</li>
              <li>• Mass Intention ledger &amp; verification</li>
              <li>• Published parish announcements</li>
            </ul>
          </div>

          <div className="mt-8 border-t border-parchment/15 pt-4 text-xs text-parchment/70">
            <p className="font-medium text-gold-soft">Parish Office</p>
            <p className="mt-0.5">{PARISH_INFO.landline} · {PARISH_INFO.mobile}</p>
          </div>
        </aside>

        <div className="p-7 sm:p-10 lg:col-span-7">
          <div className="mx-auto max-w-md space-y-6">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-tullahan/25 bg-tullahan-tint px-3 py-1 text-xs font-semibold text-tullahan">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {mode === 'login'
                  ? 'Staff Sign In'
                  : mode === 'reset'
                    ? 'Password Recovery'
                    : 'Set New Password'}
              </span>
              <h1 className="font-editorial text-3xl font-bold text-umber">
                {mode === 'login'
                  ? 'Sign in to Secretariat'
                  : mode === 'reset'
                    ? 'Reset Staff Password'
                    : 'Choose a New Password'}
              </h1>
              <p className="text-sm text-charcoal-muted">
                {mode === 'login'
                  ? 'Use your assigned parish credentials to access the dashboard.'
                  : mode === 'reset'
                    ? 'Request a single-use recovery link for your registered staff email.'
                    : 'Enter and confirm your new password to finish recovery.'}
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
              >
                {error}
              </div>
            )}

            {notice && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-xl border border-tullahan/30 bg-tullahan-tint px-4 py-3 text-sm text-umber"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-tullahan" aria-hidden="true" />
                <span>{notice}</span>
              </div>
            )}

            {mode === 'login' && (
              <form onSubmit={handleSignIn} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="staff-email" className="block text-sm font-medium text-umber">
                    Staff Email
                  </label>
                  <input
                    id="staff-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="secretariat@sfasqp.org"
                    className="w-full rounded-xl border border-sandstone bg-parchment px-3.5 py-2.5 text-sm text-charcoal focus:border-umber focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label htmlFor="staff-password" className="block text-sm font-medium text-umber">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setMode('reset');
                        setError(null);
                        setNotice(null);
                      }}
                      className="text-xs font-semibold text-tullahan hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      id="staff-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-xl border border-sandstone bg-parchment px-3.5 py-2.5 pr-11 text-sm text-charcoal focus:border-umber focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute inset-y-0 right-0 flex items-center px-3 text-charcoal-muted hover:text-umber"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-tullahan px-4 py-3 text-sm font-semibold text-parchment transition-colors hover:bg-tullahan/90 disabled:opacity-60"
                >
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  {loading ? 'Signing in…' : 'Sign In to Dashboard'}
                </button>
              </form>
            )}

            {mode === 'reset' && (
              <form onSubmit={handlePasswordReset} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="reset-email" className="block text-sm font-medium text-umber">
                    Registered Staff Email
                  </label>
                  <input
                    id="reset-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="secretariat@sfasqp.org"
                    className="w-full rounded-xl border border-sandstone bg-parchment px-3.5 py-2.5 text-sm text-charcoal focus:border-umber focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-umber px-4 py-3 text-sm font-semibold text-parchment transition-colors hover:bg-umber-deep disabled:opacity-60"
                >
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                  {loading ? 'Sending link…' : 'Send Reset Link'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setError(null);
                    setNotice(null);
                  }}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-sandstone bg-parchment px-4 py-2.5 text-sm font-medium text-umber hover:bg-linen"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back to Staff Sign In
                </button>
              </form>
            )}

            {mode === 'recovery' && (
              <form onSubmit={handleUpdatePassword} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="new-password" className="block text-sm font-medium text-umber">
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      id="new-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full rounded-xl border border-sandstone bg-parchment px-3.5 py-2.5 pr-11 text-sm text-charcoal focus:border-umber focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide new password' : 'Show new password'}
                      className="absolute inset-y-0 right-0 flex items-center px-3 text-charcoal-muted hover:text-umber"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="confirm-password" className="block text-sm font-medium text-umber">
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <input
                      id="confirm-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full rounded-xl border border-sandstone bg-parchment px-3.5 py-2.5 pr-11 text-sm text-charcoal focus:border-umber focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide confirm password' : 'Show confirm password'}
                      className="absolute inset-y-0 right-0 flex items-center px-3 text-charcoal-muted hover:text-umber"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-tullahan px-4 py-3 text-sm font-semibold text-parchment transition-colors hover:bg-tullahan/90 disabled:opacity-60"
                >
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                  {loading ? 'Updating password…' : 'Save New Password'}
                </button>
              </form>
            )}

            <div className="border-t border-sandstone pt-4 text-center">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal-muted hover:text-umber"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Return to Parish Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

