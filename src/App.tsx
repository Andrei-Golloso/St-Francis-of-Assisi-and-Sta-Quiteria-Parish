import ParishImage from './components/ParishImage';
import { VERIFIED_MEDIA } from './data/verifiedMedia';

export function App() {
  const totalAssets = Object.keys(VERIFIED_MEDIA).length;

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
              Diocese of Kalookan · 28 Tullahan Road, Brgy. 162, Baesa / Sta. Quiteria, Caloocan City
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="overflow-hidden rounded-2xl border border-sandstone bg-linen shadow-editorial">
          <div className="aspect-[16/9] max-h-[420px] w-full overflow-hidden">
            <ParishImage
              mediaId="hero-facade"
              className="h-full w-full"
              imgClassName="h-full w-full object-cover"
              priority
            />
          </div>

          <div className="p-6 sm:p-8">
            <span className="inline-flex items-center rounded-full bg-tullahan-tint px-3 py-1 text-xs font-medium text-tullahan">
              Wave 1 · Commit 1 Active — Foundation, Security Headers &amp; Verified Media
            </span>
            <h2 className="mt-3 text-3xl font-semibold text-umber">
              Parish Web Application Foundation Ready
            </h2>
            <p className="editorial-measure mt-3 text-sm text-charcoal-muted sm:text-base">
              Vite, React 18, TypeScript, Tailwind editorial tokens, Vercel CSP security headers,
              and the {totalAssets}-file audited parish media manifest are configured and building cleanly.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-sandstone bg-parchment p-4">
                <p className="text-xs font-semibold text-umber">Editorial System</p>
                <p className="mt-1 text-sm text-charcoal-muted">
                  Cormorant Garamond &amp; Plus Jakarta Sans on Warm Parchment (#FBF8F3)
                </p>
              </div>
              <div className="rounded-xl border border-sandstone bg-parchment p-4">
                <p className="text-xs font-semibold text-umber">Transport &amp; CSP</p>
                <p className="mt-1 text-sm text-charcoal-muted">
                  vercel.json active with X-Frame-Options DENY &amp; strict Supabase CSP
                </p>
              </div>
              <div className="rounded-xl border border-sandstone bg-parchment p-4">
                <p className="text-xs font-semibold text-umber">Verified Media Manifest</p>
                <p className="mt-1 text-sm text-charcoal-muted">
                  {totalAssets} audited parish photos mapped with SVG architectural fallback
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
