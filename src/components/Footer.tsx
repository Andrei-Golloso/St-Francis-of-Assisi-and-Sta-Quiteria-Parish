import { useEffect, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ExternalLink } from 'lucide-react';
import ParishImage from './ParishImage';
import { PARISH_INFO } from '../data/parishDirectory';

export default function Footer() {
  const [portalPath, setPortalPath] = useState('/staff/login');

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;
    let active = true;
    void supabase.auth.getSession().then(({ data }) => {
      if (active) setPortalPath(data.session ? '/staff/dashboard' : '/staff/login');
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active) setPortalPath(session ? '/staff/dashboard' : '/staff/login');
    });
    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);
  return (
    <footer className="no-print border-t border-sandstone bg-umber-deep text-parchment/90">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <ParishImage
              mediaId="parish-logo-sm"
              className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-gold/60 bg-parchment"
              imgClassName="h-full w-full object-contain p-0.5"
            />
            <div>
              <p className="font-editorial text-lg font-semibold leading-snug text-parchment">
                {PARISH_INFO.officialName}
              </p>
              <p className="text-xs text-gold-soft">{PARISH_INFO.diocese}</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-parchment/80">
            {PARISH_INFO.vicariate}. Administered by the Missionaries of the Sacred Heart (MSC)
            since its canonical erection on {PARISH_INFO.establishedDate}.
          </p>
        </div>

        <div className="space-y-2.5 text-sm">
          <h2 className="font-editorial text-lg font-semibold text-gold-soft">Visit &amp; Contact</h2>
          <p className="flex items-start gap-2 text-parchment/85">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft" aria-hidden="true" />
            <span>{PARISH_INFO.address}</span>
          </p>
          <p className="flex items-center gap-2 text-parchment/85">
            <Phone className="h-4 w-4 shrink-0 text-gold-soft" aria-hidden="true" />
            <span>
              {PARISH_INFO.landline} · {PARISH_INFO.mobile}
            </span>
          </p>
          <p className="flex items-start gap-2 text-parchment/85">
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft" aria-hidden="true" />
            <span className="break-all">{PARISH_INFO.emails[0]}</span>
          </p>
          <div className="pt-1 flex flex-wrap gap-3 text-xs">
            <a
              href={PARISH_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-gold-soft underline-offset-4 hover:underline"
            >
              Open in Google Maps <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={PARISH_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-gold-soft underline-offset-4 hover:underline"
            >
              Official Facebook <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="space-y-2 text-sm">
          <h2 className="font-editorial text-lg font-semibold text-gold-soft">Parish Navigation</h2>
          <ul className="space-y-1.5 text-parchment/85">
            <li>
              <Link to="/schedules" className="hover:text-gold-soft">
                Mass &amp; Confession Schedules
              </Link>
            </li>
            <li>
              <Link to="/mass-intention" className="hover:text-gold-soft">
                Online Mass Intention Desk
              </Link>
            </li>
            <li>
              <Link to="/sacraments" className="hover:text-gold-soft">
                Sacramental Requirements
              </Link>
            </li>
            <li>
              <Link to="/history" className="hover:text-gold-soft">
                1977–Present Parish Chronicle
              </Link>
            </li>
            <li>
              <Link to="/ministries" className="hover:text-gold-soft">
                Ministries &amp; 20 Chapels
              </Link>
            </li>
            <li>
              <Link to="/livestream" className="hover:text-gold-soft">
                Facebook Live Stream
              </Link>
            </li>
            <li>
              <Link to={portalPath} className="hover:text-gold-soft">
                Staff Portal
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-2 text-sm">
          <h2 className="font-editorial text-lg font-semibold text-gold-soft">Parish Office Hours</h2>
          <ul className="space-y-1.5 text-xs text-parchment/85">
            {PARISH_INFO.officeHours.map((slot) => (
              <li key={slot.days}>
                <span className="font-semibold text-parchment">{slot.days}:</span> {slot.hours}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-parchment/15 px-4 py-4 text-center text-xs text-parchment/70">
        © {new Date().getFullYear()} {PARISH_INFO.officialName} · {PARISH_INFO.diocese}.
      </div>
    </footer>
  );
}
