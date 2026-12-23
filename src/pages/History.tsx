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
  mediaId?: ParishMediaId;
}

const TIMELINE_MILESTONES: MilestoneItem[] = [
  {
    era: 'Spanish Colonial Era (1565 onward)',
    title: 'Arrival of Missionary Orders & Early Tullahan Devotion',
    detail:
      'Following the arrival of the Augustinians (1565), Franciscans (1577), Jesuits (1581), Dominicans (1587), Augustinian Recollects (1606), and Benedictines, Catholic faith took root across Manila and its northern outskirts. While no single order is recorded as bringing devotion to Sta. Quiteria to the Tullahan district, local tradition remembers her miraculous de vestir image being discovered floating in the Tullahan River.',
    mediaId: 'gallery-06-stained-glass-quiteria',
  },
  {
    era: 'Pre-1979 Chapel Era',
    title: 'Ang Kapilya ni Sta. Quiteria by the Tullahan River',
    detail:
      'A humble wooden chapel facing the Tullahan River was built in honor of Sta. Quiteria near where the image was found. At the time, Mass was celebrated only once every Sunday by visiting priests from Our Lady of Angels Seminary (Bagbag), St. Vincent Seminary (Tandang Sora), and St. Joseph the Worker Parish (Balintawak).',
    mediaId: 'about-church-facade',
  },
  {
    era: 'Pilgrimage & Devotional Heritage',
    title: 'Testimonies of Healing & Vestment Offerings',
    detail:
      'Even before regular pastoral assignment, pilgrims traveled from across the Philippines to venerate Sta. Quiteria. Devotees recounted dreams in which the saint requested vestments with exact measurements—leading to over forty ornate garments offered in thanksgiving—alongside enduring testimonies of healing from serious illness.',
    mediaId: 'feast-sta-quiteria-venerated',
  },
  {
    era: 'September 11, 1979 & May 10, 1981',
    title: 'Canonical Establishment & Solemn Consecration',
    detail:
      'Formally established as St. Francis of Assisi and Sta. Quiteria Parish on September 11, 1979, the parish church was solemnly consecrated on May 10, 1981 by Jaime Cardinal Sin, D.D., uniting devotion to Sta. Quiteria (May 22) and St. Francis of Assisi (October 4) along Tullahan Road, Baesa / Sta. Quiteria, Caloocan City.',
    mediaId: 'history-consecration-plaque',
  },
  {
    era: 'Diocese of Kalookan · MSC Administration',
    title: 'Continuing Pastoral Mission & Jubilee Heritage',
    detail:
      'Under the Roman Catholic Diocese of Kalookan (Vicariate of the Sacred Heart of Jesus) and administered by the Missionaries of the Sacred Heart (MSC), the parish was designated a Jubilee of Mercy Pilgrim Church in 2016 and preserves the historic old chapel as a dignified temporary resting place for the departed.',
    mediaId: 'history-pilgrim-decree',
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

      {/* Chronological Milestones with Verified Parish Photos */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-tullahan">
          <BookOpen className="h-5 w-5" aria-hidden="true" />
          <h2 className="font-editorial text-3xl font-semibold text-umber">
            Historical Milestones (1979–Present)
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
                      {media.caption}
                    </figcaption>
                  </figure>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Parish Historical Archives */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-tullahan">
          <Archive className="h-5 w-5" aria-hidden="true" />
          <h2 className="font-editorial text-3xl font-semibold text-umber">
            Parish Historical Artifacts &amp; Records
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
                <p className="text-xs leading-relaxed text-charcoal-muted">{artifact.caption}</p>
              </figcaption>
            </figure>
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
