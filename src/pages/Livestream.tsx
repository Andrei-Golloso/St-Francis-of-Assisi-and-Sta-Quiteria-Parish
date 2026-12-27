import { Link } from 'react-router-dom';
import { Radio, ExternalLink, CalendarClock, HeartHandshake } from 'lucide-react';
import { PARISH_INFO } from '../data/parishDirectory';

export default function Livestream() {
  const encodedPageUrl = encodeURIComponent(PARISH_INFO.facebookUrl);
  const fbPluginSrc = `https://www.facebook.com/plugins/page.php?href=${encodedPageUrl}&tabs=timeline&width=500&height=620&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false`;

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <section className="rounded-2xl border border-sandstone bg-linen p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-crimson/25 bg-crimson/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-crimson">
              <Radio className="h-3.5 w-3.5 animate-pulse" aria-hidden="true" />
              Official Facebook Live Stream
            </span>
            <h1 className="font-editorial text-3xl font-bold text-umber sm:text-4xl">
              Online Holy Mass &amp; Parish Livestream
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-charcoal-muted sm:text-base">
              Join {PARISH_INFO.officialName} online via our official Facebook Page for live-streamed
              Eucharistic celebrations, novenas, and special liturgical broadcasts.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={`${PARISH_INFO.facebookUrl.replace(/\/+$/, '')}/live`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1877F2] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#166FE5]"
            >
              Watch on Facebook Live
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              to="/schedules"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-sandstone bg-parchment px-5 py-3 text-sm font-semibold text-umber transition-colors hover:bg-linen"
            >
              <CalendarClock className="h-4 w-4" aria-hidden="true" />
              View Mass Schedules
            </Link>
          </div>
        </div>
      </section>

      {/* Embedded Facebook Page Feed & Parish Quick Actions */}
      <div className="grid gap-8 lg:grid-cols-12">
        <section className="space-y-4 lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-sandstone bg-parchment shadow-sm">
            <div className="border-b border-sandstone bg-linen px-5 py-3.5">
              <h2 className="font-editorial text-lg font-semibold text-umber">
                Parish Facebook Broadcast Feed
              </h2>
              <p className="text-xs text-charcoal-muted">
                If the embedded feed is blocked by your browser&apos;s tracking protection, use{' '}
                <a
                  href={PARISH_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-tullahan underline underline-offset-2"
                >
                  Open Official Facebook Page
                </a>
                .
              </p>
            </div>
            <div className="flex justify-center bg-linen/40 p-3 sm:p-5">
              <iframe
                title="St. Francis of Assisi and Sta. Quiteria Parish Facebook Live Feed"
                src={fbPluginSrc}
                width="500"
                height="620"
                className="w-full max-w-[500px] rounded-lg border-0"
                scrolling="no"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </section>

        <aside className="space-y-5 lg:col-span-5">
          <div className="rounded-2xl border border-sandstone bg-linen p-6 space-y-3">
            <h2 className="font-editorial text-xl font-semibold text-umber">
              Participating Online
            </h2>
            <ul className="space-y-2.5 text-sm leading-relaxed text-charcoal-muted">
              <li>
                • Check the <Link to="/schedules" className="font-semibold text-umber underline">Mass &amp; Confession Schedules</Link> page for Sunday and weekday liturgical times.
              </li>
              <li>
                • Submit Thanksgiving, Healing, or Soul intentions online before Mass begins.
              </li>
              <li>
                • For full-screen chat and notifications, open the stream directly in the Facebook app or browser tab.
              </li>
            </ul>
            <div className="pt-2">
              <Link
                to="/mass-intention"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-tullahan/30 bg-tullahan-tint px-4 py-2.5 text-sm font-semibold text-tullahan transition-colors hover:bg-tullahan hover:text-parchment"
              >
                <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                Submit Online Mass Intention
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-sandstone bg-parchment p-6 space-y-2 text-sm">
            <h3 className="font-editorial text-lg font-semibold text-umber">
              Direct Facebook Links
            </h3>
            <p className="text-xs text-charcoal-muted">
              {PARISH_INFO.officialName} · {PARISH_INFO.diocese}
            </p>
            <div className="flex flex-col gap-2 pt-2">
              <a
                href={`${PARISH_INFO.facebookUrl.replace(/\/+$/, '')}/live`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-lg border border-sandstone bg-linen px-3.5 py-2.5 font-medium text-umber hover:border-gold"
              >
                <span>Facebook Live Videos Tab</span>
                <ExternalLink className="h-4 w-4 text-charcoal-muted" />
              </a>
              <a
                href={PARISH_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-lg border border-sandstone bg-linen px-3.5 py-2.5 font-medium text-umber hover:border-gold"
              >
                <span>Official Parish Facebook Page</span>
                <ExternalLink className="h-4 w-4 text-charcoal-muted" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
