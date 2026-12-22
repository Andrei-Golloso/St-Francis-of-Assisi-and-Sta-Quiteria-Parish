import { Users, Church } from 'lucide-react';
import { CHAPEL_COMMUNITIES, PARISH_MINISTRIES } from '../data/parishDirectory';

export default function Ministries() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-3">
        <h1 className="font-editorial text-4xl font-semibold text-umber sm:text-5xl">
          Parish Ministries &amp; Chapel Communities
        </h1>
        <p className="editorial-measure text-sm leading-relaxed text-charcoal-muted sm:text-base">
          Serving Baesa and Sta. Quiteria through liturgical ministries, Basic Ecclesial
          Communities (BECs), social action outreach, and twenty neighborhood chapels anchored by
          Our Lady of the Sacred Heart Mission Station.
        </p>
      </div>

      {/* Liturgical & Pastoral Ministries */}
      <section className="space-y-5">
        <h2 className="flex items-center gap-2 font-editorial text-3xl font-semibold text-umber">
          <Users className="h-6 w-6 text-tullahan" aria-hidden="true" />
          Active Parish Ministries
        </h2>

        <div className="grid gap-5 md:grid-cols-2">
          {PARISH_MINISTRIES.map((ministry) => (
            <article
              key={ministry.name}
              className="flex flex-col justify-between rounded-2xl border border-sandstone bg-linen p-6 shadow-sm"
            >
              <div>
                <span className="inline-block rounded-full bg-tullahan-tint px-3 py-0.5 text-xs font-semibold text-tullahan">
                  {ministry.cluster}
                </span>
                <h3 className="mt-2.5 font-editorial text-2xl font-semibold text-umber">
                  {ministry.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                  {ministry.description}
                </p>
              </div>
              <p className="mt-4 border-t border-sandstone pt-3 text-xs font-medium text-umber-soft">
                Formation / Meeting: {ministry.meetingSchedule}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 20 Chapels & Mission Station Directory */}
      <section className="rounded-2xl border border-sandstone bg-parchment p-6 shadow-sm sm:p-8">
        <div className="space-y-2">
          <h2 className="flex items-center gap-2 font-editorial text-3xl font-semibold text-umber">
            <Church className="h-6 w-6 text-gold" aria-hidden="true" />
            20 Chapels &amp; Our Lady of the Sacred Heart Mission Station
          </h2>
          <p className="text-sm text-charcoal-muted">
            Neighborhood chapels and Basic Ecclesial Community clusters within the territorial
            boundaries of St. Francis of Assisi and Sta. Quiteria Parish.
          </p>
        </div>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CHAPEL_COMMUNITIES.map((chapel) => (
            <li
              key={chapel}
              className="rounded-xl border border-sandstone bg-linen px-4 py-3 text-sm font-medium text-charcoal"
            >
              {chapel}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
