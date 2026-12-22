import { Link } from 'react-router-dom';
import ParishImage from '../components/ParishImage';
import { HISTORY_TIMELINE } from '../data/parishDirectory';
import { VERIFIED_MEDIA } from '../data/verifiedMedia';

export default function History() {
  const legacySignboard = VERIFIED_MEDIA['gallery-12-parish-schedule-board'];

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-3">
        <h1 className="font-editorial text-4xl font-semibold text-umber sm:text-5xl">
          Parish Chronicle (1977 – Present)
        </h1>
        <p className="editorial-measure text-sm leading-relaxed text-charcoal-muted sm:text-base">
          From grassroots chapel gatherings along the Tullahan River to canonical erection on
          September 11, 1979, solemn consecration on May 10, 1981, and designation as a 2016
          Jubilee of Mercy Pilgrim Church in the Diocese of Kalookan.
        </p>
      </div>

      {/* Timeline Milestones */}
      <div className="space-y-8">
        {HISTORY_TIMELINE.map((milestone) => (
          <article
            key={milestone.dateLabel}
            className="grid items-center gap-6 rounded-2xl border border-sandstone bg-linen p-6 shadow-sm md:grid-cols-12"
          >
            <div className={milestone.mediaId ? 'space-y-2 md:col-span-7' : 'space-y-2 md:col-span-12'}>
              <span className="inline-block rounded-full bg-umber px-3 py-1 text-xs font-semibold text-parchment">
                {milestone.dateLabel}
              </span>
              <h2 className="font-editorial text-2xl font-semibold text-umber sm:text-3xl">
                {milestone.title}
              </h2>
              <p className="text-sm leading-relaxed text-charcoal-muted sm:text-base">
                {milestone.description}
              </p>
            </div>

            {milestone.mediaId && (
              <figure className="overflow-hidden rounded-xl border border-sandstone bg-parchment md:col-span-5">
                <ParishImage
                  mediaId={milestone.mediaId}
                  className="aspect-[4/3] w-full bg-umber-deep"
                  imgClassName="h-full w-full object-cover"
                />
                <figcaption className="p-3 text-xs text-charcoal-muted">
                  {VERIFIED_MEDIA[milestone.mediaId].caption}
                </figcaption>
              </figure>
            )}
          </article>
        ))}
      </div>

      {/* Historical Archive Artifact (Strictly isolated from current 2025/2026 Mass times) */}
      <section className="rounded-2xl border border-gold/40 bg-gold-tint/40 p-6 sm:p-8">
        <div className="grid items-center gap-6 md:grid-cols-12">
          <div className="md:col-span-5">
            <ParishImage
              mediaId="gallery-12-parish-schedule-board"
              className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-sandstone bg-umber-deep"
              imgClassName="h-full w-full object-cover"
            />
          </div>
          <div className="space-y-3 md:col-span-7">
            <span className="inline-block rounded-full bg-umber px-3 py-1 text-xs font-semibold text-parchment">
              Historical Archive Artifact
            </span>
            <h2 className="font-editorial text-2xl font-semibold text-umber">
              {legacySignboard.title}
            </h2>
            <p className="text-sm leading-relaxed text-charcoal">{legacySignboard.caption}</p>
            <Link
              to="/schedules"
              className="inline-block text-sm font-semibold text-tullahan underline-offset-4 hover:underline"
            >
              View Verified 2025/2026 Mass Schedules
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
