import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { MapPin, Calendar, Church, Sparkles, BookOpen } from 'lucide-react';
import { PARISH_INFO } from '../data/parishDirectory';
import {
  VERIFIED_MEDIA,
  type ParishMediaId,
} from '../data/verifiedMedia';
import { ParishImage } from '../components/ParishImage';

interface MilestoneItem {
  era: string;
  title: string;
  detail: string;
  sourceNote: string;
  mediaId?: ParishMediaId;
}

const TIMELINE_MILESTONES: MilestoneItem[] = [
  {
    era: '1565 onward (Historical Context)',
    title: 'Missionary Orders & Early Devotion in Tullahan',
    detail:
      'Catholic missionary orders arrived in the Philippines beginning with OSA (1565), followed by OFM (1577), SJ (1581), OP (1587), OAR (1606), and OSB a decade later. Diocesan records note it remains unclear which order first introduced devotion to Sta. Quiteria in the Tullahan district, while local tradition recalls her image found floating in the Tullahan River.',
    sourceNote: 'Source: Diocese of Kalookan Parish Profile',
    mediaId: 'gallery-21-02541jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-09',
  },
  {
    era: 'Pre-1979 Chapel Era',
    title: 'Ang Kapilya ni Sta. Quiteria',
    detail:
      'A wooden chapel facing the Tullahan River was built in honor of Sta. Quiteria. Early on, Mass was celebrated once every Sunday with visiting priests from Our Lady of Angels Seminary (Bagbag), St. Vincent Seminary (Tandang Sora), and St. Joseph the Worker (Balintawak).',
    sourceNote: 'Source: Diocese of Kalookan Parish Profile',
    mediaId: 'exterior-facade',
  },
  {
    era: 'Devotional Tradition',
    title: 'Pilgrims, Vestments & Local Accounts',
    detail:
      'Devotees from across the country visited the chapel sharing accounts of healing and answered prayers, including dreams requesting vestments and resulting in more than forty garments offered to the patroness. The old chapel was later refurbished to serve as a temporary resting place for the departed.',
    sourceNote: 'Source: Diocese of Kalookan Parish Profile',
    mediaId: 'feast-sta-quiteria-venerated',
  },
  {
    era: 'September 11, 1979',
    title: 'Parish Establishment',
    detail:
      'St. Francis of Assisi and Sta. Quiteria Parish was established on September 11, 1979 along Tullahan Road, Baesa / Brgy. 162, Caloocan City, celebrating Sta. Quiteria (May 22) and St. Francis of Assisi (October 4).',
    sourceNote: 'Source: Diocese of Kalookan Directory & DOK Clergy List',
    mediaId: 'about-sanctuary-altar',
  },
  {
    era: 'Current Pastoral Care',
    title: 'Diocese of Kalookan · MSC Administration',
    detail:
      'Listed under the Roman Catholic Diocese of Kalookan with Rev. Fr. Ramel A. Tapales, MSC as Parish Priest.',
    sourceNote: 'Source: Diocese of Kalookan Clergy Directory (dok-clergy)',
    mediaId: 'history-pilgrim-decree',
  },
];

export default function History() {
  const [historyLightboxId, setHistoryLightboxId] = useState<string | null>(null);
  useEffect(() => {
    if (!historyLightboxId) return;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setHistoryLightboxId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
    };
  }, [historyLightboxId]);
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
      <header className="space-y-4 border-b border-sandstone pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-tullahan">
          Parish Profile &amp; Sources · Diocese of Kalookan
        </p>
        <h1 className="font-editorial text-4xl font-semibold text-umber sm:text-5xl">
          History of {PARISH_INFO.officialName}
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-charcoal-muted">
          Reference:{' '}
          <a
            href="https://dioceseofkalookan.ph/dok-st-francis-of-assisi-and-sta-quiteria-parish/"
            target="_blank"
            rel="noreferrer noopener"
            className="underline hover:text-umber"
          >
            Diocese of Kalookan Parish Directory
          </a>{' '}
          and{' '}
          <a
            href="https://dioceseofkalookan.ph/dok-clergy/"
            target="_blank"
            rel="noreferrer noopener"
            className="underline hover:text-umber"
          >
            DOK Clergy List
          </a>
          .
        </p>
        <blockquote className="border-l-2 border-gold pl-4 font-editorial text-lg italic text-umber">
          &ldquo;Lord, make me an instrument of your peace.&rdquo;
          <footer className="mt-1 not-italic text-xs font-medium text-charcoal-muted">
            &mdash; St. Francis of Assisi
          </footer>
        </blockquote>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-sandstone bg-linen p-5">
          <Calendar className="h-5 w-5 text-tullahan" aria-hidden="true" />
          <p className="mt-3 text-xs font-semibold text-charcoal-muted">Established</p>
          <p className="mt-1 font-editorial text-xl font-semibold text-umber">September 11, 1979</p>
        </div>

        <div className="rounded-2xl border border-sandstone bg-linen p-5">
          <Sparkles className="h-5 w-5 text-tullahan" aria-hidden="true" />
          <p className="mt-3 text-xs font-semibold text-charcoal-muted">Feast Days</p>
          <p className="mt-1 font-editorial text-lg font-semibold text-umber">
            May 22 · Sta. Quiteria
            <br />
            Oct 4 · St. Francis
          </p>
        </div>

        <div className="rounded-2xl border border-sandstone bg-linen p-5">
          <Church className="h-5 w-5 text-tullahan" aria-hidden="true" />
          <p className="mt-3 text-xs font-semibold text-charcoal-muted">Parish Priest</p>
          <p className="mt-1 font-editorial text-lg font-semibold text-umber">
            Rev. Fr. Ramel A. Tapales, MSC
          </p>
        </div>

        <div className="rounded-2xl border border-sandstone bg-linen p-5">
          <MapPin className="h-5 w-5 text-tullahan" aria-hidden="true" />
          <p className="mt-3 text-xs font-semibold text-charcoal-muted">Address</p>
          <p className="mt-1 text-sm font-medium text-umber">
            Tullahan Rd., Brgy. 162, Baesa, Caloocan City
          </p>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center gap-2 text-tullahan">
          <BookOpen className="h-5 w-5" aria-hidden="true" />
          <h2 className="font-editorial text-3xl font-semibold text-umber">
            Chronicle &amp; Notes
          </h2>
        </div>

        <div className="space-y-6">
          {TIMELINE_MILESTONES.map((item) => {
            const media = item.mediaId ? VERIFIED_MEDIA[item.mediaId] : null;
            return (
              <article
                key={item.title}
                className="grid gap-6 overflow-hidden rounded-2xl border border-sandstone bg-linen p-6 shadow-editorial md:grid-cols-12 md:items-center"
              >
                <div className={media ? 'md:col-span-7' : 'md:col-span-12'}>
                  <span className="inline-block rounded-full bg-gold-tint px-3 py-1 text-xs font-semibold text-umber">
                    {item.era}
                  </span>
                  <h2 className="mt-3 font-editorial text-2xl font-semibold text-umber">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                    {item.detail}
                  </p>
                  <p className="mt-3 text-xs text-charcoal-muted">
                    {item.sourceNote}
                  </p>
                </div>
                {media && item.mediaId && (
                  <div className="md:col-span-5">
                    <button
                      type="button"
                      onClick={() => setHistoryLightboxId(item.mediaId ?? null)}
                      className="group block w-full overflow-hidden rounded-xl border border-sandstone bg-umber-deep text-left focus:outline-none focus:ring-2 focus:ring-gold"
                      aria-label={`Open larger photograph: ${media.title || item.title}`}
                    >
                      <ParishImage
                        mediaId={item.mediaId}
                        className="aspect-[4/3] w-full"
                        imgClassName="h-full w-full object-cover transition duration-200 group-hover:scale-105"
                      />
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
      {historyLightboxId &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            onClick={() => setHistoryLightboxId(null)}
            className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-[2px]"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl overflow-hidden rounded-2xl border border-sandstone bg-linen shadow-2xl"
            >
              <div className="flex items-center justify-end border-b border-sandstone px-4 py-3">
                <button
                  type="button"
                  onClick={() => setHistoryLightboxId(null)}
                  className="rounded-lg border border-sandstone bg-parchment px-3 py-1 text-xs font-semibold text-umber hover:bg-gold-tint"
                >
                  Close
                </button>
              </div>
              <div className="bg-umber-deep p-3">
                <ParishImage
                  mediaId={historyLightboxId as never}
                  className="max-h-[75vh] w-full"
                  imgClassName="mx-auto max-h-[72vh] w-auto object-contain"
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
