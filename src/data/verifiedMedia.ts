export type MediaCategory =
  | 'brand'
  | 'hero'
  | 'architecture'
  | 'patrons'
  | 'history'
  | 'gallery';

export type ParishMediaId =
  | 'parish-logo'
  | 'parish-logo-sm'
  | 'hero-facade'
  | 'exterior-facade'
  | 'about-church-facade'
  | 'interior-sanctuary'
  | 'about-sanctuary-altar'
  | 'feast-st-francis-altar'
  | 'feast-sta-quiteria-altar'
  | 'feast-sta-quiteria-venerated'
  | 'history-consecration-plaque'
  | 'history-past-pastors'
  | 'history-pilgrim-decree'
  | 'gallery-01-main-retablo'
  | 'gallery-02-sta-quiteria-portal'
  | 'gallery-03-church-nave'
  | 'gallery-04-sta-quiteria-niche'
  | 'gallery-05-st-francis-niche'
  | 'gallery-06-stained-glass-quiteria'
  | 'gallery-07-credence-liturgical-vessels'
  | 'gallery-08-sacred-heart-shrine'
  | 'gallery-09-dome-belfry'
  | 'gallery-10-nave-main-doors'
  | 'gallery-11-consecration-plaque-1981'
  | 'gallery-12-parish-schedule-board';

export interface ParishMediaItem {
  id: ParishMediaId;
  src: string;
  width: number;
  height: number;
  category: MediaCategory;
  title: string;
  alt: string;
  caption: string;
  historyArchiveOnly?: boolean;
}

export const VERIFIED_MEDIA: Record<ParishMediaId, ParishMediaItem> = {
  'parish-logo': {
    id: 'parish-logo',
    src: '/images/parish-logo.png',
    width: 512,
    height: 512,
    category: 'brand',
    title: 'Official Seal of St. Francis of Assisi and Sta. Quiteria Parish',
    alt: 'Heart-shaped parish seal featuring the church facade, Diocese of Kalookan crest, St. Francis of Assisi, and Sta. Quiteria',
    caption: 'Official Parish Seal — Diocese of Kalookan',
  },
  'parish-logo-sm': {
    id: 'parish-logo-sm',
    src: '/images/parish-logo-sm.png',
    width: 128,
    height: 128,
    category: 'brand',
    title: 'Compact Parish Seal',
    alt: 'St. Francis of Assisi and Sta. Quiteria Parish emblem',
    caption: 'St. Francis of Assisi and Sta. Quiteria Parish',
  },
  'hero-facade': {
    id: 'hero-facade',
    src: '/images/hero-facade.jpg',
    width: 1280,
    height: 720,
    category: 'hero',
    title: 'Parish Church Facade on Tullahan Road',
    alt: 'Front architectural facade of St. Francis of Assisi and Sta. Quiteria Parish showing the red-railed balcony, octagonal stained-glass window, and Porta Sancta banner',
    caption: 'St. Francis of Assisi and Sta. Quiteria Parish, 28 Tullahan Road, Baesa, Caloocan City',
  },
  'exterior-facade': {
    id: 'exterior-facade',
    src: '/images/exterior-facade.jpg',
    width: 1024,
    height: 768,
    category: 'architecture',
    title: 'Exterior Front Elevation',
    alt: 'Exterior front elevation of St. Francis of Assisi and Sta. Quiteria Parish Church',
    caption: 'Exterior elevation facing Tullahan Road',
  },
  'about-church-facade': {
    id: 'about-church-facade',
    src: '/images/sections/about-church-facade.jpg',
    width: 1200,
    height: 800,
    category: 'architecture',
    title: 'Brick Portico and Angled Church Facade',
    alt: 'Wide angled view of the church exterior showcasing the red brick wall and entrance portico',
    caption: 'Church entrance portico and brickwork along Tullahan Road',
  },
  'interior-sanctuary': {
    id: 'interior-sanctuary',
    src: '/images/interior-sanctuary.jpg',
    width: 960,
    height: 720,
    category: 'architecture',
    title: 'Main Sanctuary Altar and Wooden Retablo',
    alt: 'Interior view of the main sanctuary altar and carved wooden retablo with the Crucifix at center, St. Francis on the left, and Sta. Quiteria on the right',
    caption: 'The main sanctuary retablo with St. Francis of Assisi (left) and Sta. Quiteria (right)',
  },
  'about-sanctuary-altar': {
    id: 'about-sanctuary-altar',
    src: '/images/sections/about-sanctuary-altar.jpg',
    width: 1200,
    height: 800,
    category: 'architecture',
    title: 'Festively Adorned Sanctuary Retablo',
    alt: 'Main sanctuary retablo draped with white liturgical tulle and floral arrangements for parish celebration',
    caption: 'The sanctuary adorned for solemn parish celebrations',
  },
  'feast-st-francis-altar': {
    id: 'feast-st-francis-altar',
    src: '/images/sections/feast-st-francis-altar.jpg',
    width: 1000,
    height: 800,
    category: 'patrons',
    title: 'St. Francis of Assisi Retablo Niche',
    alt: 'Statue of St. Francis of Assisi in Franciscan habit inside his gold-and-black Solomonic column niche',
    caption: 'St. Francis of Assisi — Co-Patron (Feast Day: October 4)',
  },
  'feast-sta-quiteria-altar': {
    id: 'feast-sta-quiteria-altar',
    src: '/images/sections/feast-sta-quiteria-altar.jpg',
    width: 1000,
    height: 800,
    category: 'patrons',
    title: 'Sta. Quiteria Retablo Niche',
    alt: 'Statue of Sta. Quiteria vested in a red-and-gold embroidered cape inside her retablo niche with a small dog figure beside her',
    caption: 'Sta. Quiteria, Virgin and Martyr — Co-Patroness (Feast Day: May 22)',
  },
  'feast-sta-quiteria-venerated': {
    id: 'feast-sta-quiteria-venerated',
    src: '/images/sections/feast-sta-quiteria-venerated.jpg',
    width: 1000,
    height: 800,
    category: 'patrons',
    title: 'Venerated Image of Sta. Quiteria',
    alt: 'Glass-encased venerated image of Sta. Quiteria holding her martyred head with red floral crown and palm of martyrdom',
    caption: 'Venerated image of Sta. Quiteria, honored by devotees with over forty handcrafted vestments',
  },
  'history-consecration-plaque': {
    id: 'history-consecration-plaque',
    src: '/images/sections/history-consecration-plaque.jpg',
    width: 1200,
    height: 900,
    category: 'history',
    title: 'May 10, 1981 Solemn Consecration Plaque',
    alt: 'Bronze consecration plaque dated May 10, 1981 bearing the names of Jaime Cardinal Sin, D.D. and Fr. Antonio Gabrielli Pelletierre, OFM Conv.',
    caption: 'Bronze plaque commemorating the Solemn Consecration on May 10, 1981 by Jaime Cardinal Sin, D.D.',
  },
  'history-past-pastors': {
    id: 'history-past-pastors',
    src: '/images/sections/history-past-pastors.jpg',
    width: 1200,
    height: 900,
    category: 'history',
    title: 'Gallery of Past Parish Priests',
    alt: 'Framed portrait gallery in the parish office honoring past parish priests serving since 1984',
    caption: 'Pastoral lineage of parish priests who shepherded the community since its founding',
  },
  'history-pilgrim-decree': {
    id: 'history-pilgrim-decree',
    src: '/images/sections/history-pilgrim-decree.jpg',
    width: 1200,
    height: 900,
    category: 'history',
    title: '2016 Jubilee of Mercy Pilgrim Church Decree',
    alt: 'Framed diocesan decree from 2016 signed by Bishop Pablo Virgilio S. David, D.D. designating the parish as a Jubilee of Mercy Pilgrim Church',
    caption: '2016 Extraordinary Jubilee of Mercy Pilgrim Church Declaration signed by Bishop + Pablo Virgilio S. David, D.D.',
  },
  'gallery-01-main-retablo': {
    id: 'gallery-01-main-retablo',
    src: '/images/gallery/gallery-01-main-retablo.jpg',
    width: 960,
    height: 720,
    category: 'gallery',
    title: 'Main Sanctuary Retablo',
    alt: 'Main sanctuary wooden retablo and high altar table',
    caption: 'Main sanctuary retablo and altar of sacrifice',
  },
  'gallery-02-sta-quiteria-portal': {
    id: 'gallery-02-sta-quiteria-portal',
    src: '/images/gallery/gallery-02-sta-quiteria-portal.jpg',
    width: 960,
    height: 720,
    category: 'gallery',
    title: 'Sta. Quiteria at the Main Portal',
    alt: 'Life-size statue of Sta. Quiteria standing beside the carved red wooden main entrance doors',
    caption: 'Statue of Sta. Quiteria welcoming parishioners at the carved red main portal',
  },
  'gallery-03-church-nave': {
    id: 'gallery-03-church-nave',
    src: '/images/gallery/gallery-03-church-nave.jpg',
    width: 960,
    height: 720,
    category: 'gallery',
    title: 'Church Nave and Side Aisles',
    alt: 'Interior view of the church nave pews and arched side aisles',
    caption: 'Central nave pews and side aisle colonnade',
  },
  'gallery-04-sta-quiteria-niche': {
    id: 'gallery-04-sta-quiteria-niche',
    src: '/images/gallery/gallery-04-sta-quiteria-niche.jpg',
    width: 960,
    height: 720,
    category: 'gallery',
    title: 'Sta. Quiteria Sanctuary Niche',
    alt: 'Close view of Sta. Quiteria inside her ornate sanctuary retablo niche',
    caption: 'Sanctuary retablo niche of Co-Patroness Sta. Quiteria',
  },
  'gallery-05-st-francis-niche': {
    id: 'gallery-05-st-francis-niche',
    src: '/images/gallery/gallery-05-st-francis-niche.jpg',
    width: 960,
    height: 720,
    category: 'gallery',
    title: 'St. Francis of Assisi Sanctuary Niche',
    alt: 'Close view of St. Francis of Assisi inside his ornate sanctuary retablo niche',
    caption: 'Sanctuary retablo niche of Co-Patron St. Francis of Assisi',
  },
  'gallery-06-stained-glass-quiteria': {
    id: 'gallery-06-stained-glass-quiteria',
    src: '/images/gallery/gallery-06-stained-glass-quiteria.jpg',
    width: 960,
    height: 720,
    category: 'gallery',
    title: 'Octagonal Stained-Glass Window of Sta. Quiteria',
    alt: 'Octagonal stained-glass window depicting Sta. Quiteria above the church facade',
    caption: 'Octagonal stained-glass rose window depicting Sta. Quiteria',
  },
  'gallery-07-credence-liturgical-vessels': {
    id: 'gallery-07-credence-liturgical-vessels',
    src: '/images/gallery/gallery-07-credence-liturgical-vessels.jpg',
    width: 960,
    height: 720,
    category: 'gallery',
    title: 'Sanctuary Credence Table and Liturgical Vessels',
    alt: 'Credence table in the sanctuary prepared with veiled chalice, water and wine cruets, and purificator',
    caption: 'Credence table prepared with veiled chalice and liturgical vessels for Holy Mass',
  },
  'gallery-08-sacred-heart-shrine': {
    id: 'gallery-08-sacred-heart-shrine',
    src: '/images/gallery/gallery-08-sacred-heart-shrine.jpg',
    width: 960,
    height: 720,
    category: 'gallery',
    title: 'Shrine of the Sacred Heart of Jesus',
    alt: 'Statue of the Sacred Heart of Jesus in front of the side shrine of Our Lady of Perpetual Help',
    caption: 'Shrine of the Sacred Heart of Jesus and Our Lady of Perpetual Help',
  },
  'gallery-09-dome-belfry': {
    id: 'gallery-09-dome-belfry',
    src: '/images/gallery/gallery-09-dome-belfry.jpg',
    width: 960,
    height: 720,
    category: 'gallery',
    title: 'Octagonal Cupola Dome and Nave Wall',
    alt: 'Exterior architectural view of the octagonal green-domed cupola rising above the side nave wall',
    caption: 'Octagonal green-domed cupola above the parish sanctuary',
    historyArchiveOnly: true,
  },
  'gallery-10-nave-main-doors': {
    id: 'gallery-10-nave-main-doors',
    src: '/images/gallery/gallery-10-nave-main-doors.jpg',
    width: 960,
    height: 720,
    category: 'gallery',
    title: 'Central Nave Looking Toward Main Entrance',
    alt: 'View from the sanctuary looking down the central nave toward the carved red main entrance doors',
    caption: 'View down the central nave toward the main entrance doors',
  },
  'gallery-11-consecration-plaque-1981': {
    id: 'gallery-11-consecration-plaque-1981',
    src: '/images/sections/history-consecration-plaque.jpg',
    width: 960,
    height: 720,
    category: 'gallery',
    title: '1981 Parish Consecration Inscription',
    alt: 'Detail view of the May 10, 1981 bronze consecration plaque inscription',
    caption: 'Close detail of the May 10, 1981 consecration plaque inscription',
  },
  'gallery-12-parish-schedule-board': {
    id: 'gallery-12-parish-schedule-board',
    src: '/images/gallery/gallery-12-parish-schedule-board.jpg',
    width: 960,
    height: 720,
    category: 'history',
    title: 'Historical Parish Schedule Signboard (Fr. Lauro C. Mozo, MSC Tenure)',
    alt: 'Archival photograph of the physical parish signboard from Fr. Lauro C. Mozo, MSC tenure showing historical Mass times',
    caption:
      'Historical Archive Artifact (Fr. Lauro C. Mozo, MSC tenure): Legacy physical signboard preserved for parish history. Refer to the Schedules page for verified 2025/2026 Mass times.',
    historyArchiveOnly: true,
  },
};

export const PUBLIC_GALLERY_MEDIA: ParishMediaItem[] = Object.values(VERIFIED_MEDIA).filter(
  (item) => item.category === 'gallery' && !item.historyArchiveOnly
);

export const HISTORY_ARCHIVE_MEDIA: ParishMediaItem[] = Object.values(VERIFIED_MEDIA).filter(
  (item) => item.category === 'history' || item.historyArchiveOnly === true
);
