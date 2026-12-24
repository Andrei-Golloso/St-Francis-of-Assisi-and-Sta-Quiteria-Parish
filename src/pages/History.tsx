import { MapPin, Calendar, Church, Sparkles, BookOpen, Archive } from 'lucide-react';
import { PARISH_INFO } from '../data/parishDirectory';
import {
  HISTORY_ARCHIVE_MEDIA,
  VERIFIED_MEDIA,
  type ParishMediaId,
} from '../data/verifiedMedia';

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
    mediaId: 'gallery-06-stained-glass-quiteria',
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
            rel="noreferrer"
            className="underline hover:text-umber"
          >
            Diocese of Kalookan Parish Directory
          </a>{' '}
          and{' '}
          <a
            href="https://dioceseofkalookan.ph/dok-clergy/"
            target="_blank"
            rel="noreferrer"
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
                className="grid gap-6 rounded-2xl border border-sandstone bg-linen p-6 shadow-editorial lg:grid-cols-12 lg:items-center"
              >
                <div className={media ? 'space-y-2 lg:col-span-7' : 'space-y-2 lg:col-span-12'}>
                  <span className="inline-block rounded-full bg-tullahan-tint px-3 py-1 text-xs font-semibold text-tullahan">
                    {item.era}
                  </span>
                  <h3 className="font-editorial text-2xl font-semibold text-umber">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-charcoal">{item.detail}</p>
                  <p className="text-xs text-charcoal-muted">{item.sourceNote}</p>
                </div>

                {media && (
                  <figure className="overflow-hidden rounded-xl border border-sandstone bg-parchment lg:col-span-5">
                    <img
                      src={media.src}
                      alt={media.alt}
                      width={media.width}
                      height={media.height}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <figcaption className="px-3.5 py-2.5 text-xs text-charcoal-muted">
                      Local asset ({media.src}) — verify artifact details with parish office.
                    </figcaption>
                  </figure>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center gap-2 text-tullahan">
          <Archive className="h-5 w-5" aria-hidden="true" />
          <h2 className="font-editorial text-3xl font-semibold text-umber">
            Local Repository Archive Photos (Pending Secretariat Sign-Off)
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {HISTORY_ARCHIVE_MEDIA.map((artifact) => (
            <figure
              key={artifact.id}
              className="overflow-hidden rounded-2xl border border-sandstone bg-linen shadow-editorial"
            >
              <img
                src={artifact.src}
                alt={artifact.alt}
                width={artifact.width}
                height={artifact.height}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="space-y-1 p-4">
                <p className="font-editorial text-lg font-semibold text-umber">{artifact.title}</p>
                <p className="text-xs leading-relaxed text-charcoal-muted">
                  Asset: {artifact.src} · Confirm inscription/dates with SFASQP office.
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
