import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { MapPin, Calendar, Church, Sparkles, BookOpen, ScrollText } from 'lucide-react';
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

interface ArchiveChapter {
  heading?: string;
  paragraphs: string[];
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

const DOK_ARCHIVE_CHAPTERS: ArchiveChapter[] = [
  {
    paragraphs: [
      'Marami ng mga kwento ang ating narinig ukol sa tunay na pinagmulan ng ating Parokya. May mga nagsabi na unang nakita ang Imahe ni Sta Quiteria na inaanod sa ilog ng Tullahan. Marami na ring mga grupo ng Katolikong Misyonero ang dumating sa panahon pa man ng Kastila noong 1565. Ang Order of St. Augustine (OSA) ang unang nakatapak sa Pilipinas. Makalipas ang labindalawang taon, dumating din ang Order of Friar Minor (OFM), at sinundan ng Society of Jesus (SJ) noong 1581, at ang Order of Preachers (OP) taong 1587. Ang Order of Augustinian Recollects ay dumating naman noong 1606, at pagkalipas ng isang dekada ay dumating din ang Order of St. Benedict (OSB). Hindi malinaw sa kasaysayan kung sino sa mga grupong ito ang nagdala ng debosyon ni Sta. Quiteria, partikular na sa distrito ng Tullahan. Ang katanungang ito ay nananatili pa ring palaisipan hanggang sa ngayon.',
    ],
  },
  {
    heading: 'Ang Kapilya ni Sta. Quiteria',
    paragraphs: [
      'Isang kapilya na nakaharap sa Tullahan River na gawa lamang sa kahoy ang itinayo sa karangalan ni Sta. Quiteria, na ayon sa mga kwento ay sya ring kinatagpuan sa imahe ng Santa na palutang-lutang sa nasabing ilog. Ang Kapilya noon ay mayroon lamang isang misa tuwing araw ng Linggo. Ang mga paring nagdaraos ng misa ay nagmula sa kalapit parokya o seminaryo gaya ng Our Lady of Angels Seminary sa Bagbag, St. Vincent Seminary sa Tandang Sora, at St. Joseph The Worker sa Balintawak.',
      'Kahit na kulang sa pangangalagang pastoral ang kapilya, marami pa ring mga patotoo tungkol sa mga himala at kagalingan. Maraming mga deboto na nagbuhat pa sa iba’t-ibang panig ng bansa ang bumibisita sa kapilya upang magbigay pugay kay Sta. Quiteria. Ayon sa kanila, nagpapakita di umano ang Mahal na Santa sa kanilang panaginip, na kung saan hinahabiling hanapin ang kanyang kapilya upang dalhan sya ng damit kasama na rin ang eksaktong sukat ng mga ito. Ito marahil ang dahilan kung bakit nakaipon na ng mahigit sa apatnapung makukulay at magagarang damit ang patrona.',
      'Ayon pa rin sa matandang kwento, ang Santa ay tunay na mahiwaga. May mga pagkakataong hindi sya maaaring kuhanan ng litrato, nang hindi muna humihingi ng pahintulot sa kanya. At kung ayaw daw ng Santa na mailipat sya ng pwesto, nagiging mabigat ang kanyang imahe, dahilan upang hindi sya mabuhat kahit pa magtulong-tulong ang ilang katao. Marami ring mga patotoo ng tungkol sa mga kagalingan ng mga malulubhang karamdaman hanggang sa kasalukuyang panahon.',
      'Sa ngayon, ang lumang kapilya ay inayos at pinaganda na upang magsilbing pansamantalang himlayan ng mga yumao.',
    ],
  },
  {
    heading: 'Ang Pagsilang ng Parokya ni San Francisco de Assisi at Sta. Quiteria',
    paragraphs: [
      'Ayon sa salaysay ng isa sa mga haligi ng parokya ng yumaong si Valeriano Fernando, noong January 10, 1977, ang mga parokyano ay sumulat ng petisyon at umabot sa kaalaman ng dating Arsobispo ng Maynila na si Jaime Cardinal Sin, upang ang kapilya ay maging isang ganap na parokya. Ngunit ang nasabing petisyon ay ibinalik kay Monsignor Jose Mirasol ng Navotas, na syang nakakasakop sa Sta. Quiteria. Ngunit ang kahilingan ay ipinadala sa Vicar General at Chancellor ng Katoliko Romano ng Arsobispo ng Maynila na si Monsignor Benjamin L. Marino. Subalit ang kahilingan ay tinanggihan ng butihing Chancellor, dahil nararapat daw na may pagsang-ayon din si Padre Lorenzo Egos, na noon ay ang Kura Paroko ng parokya ng St. Joseph the Worker sa Balintawak. Dala ang kumpletong dokumento na pinirmahan ni Padre Egos, ang mga parokyano ay muling bumalik sa Cardinal noong November 7, 1978 upang muling hingin ang kanyang pagsang-ayon. Ngunit hindi sila pinansin ng Cardinal dahil wala naman silang nakatakdang pakikipag-tipan dito. Sa halip na panghinaan ng loob ang grupo, ay lumapit sila kay Doña Villamor, na isa ring residente ng Sta. Quiteria at kaibigan ng Cardinal. Ang kahilingan ay nabigyang linaw ngunit may mga dapat isaalang-alang. Una, dapat na magkaroon ng samahan na mangangalaga sa Kura Paroko. Pangalawa, dapat na may kumbento na titirhan ang mga kaparian. At pangatlo, dapat ang simbahan ay malaki at maaliwalas upang mapagkasya ang malaking bilang ng mga mananampalataya. Kaya’t noong January 25, 1979 isang grupo ang nabuo at ito ang Samahang Nagmamahal sa Birheng Sta. Quiteria. Nagkaroon din ng Board of Directors dahilan upang ang pagtatayo ng parokya ay maisakatuparan na. Nang dumating ang grupo ng mga Italyanong Pari noong 1979 sa Maynila, humingi sila ng pahintulot sa Cardinal upang pagyamanin ang kanilang kongregasyon at ipakilala sa mga katutubo sa Hilagang Pilipinas. At dahil sa mayroon ngang matinding kahilingan na maging parokya ang Sta. Quiteria, hinamon ng Cardinal ang mga paring ito upang pamunuan ang parokya. Matapos ang mga kasunduan, inihanda na ang pagtatayo ng nasabing simbahan.',
      'September 11, 1979 nang inilabas ang kautusan ng pagpapatayo ng simbahan. Ang naging unang Kura Paroko ay si Fr. Antonio Gabrielli Pelletierre, OFM. April 29, 1980 nang simulan ang kontruksyon ng simbahan. Nagkaroon muli ng eleksyon ang samahan noong April 24, 1981 at sinusugan na isama ang pangalan ni St. Francis. At ang naging bagong pangalan nga ng samahan ay, Samahang Nagmamahal kay St. Francis ng Assisi at Sta. Quiteria. At ang parokya ay pinangalanang St. Francis of Assisi & Sta. Quiteria Parish.',
      'Matapos ang pagsusumikap ng Kura Paroko, kasama ang Samahang Nagmamahal kay St. Francis of Assisi at Sta. Quiteria, mga donors, sponsors at iba pang benefactors, pati na rin ng lahat ng mga parokyano, sa wakas ay pinasinayaan noong May 10, 1981 ng Kagalang galang Jaime Cardinal Sin ang Parokya ni St. Francis ng Assisi at Sta. Quiteria.',
      'Makalipas ang limang taon, ibinalik ng mga OFM Conventuals sa Cardinal ang pangangalaga sa parokya, upang paigtingin ang kanilang layuning maparami pa ang kanilang mga miyembro. Nang umalis sila noong 1984, ang pangangalagang pastoral ay ipinagkatiwala sa Missionaries of the Sacred Heart (MSC) na pinagtibay ng isang memorandum of Agreement at nilagdaan noong June 15, 1984, sa pagitan ng Roman Catholic Archbishop of Manila at Missionaries of the Sacred Heart. Ang unang naging Kura Parokong MSC ay si Fr. Jake Pascual. At dito na nagsimula ang pagkakaroon ng mga misyonerong MSC sa ating parokya.',
      'Sa kasalukuyan, si Fr. George B. Alfonso, MSC ang Kura Paroko, kasama ang kanyang Assistant na si Fr. Charles Patricio, MSC. Noong nakaraang taon, September 8, 2017 ay nanganak ang ating parokya ng isang Mission Station ito ay ang Our Lady of the Sacred Heart Mission Station, na matatagpuan sa Pineda Compound Baesa Road, Baesa Caloocan City, na pinamumunuan ng kanilang administrator na si Fr. Richard Montaner, MSC.',
      'Ang ating parokya ngayon ay binubuo na ng dalawampung kapilya na nagtutulong-tulong upang maging maayos at magaan ang mga gawaing pastoral.',
      'Sa kabuuan, patuloy ang pagsasa-ayos at pagpapaganda ng ating simbahan upang maging kaaya-aya sa mga mananampalataya.',
    ],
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

      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-tullahan">
            <ScrollText className="h-5 w-5" aria-hidden="true" />
            <h2 className="font-editorial text-3xl font-semibold text-umber">
              Parokya ni San Francisco de Assisi at Sta. Quiteria (1979–2018)
            </h2>
          </div>
          <a
            href="https://dioceseofkalookan.ph/dok-st-francis-of-assisi-and-sta-quiteria-parish/"
            target="_blank"
            rel="noreferrer noopener"
            className="text-xs font-semibold text-tullahan underline hover:text-umber"
          >
            Source: Diocese of Kalookan Official Parish Profile
          </a>
        </div>

        <article className="space-y-8 rounded-2xl border border-sandstone bg-linen p-6 shadow-editorial sm:p-8 lg:p-10">
          <div className="mx-auto max-w-3xl space-y-8">
            {DOK_ARCHIVE_CHAPTERS.map((chapter, idx) => (
              <div key={chapter.heading ?? `chapter-${idx}`} className="space-y-4">
                {chapter.heading && (
                  <h3 className="border-b border-sandstone/70 pb-2 font-editorial text-2xl font-semibold text-umber">
                    {chapter.heading}
                  </h3>
                )}
                {chapter.paragraphs.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-[15px] leading-relaxed text-charcoal sm:text-base sm:leading-7"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}

            <footer className="border-t border-sandstone pt-4 text-xs text-charcoal-muted">
              Sanggunian:{' '}
              <a
                href="https://dioceseofkalookan.ph/dok-st-francis-of-assisi-and-sta-quiteria-parish/"
                target="_blank"
                rel="noreferrer noopener"
                className="font-medium underline hover:text-umber"
              >
                dioceseofkalookan.ph/dok-st-francis-of-assisi-and-sta-quiteria-parish
              </a>
            </footer>
          </div>
        </article>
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
                  className="min-h-[40px] rounded-lg border border-sandstone bg-parchment px-3 py-1 text-xs font-semibold text-umber hover:bg-gold-tint"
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
