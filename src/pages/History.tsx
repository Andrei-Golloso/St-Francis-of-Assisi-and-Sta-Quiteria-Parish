import { MapPin, Calendar, Church, Sparkles, BookOpen } from 'lucide-react';
import { PARISH_INFO } from '../data/parishDirectory';

const TIMELINE_MILESTONES = [
  {
    era: 'Spanish Colonial Era (1565 onward)',
    title: 'Arrival of Missionary Orders & Early Tullahan Devotion',
    detail:
      'Following the arrival of the Augustinians (1565), Franciscans (1577), Jesuits (1581), Dominicans (1587), Augustinian Recollects (1606), and Benedictines, Catholic faith took root across Manila and its northern outskirts. While no single order is recorded as bringing devotion to Sta. Quiteria to the Tullahan district, local tradition remembers her miraculous de vestir image being discovered floating in the Tullahan River.',
  },
  {
    era: 'Pre-1979 Chapel Era',
    title: 'Ang Kapilya ni Sta. Quiteria by the Tullahan River',
    detail:
      'A humble wooden chapel facing the Tullahan River was built in honor of Sta. Quiteria near where the image was found. At the time, Mass was celebrated only once every Sunday by visiting priests from Our Lady of Angels Seminary (Bagbag), St. Vincent Seminary (Tandang Sora), and St. Joseph the Worker Parish (Balintawak).',
  },
  {
    era: 'Pilgrimage & Devotional Heritage',
    title: 'Testimonies of Healing & Vestment Offerings',
    detail:
      'Even before regular pastoral assignment, pilgrims traveled from across the Philippines to venerate Sta. Quiteria. Devotees recounted dreams in which the saint requested vestments with exact measurements—leading to over forty ornate garments offered in thanksgiving—alongside enduring testimonies of healing from serious illness.',
  },
  {
    era: 'September 11, 1979',
    title: 'Canonical Establishment of the Parish',
    detail:
      'The community was formally established as St. Francis of Assisi and Sta. Quiteria Parish on September 11, 1979, uniting devotion to Sta. Quiteria (feast day May 22) and St. Francis of Assisi (feast day October 4) along Tullahan Road, Brgy. 162, Baesa / Sta. Quiteria, Caloocan City.',
  },
  {
    era: 'Diocese of Kalookan · MSC Administration',
    title: 'Continuing Pastoral Mission & Preservation',
    detail:
      'Today, under the Roman Catholic Diocese of Kalookan (Vicariate of the Sacred Heart of Jesus) and administered by the Missionaries of the Sacred Heart (MSC), the parish continues its liturgical and charitable mission while preserving the historic old chapel as a dignified temporary resting place for the departed.',
  },
];

export default function History() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="space-y-4 border-b border-sandstone pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-tullahan">
          Parish Heritage &amp; Chronicle · Diocese of Kalookan
        </p>
        <h1 className="font-editorial text-4xl font-semibold text-umber sm:text-5xl">
          History of {PARISH_INFO.officialName}
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-charcoal-muted">
          From a humble wooden riverside chapel along the Tullahan River to a vibrant parish
          community established on September 11, 1979 under the Vicariate of the Sacred Heart of
          Jesus.
        </p>
      </header>

      {/* Official Parish Facts Grid */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-sandstone bg-linen p-5">
          <Calendar className="h-5 w-5 text-tullahan" aria-hidden="true" />
          <p className="mt-3 text-xs font-semibold text-charcoal-muted">Established</p>
          <p className="mt-1 font-editorial text-xl font-semibold text-umber">September 11, 1979</p>
        </div>

        <div className="rounded-2xl border border-sandstone bg-linen p-5">
          <Sparkles className="h-5 w-5 text-tullahan" aria-hidden="true" />
          <p className="mt-3 text-xs font-semibold text-charcoal-muted">Patronal Feast Days</p>
          <p className="mt-1 font-editorial text-lg font-semibold text-umber">
            May 22 · Sta. Quiteria
            <br />
            Oct 4 · St. Francis of Assisi
          </p>
        </div>

        <div className="rounded-2xl border border-sandstone bg-linen p-5">
          <Church className="h-5 w-5 text-tullahan" aria-hidden="true" />
          <p className="mt-3 text-xs font-semibold text-charcoal-muted">Pastoral Administration</p>
          <p className="mt-1 font-editorial text-lg font-semibold text-umber">
            Missionaries of the Sacred Heart (MSC)
          </p>
        </div>

        <div className="rounded-2xl border border-sandstone bg-linen p-5">
          <MapPin className="h-5 w-5 text-tullahan" aria-hidden="true" />
          <p className="mt-3 text-xs font-semibold text-charcoal-muted">Location &amp; Vicariate</p>
          <p className="mt-1 text-sm font-medium text-umber">
            Tullahan Rd., Brgy. 162, Baesa / Sta. Quiteria, Caloocan City
          </p>
        </div>
      </section>

      {/* Chronological Milestones */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-tullahan">
          <BookOpen className="h-5 w-5" aria-hidden="true" />
          <h2 className="font-editorial text-3xl font-semibold text-umber">
            Historical Milestones (1979–Present)
          </h2>
        </div>

        <div className="space-y-4">
          {TIMELINE_MILESTONES.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-sandstone bg-linen p-6 shadow-editorial"
            >
              <span className="inline-block rounded-full bg-tullahan-tint px-3 py-1 text-xs font-semibold text-tullahan">
                {item.era}
              </span>
              <h3 className="mt-2 font-editorial text-2xl font-semibold text-umber">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Official Diocesan Chronicle Excerpt */}
      <section className="rounded-2xl border border-gold/40 bg-parchment p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-tullahan">
          Diocese of Kalookan Parish Chronicle
        </p>
        <h2 className="mt-1 font-editorial text-2xl font-semibold text-umber">
          Ang Kapilya ni Sta. Quiteria (1979–2018)
        </h2>
        <div className="mt-4 space-y-4 text-sm leading-relaxed text-charcoal">
          <p>
            Ayon sa kasaysayan ng parokya, isang kapilyang gawa sa kahoy na nakaharap sa Tullahan
            River ang unang itinayo sa karangalan ni Sta. Quiteria—kung saan ayon sa matandang
            kwento ay natagpuan ang kanyang imahe na palutang-lutang sa ilog. Noon, isang beses
            lamang tuwing Linggo idinaraos ang Banal na Misa sa tulong ng mga paring nagmumula sa
            Our Lady of Angels Seminary (Bagbag), St. Vincent Seminary (Tandang Sora), at St. Joseph
            the Worker Parish (Balintawak).
          </p>
          <p>
            Sa kabila ng kakulangan sa regular na pangangalagang pastoral noon, dinarayo na ng mga
            deboto mula sa iba’t ibang panig ng bansa ang kapilya dahil sa maraming patotoo ng
            kagalingan at himala. Mahigit apatnapung makukulay at magagarang damit ang naipon para sa
            patrona mula sa mga debotong naghahandog bilang pasasalamat. Sa kasalukuyan, ang lumang
            kapilya ay inayos at pinaganda upang magsilbing pansamantalang himlayan ng mga yumao.
          </p>
        </div>
        <p className="mt-4 text-xs text-charcoal-muted">
          Source: Roman Catholic Diocese of Kalookan Parish Directory (dioceseofkalookan.ph)
        </p>
      </section>
    </div>
  );
}
