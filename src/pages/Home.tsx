import {useState, useEffect} from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  BookOpen,
  MapPin,
  Phone,
  Pin,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import ParishImage from '../components/ParishImage';
import NextMassCard from '../components/NextMassCard';
import { PUBLIC_GALLERY_MEDIA, type ParishMediaItem } from '../data/verifiedMedia';
import type { ParishMediaId } from '../data/verifiedMedia';
import { PARISH_INFO } from '../data/parishDirectory';
import type { Announcement, MassSchedule } from '../types/parish';

interface HomeProps {
  schedules: MassSchedule[];
  announcements: Announcement[];
}

export default function Home({ schedules, announcements }: HomeProps) {
  const [pastoralLightboxId, setPastoralLightboxId] = useState<ParishMediaId | null>(null);
  useEffect(() => {
    if (!pastoralLightboxId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPastoralLightboxId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [pastoralLightboxId]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  /* LIGHTBOX_KEYBOARD_NAV */
  useEffect(() => {
    if (lightboxIndex === null || PUBLIC_GALLERY_MEDIA.length === 0) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + PUBLIC_GALLERY_MEDIA.length) % PUBLIC_GALLERY_MEDIA.length
        );
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % PUBLIC_GALLERY_MEDIA.length
        );
      } else if (event.key === 'Escape') {
        event.preventDefault();
        setLightboxIndex(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  /* HOME_LIGHTBOX_SCROLL_LOCK */
  useEffect(() => {
    if (pastoralLightboxId === null && lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
    };
  }, [pastoralLightboxId, lightboxIndex]);
  const activePhoto: ParishMediaItem | null =
    lightboxIndex !== null ? PUBLIC_GALLERY_MEDIA[lightboxIndex] ?? null : null;

  return (
    <div>
      {/* 1. Architectural Hero with Luminous Ivory/Gold Typography */}
      <section className="relative overflow-hidden bg-umber-deep text-parchment">
        <div className="absolute inset-0">
          <ParishImage
            mediaId="hero-facade"
            className="h-full w-full"
            imgClassName="h-full w-full object-cover object-center opacity-40"
            priority
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(105deg, rgba(30,21,16,0.94) 0%, rgba(42,25,22,0.84) 55%, rgba(27,67,50,0.72) 100%)',
            }}
          />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20 lg:px-8">
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-umber-deep/75 px-3.5 py-1 text-xs font-medium text-gold-soft">
              <span>{PARISH_INFO.diocese}</span>
              <span>·</span>
              <span>{PARISH_INFO.vicariate}</span>
            </div>

            <h1 className="font-editorial text-4xl font-semibold leading-tight text-parchment sm:text-5xl lg:text-[3.35rem]">
              St. Francis of Assisi and Sta. Quiteria Parish
            </h1>

            <p className="editorial-measure text-base leading-relaxed text-parchment/90 sm:text-lg">
              simplicity and peace with centuries-old devotion to Sta. Quiteria, Virgin and Martyr.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/schedules"
                className="inline-flex items-center gap-2 rounded-xl bg-gold px-5 py-3 text-sm font-semibold text-umber-deep shadow-sm transition-colors hover:bg-gold-soft"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                View Mass Schedules
              </Link>
              <Link
                to="/mass-intention"
                className="inline-flex items-center gap-2 rounded-xl border border-parchment/40 bg-parchment/10 px-5 py-3 text-sm font-semibold text-parchment backdrop-blur-sm transition-colors hover:bg-parchment/20"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Offer a Mass Intention
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <NextMassCard schedules={schedules} />
          </div>
        </div>
      </section>

      {/* 2. Patron Saints Spotlight */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-editorial text-3xl font-semibold text-umber sm:text-4xl">
            Our Co-Patrons in Faith
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-charcoal-muted sm:text-base">
            Since September 11, 1979, our parish community has walked under the dual patronage of St.
            Francis of Assisi and Sta. Quiteria, Virgin and Martyr.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <article className="flex flex-col overflow-hidden rounded-2xl border border-sandstone bg-linen shadow-editorial">
            <ParishImage
              mediaId="feast-st-francis-altar"
              className="aspect-[5/4] w-full bg-umber-deep"
              imgClassName="h-full w-full object-cover"
            />
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <span className="inline-block rounded-full bg-tullahan-tint px-3 py-1 text-xs font-semibold text-tullahan">
                  Feast Day: October 4
                </span>
                <h3 className="mt-3 font-editorial text-2xl font-semibold text-umber">
                  St. Francis of Assisi
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                  Patron of animals, ecology, and peace. Celebrated every October 4 with our
                  annual Blessing of Animals and community stewardship along the Tullahan River
                  watershed.
                </p>
              </div>
              <blockquote className="mt-4 border-l-2 border-gold pl-3 font-editorial text-base italic text-umber">
                “Lord, make me an instrument of your peace.”
              </blockquote>
            </div>
          </article>

          <article className="flex flex-col overflow-hidden rounded-2xl border border-sandstone bg-linen shadow-editorial">
            <ParishImage
              mediaId="feast-sta-quiteria-venerated"
              className="aspect-[5/4] w-full bg-umber-deep"
              imgClassName="h-full w-full object-cover"
            />
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <span className="inline-block rounded-full bg-gold-tint px-3 py-1 text-xs font-semibold text-umber">
                  Feast Day: May 22
                </span>
                <h3 className="mt-3 font-editorial text-2xl font-semibold text-umber">
                  Sta. Quiteria, Virgin and Martyr
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                  Venerated across Baesa and Caloocan as protector against rabies and harm, and
                  intercessor for those burdened by despair. Her glass-encased parish image is
                  honored by devotees with over forty handcrafted traditional vestments.
                </p>
              </div>
              <p className="mt-4 text-xs font-medium text-umber-soft">
                Monthly devotional Mass and novena prayers held every 22nd of the month.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* 3. Live Parish Bulletins & Pastoral Directory (No h-full on stacked sidebar cards) */}
      <section className="border-y border-sandstone bg-linen/70 py-14">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-editorial text-3xl font-semibold text-umber">
                Parish Bulletins &amp; Advisories
              </h2>
              <Link
                to="/schedules"
                className="text-sm font-semibold text-tullahan underline-offset-4 hover:underline"
              >
                Full Weekly Schedule
              </Link>
            </div>

            {announcements.length === 0 ? (
              <div className="rounded-2xl border border-sandstone bg-parchment p-6 text-sm text-charcoal-muted">
                No active parish advisories posted at this moment. Check the Schedules page for
                verified weekly Mass times.
              </div>
            ) : (
              <div className="space-y-4">
                {announcements.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-sandstone bg-parchment p-5 shadow-sm sm:p-6"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-full bg-tullahan-tint px-2.5 py-0.5 font-semibold text-tullahan">
                        {item.category}
                      </span>
                      {item.is_pinned && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-gold-tint px-2.5 py-0.5 font-semibold text-umber">
                          <Pin className="h-3 w-3" aria-hidden="true" /> Pinned Advisory
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2.5 font-editorial text-2xl font-semibold text-umber">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">{item.body}</p>
                  </article>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-sandstone bg-parchment p-6 shadow-sm">
              <h2 className="font-editorial text-2xl font-semibold text-umber">
                Pastoral Leadership (MSC)
              </h2>
              <div className="mt-4 space-y-3.5">
                <div className="flex items-center gap-3 rounded-xl border border-sandstone/70 bg-linen p-2.5">
                  <button
                    type="button"
                    onClick={() => setPastoralLightboxId('pastoral-fr-ramel-tapales')}
                    className="group relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-umber-deep focus:outline-none focus:ring-2 focus:ring-gold"
                    aria-label="View larger photo of Rev. Fr. Ramel A. Tapales, MSC"
                  >
                    <ParishImage
                      mediaId="pastoral-fr-ramel-tapales"
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover object-top transition duration-200 group-hover:scale-105"
                    />
                  </button>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-charcoal">Rev. Fr. Ramel A. Tapales, MSC</p>
                    <p className="text-xs text-charcoal-muted">Parish Priest · Missionaries of the Sacred Heart (MSC)</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-sandstone/70 bg-linen p-2.5">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-parchment p-1.5">
                    <ParishImage
                      mediaId="parish-logo"
                      className="h-full w-full"
                      imgClassName="h-full w-full object-contain"
                    />
                  </div>
                  {/* RICHIE_LIGHTBOX_TODO: Uncomment once Rev. Fr. Richie Y. Estrada, MSC portrait is added to verifiedMedia.ts:
                  <button
                    type="button"
                    onClick={() => setPastoralLightboxId('pastoral-fr-richie-estrada' as ParishMediaId)}
                    className="group relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-umber-deep focus:outline-none focus:ring-2 focus:ring-gold"
                    aria-label="View larger photo of Rev. Fr. Richie Y. Estrada, MSC"
                  >
                    <ParishImage
                      mediaId={'pastoral-fr-richie-estrada' as ParishMediaId}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover object-top transition duration-200 group-hover:scale-105"
                    />
                  </button>
                  */} 
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-charcoal">Rev. Fr. Richie Y. Estrada, MSC</p>
                    <p className="text-xs text-charcoal-muted">Parochial Vicar · Seal placeholder pending portrait</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-sandstone bg-parchment p-6 shadow-sm">
              <h2 className="font-editorial text-2xl font-semibold text-umber">
                Location &amp; Parish Office
              </h2>
              <p className="mt-2.5 flex items-start gap-2 text-sm text-charcoal-muted">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-tullahan" aria-hidden="true" />
                <span>{PARISH_INFO.address}</span>
              </p>
              <p className="mt-2 flex items-center gap-2 text-sm text-charcoal-muted">
                <Phone className="h-4 w-4 shrink-0 text-tullahan" aria-hidden="true" />
                <span>
                  {PARISH_INFO.landline} · {PARISH_INFO.mobile}
                </span>
              </p>
              <div className="mt-3 rounded-xl bg-linen p-3 text-xs text-charcoal-muted">
                <p className="font-semibold text-umber">Office Hours (Tuesday – Sunday)</p>
                <p className="mt-1">Tue–Sat: 8:00 AM – 11:30 AM &amp; 2:00 PM – 5:30 PM</p>
                <p>Sunday: 7:00 AM – 11:30 AM &amp; 2:00 PM – 5:30 PM</p>
                <p className="mt-1 font-medium text-umber-soft">Closed every Monday.</p>
              </div>
              <a
                href={PARISH_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-tullahan underline-offset-4 hover:underline"
              >
                Open Directions in Google Maps <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Curated 11-Photo Sanctuary & Architecture Gallery (Excludes legacy signboard) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-editorial text-3xl font-semibold text-umber sm:text-4xl">
              Sanctuary &amp; Parish Grounds
            </h2>
            <p className="mt-1 text-sm text-charcoal-muted">
              Explore photographs of the parish sanctuary, sacred images, and church grounds.
            </p>
          </div>
          <Link
            to="/history"
            className="text-sm font-semibold text-tullahan underline-offset-4 hover:underline"
          >
            View Historical Archive Artifacts
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PUBLIC_GALLERY_MEDIA.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group overflow-hidden rounded-2xl border border-sandstone bg-linen text-left shadow-sm focus-visible:outline-gold"
            >
              <ParishImage
                mediaId={photo.id}
                className="aspect-[4/3] w-full overflow-hidden bg-umber-deep"
                imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="p-3.5">
                <p className="font-editorial text-lg font-semibold text-umber">{photo.title}</p>
                <p className="mt-0.5 line-clamp-2 text-xs text-charcoal-muted">{photo.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="!mt-0 fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-3 sm:p-4 backdrop-blur-[2px]"
        >
          <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-gold/40 bg-parchment shadow-2xl">
            <div className="flex items-center justify-between border-b border-sandstone px-5 py-3">
              <p className="font-editorial text-xl font-semibold text-umber">{activePhoto.title}</p>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image preview"
                className="min-h-[40px] rounded-lg border border-sandstone bg-parchment px-3.5 py-1.5 text-xs font-semibold text-umber hover:bg-gold-tint"
              >
                Close
              </button>
            </div>
            <ParishImage
              mediaId={activePhoto.id}
              className="max-h-[68vh] w-full bg-umber-deep"
              imgClassName="mx-auto max-h-[68vh] w-auto object-contain"
              priority
            />
            <div className="flex items-center justify-between gap-4 border-t border-sandstone bg-linen px-5 py-3">
              <p className="text-xs text-charcoal-muted sm:text-sm">{activePhoto.caption}</p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + PUBLIC_GALLERY_MEDIA.length) % PUBLIC_GALLERY_MEDIA.length
                    )
                  }
                  aria-label="Previous photo"
                  className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-sandstone bg-parchment p-2 text-umber hover:bg-gold-tint"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % PUBLIC_GALLERY_MEDIA.length)}
                  aria-label="Next photo"
                  className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-sandstone bg-parchment p-2 text-umber hover:bg-gold-tint"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {pastoralLightboxId && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setPastoralLightboxId(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-[2px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl overflow-hidden rounded-2xl border border-sandstone bg-linen shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-sandstone px-4 py-3">
              <p className="font-editorial text-lg font-semibold text-umber">
                Rev. Fr. Ramel A. Tapales, MSC
              </p>
              <button
                type="button"
                onClick={() => setPastoralLightboxId(null)}
                className="rounded-lg border border-sandstone bg-parchment px-3 py-1 text-xs font-semibold text-umber hover:bg-gold-tint"
              >
                Close
              </button>
            </div>
            <div className="bg-umber-deep p-3">
              <ParishImage
                mediaId={pastoralLightboxId}
                className="max-h-[75vh] w-full"
                imgClassName="mx-auto max-h-[72vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
