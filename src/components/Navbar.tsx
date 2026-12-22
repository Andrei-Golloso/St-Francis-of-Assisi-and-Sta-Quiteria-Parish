import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ShieldCheck } from 'lucide-react';
import ParishImage from './ParishImage';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/schedules', label: 'Schedules' },
  { to: '/sacraments', label: 'Sacraments' },
  { to: '/history', label: 'History' },
  { to: '/ministries', label: 'Ministries' },
  { to: '/mass-intention', label: 'Mass Intention' },
] as const;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-sandstone bg-parchment/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Lockup with min-w-0 so long parish title never crowds links */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline-gold"
        >
          <ParishImage
            mediaId="parish-logo-sm"
            className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-gold/50 bg-linen"
            imgClassName="h-full w-full object-contain p-0.5"
            priority
          />
          <div className="min-w-0">
            <span className="block truncate font-editorial text-lg font-semibold leading-tight text-umber sm:text-xl">
              St. Francis of Assisi &amp; Sta. Quiteria
            </span>
            <span className="block truncate text-xs text-charcoal-muted">
              Parish · Diocese of Kalookan
            </span>
          </div>
        </Link>

        {/* Single-row Desktop Navigation (xl and above to prevent 1024px wrapping) */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 xl:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                [
                  'whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-umber text-parchment'
                    : 'text-charcoal hover:bg-linen hover:text-umber',
                ].join(' ')
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/staff/login"
            className="ml-2 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-tullahan/30 bg-tullahan-tint px-3 py-2 text-sm font-semibold text-tullahan transition-colors hover:bg-tullahan hover:text-parchment"
          >
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Staff Portal
          </Link>
        </nav>

        {/* Mobile / Tablet Drawer Toggle (below 1280px) */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-parish-nav"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-sandstone bg-linen px-3 py-2 text-sm font-medium text-umber xl:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          <span>{mobileOpen ? 'Close' : 'Menu'}</span>
        </button>
      </div>

      {/* Collapsible Mobile / Tablet Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-parish-nav"
          aria-label="Mobile Navigation"
          className="border-t border-sandstone bg-linen px-4 py-4 xl:hidden"
        >
          <div className="mx-auto flex max-w-3xl flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  [
                    'rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-umber text-parchment'
                      : 'text-charcoal hover:bg-parchment hover:text-umber',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/staff/login"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-tullahan px-4 py-2.5 text-sm font-semibold text-parchment"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Staff Portal
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
