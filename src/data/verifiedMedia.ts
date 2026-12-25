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
  | 'gallery-13-02434jfbarangays-santa-quiteria-baesa-roads-church-school-caloocan-cityfvf-06'
  | 'gallery-14-02468jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01'
  | 'gallery-15-02478jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-16'
  | 'gallery-16-02495jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-05'
  | 'gallery-17-02495jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-11'
  | 'gallery-18-02495jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-12'
  | 'gallery-19-02495jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-13'
  | 'gallery-20-02510jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01'
  | 'gallery-21-02541jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-09'
  | 'gallery-22-02541jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-10'
  | 'gallery-23-02554jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01'
  | 'gallery-24-02554jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-08'
  | 'gallery-26-02564jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01'
  | 'gallery-27-02564jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-07'
  | 'gallery-28-02564jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-14'
  | 'gallery-30-02579jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-08'
  | 'gallery-31-02579jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-13'
  | 'gallery-32-02595jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-07'
  | 'gallery-33-9916caloocan-city-church-roads-landmarks-14'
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
  'gallery-13-02434jfbarangays-santa-quiteria-baesa-roads-church-school-caloocan-cityfvf-06': { id: 'gallery-13-02434jfbarangays-santa-quiteria-baesa-roads-church-school-caloocan-cityfvf-06', src: '/images/gallery/gallery-13-02434jfbarangays-santa-quiteria-baesa-roads-church-school-caloocan-cityfvf-06.jpg', width: 1200, height: 800, category: 'gallery', title: 'Marian Grotto Niche', alt: 'Statue of the Blessed Virgin Mary in a green shell-shaped outdoor niche at St. Francis of Assisi and Sta. Quiteria Parish', caption: 'Outdoor devotional niche of the Blessed Virgin Mary on the parish grounds.' },
  'gallery-14-02468jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01': { id: 'gallery-14-02468jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01', src: '/images/gallery/gallery-14-02468jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01.jpg', width: 1200, height: 800, category: 'gallery', title: '02468jfbarangays santa quiteria baesa roads church caloocan cityfvf 01', alt: '02468jfbarangays santa quiteria baesa roads church caloocan cityfvf 01 at St. Francis of Assisi and Sta. Quiteria Parish', caption: 'Wikimedia Commons archive photo (02468jfbarangays santa quiteria baesa roads church caloocan cityfvf 01).' },
  'gallery-15-02478jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-16': { id: 'gallery-15-02478jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-16', src: '/images/gallery/gallery-15-02478jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-16.jpg', width: 1200, height: 800, category: 'gallery', title: 'Ang Sampung Utos ng Diyos Tablets', alt: 'Twin stone tablets inscribed in Tagalog with Ang Sampung Utos ng Diyos on the grounds of St. Francis of Assisi and Sta. Quiteria Parish', caption: 'Outdoor stone tablets inscribed with the Ten Commandments (Ang Sampung Utos ng Diyos) in Tagalog.' },
  'gallery-16-02495jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-05': { id: 'gallery-16-02495jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-05', src: '/images/gallery/gallery-16-02495jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-05.jpg', width: 1200, height: 800, category: 'gallery', title: 'Exterior Reliquary Cases & Votive Candle Stands', alt: 'Glass-enclosed devotional images of Sta. Quiteria and St. Francis of Assisi behind votive candle racks at St. Francis of Assisi and Sta. Quiteria Parish', caption: 'Glass reliquary cases of Sta. Quiteria and St. Francis of Assisi set behind the parish votive candle stands.' },
  'gallery-17-02495jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-11': { id: 'gallery-17-02495jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-11', src: '/images/gallery/gallery-17-02495jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-11.jpg', width: 1200, height: 800, category: 'gallery', title: '1981 Consecration Plaque — Clergy & Council Roster', alt: 'Upper and middle detail of the May 10, 1981 bronze consecration plaque listing clergy and parish council officers at St. Francis of Assisi and Sta. Quiteria Parish', caption: 'Detail of the May 10, 1981 consecration plaque recording the officiating prelates and parish council officers.' },
  'gallery-18-02495jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-12': { id: 'gallery-18-02495jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-12', src: '/images/gallery/gallery-18-02495jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-12.jpg', width: 1200, height: 800, category: 'gallery', title: '1981 Consecration Plaque — Board of Directors', alt: 'Lower detail of the May 10, 1981 bronze consecration plaque listing the Board of Directors and builders at St. Francis of Assisi and Sta. Quiteria Parish', caption: 'Lower section of the May 10, 1981 consecration plaque honoring the Board of Directors and parish builders.' },
  'gallery-19-02495jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-13': { id: 'gallery-19-02495jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-13', src: '/images/gallery/gallery-19-02495jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-13.jpg', width: 1200, height: 800, category: 'gallery', title: 'Sta. Quiteria at the Main Portal', alt: 'Statue of Sta. Quiteria by the carved red main portal at St. Francis of Assisi and Sta. Quiteria Parish', caption: 'Patronal image beside the carved wooden portal at St. Francis of Assisi and Sta. Quiteria Parish.' },
  'gallery-20-02510jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01': { id: 'gallery-20-02510jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01', src: '/images/gallery/gallery-20-02510jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01.jpg', width: 1200, height: 800, category: 'gallery', title: '02510jfbarangays santa quiteria baesa roads church caloocan cityfvf 01', alt: '02510jfbarangays santa quiteria baesa roads church caloocan cityfvf 01 at St. Francis of Assisi and Sta. Quiteria Parish', caption: 'Wikimedia Commons archive photo (02510jfbarangays santa quiteria baesa roads church caloocan cityfvf 01).' },
  'gallery-21-02541jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-09': { id: 'gallery-21-02541jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-09', src: '/images/gallery/gallery-21-02541jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-09.jpg', width: 1200, height: 800, category: 'gallery', title: 'Octagonal Stained-Glass Window of Sta. Quiteria', alt: 'Octagonal stained-glass window depicting Sta. Quiteria at St. Francis of Assisi and Sta. Quiteria Parish', caption: 'Octagonal stained-glass rose window depicting Sta. Quiteria.' },
  'gallery-22-02541jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-10': { id: 'gallery-22-02541jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-10', src: '/images/gallery/gallery-22-02541jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-10.jpg', width: 1200, height: 800, category: 'gallery', title: 'Octagonal Stained-Glass Window of St. Francis', alt: 'Octagonal stained-glass window depicting St. Francis of Assisi at St. Francis of Assisi and Sta. Quiteria Parish', caption: 'Octagonal stained-glass rose window depicting St. Francis of Assisi.' },
  'gallery-23-02554jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01': { id: 'gallery-23-02554jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01', src: '/images/gallery/gallery-23-02554jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01.jpg', width: 1200, height: 800, category: 'gallery', title: 'Sta. Quiteria Reliquary Case & Framed Image', alt: 'Glass-enclosed image of Sta. Quiteria beside a framed devotional portrait at St. Francis of Assisi and Sta. Quiteria Parish', caption: 'Wall-mounted reliquary case of Sta. Quiteria paired with a framed devotional image.' },
  'gallery-24-02554jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-08': { id: 'gallery-24-02554jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-08', src: '/images/gallery/gallery-24-02554jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-08.jpg', width: 1200, height: 800, category: 'gallery', title: 'Sanctuary Ambo with Christ the Teacher', alt: 'Wooden ambo decorated with Christ the Teacher relief and floral arrangement at St. Francis of Assisi and Sta. Quiteria Parish', caption: 'Sanctuary ambo featuring Christ the Teacher between twisted columns.' },
  'gallery-26-02564jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01': { id: 'gallery-26-02564jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01', src: '/images/gallery/gallery-26-02564jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01.jpg', width: 1200, height: 800, category: 'gallery', title: 'Marian Side Altar & Icon', alt: 'Wooden niche of the Virgin and Child beside a framed icon of Our Lady of Perpetual Help at St. Francis of Assisi and Sta. Quiteria Parish', caption: 'Side altar niche depicting the Virgin and Child beside a framed Marian icon.' },
  'gallery-27-02564jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-07': { id: 'gallery-27-02564jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-07', src: '/images/gallery/gallery-27-02564jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-07.jpg', width: 1200, height: 800, category: 'gallery', title: 'Sta. Quiteria Retablo Niche', alt: 'Vested statue of Sta. Quiteria in a gilded arched niche between Solomonic columns at St. Francis of Assisi and Sta. Quiteria Parish', caption: 'Venerated image of Sta. Quiteria in a gilded retablo niche with floral and candle arrangements.' },
  'gallery-28-02564jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-14': { id: 'gallery-28-02564jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-14', src: '/images/gallery/gallery-28-02564jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-14.jpg', width: 1200, height: 800, category: 'gallery', title: 'Crucifix of Jesus', alt: 'Crucifix of Jesus in the sanctuary at St. Francis of Assisi and Sta. Quiteria Parish', caption: 'Devotional crucifix image in the sanctuary of St. Francis of Assisi and Sta. Quiteria Parish.' },
  'gallery-30-02579jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-08': { id: 'gallery-30-02579jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-08', src: '/images/gallery/gallery-30-02579jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-08.jpg', width: 1200, height: 800, category: 'gallery', title: 'Sacred Heart Courtyard Shrine', alt: 'Statue of the Sacred Heart of Jesus under a covered courtyard canopy with wrought-iron railing at St. Francis of Assisi and Sta. Quiteria Parish', caption: 'Courtyard shrine of the Sacred Heart of Jesus enclosed by a low wrought-iron fence.' },
  'gallery-31-02579jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-13': { id: 'gallery-31-02579jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-13', src: '/images/gallery/gallery-31-02579jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-13.jpg', width: 1200, height: 800, category: 'gallery', title: 'Courtyard Statue of Mary and Child', alt: 'Outdoor garden statue of the Virgin Mary holding the Child Jesus at St. Francis of Assisi and Sta. Quiteria Parish', caption: 'Garden statue of Mary and the Child Jesus surrounded by parish foliage.' },
  'gallery-32-02595jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-07': { id: 'gallery-32-02595jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-07', src: '/images/gallery/gallery-32-02595jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-07.jpg', width: 1200, height: 800, category: 'gallery', title: 'Samahang Nagmamahal sa Mahal na Sta. Quiteria Plaque (1980)', alt: 'Bronze commemorative plaque of Samahang Nagmamahal sa Mahal na Sta. Quiteria dated 1980 at St. Francis of Assisi and Sta. Quiteria Parish', caption: '1980 commemorative plaque recognizing the parish officers and Board of Directors for the construction of the rectory.' },
  'gallery-33-9916caloocan-city-church-roads-landmarks-14': { id: 'gallery-33-9916caloocan-city-church-roads-landmarks-14', src: '/images/gallery/gallery-21-02541jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-09.jpg', width: 1200, height: 800, category: 'gallery', title: 'Octagonal Stained-Glass Window of the Sacred Heart', alt: 'Octagonal stained-glass window depicting the Sacred Heart of Jesus at St. Francis of Assisi and Sta. Quiteria Parish', caption: 'Central octagonal stained-glass window depicting the Sacred Heart of Jesus.' },
};

export const PUBLIC_GALLERY_MEDIA: ParishMediaItem[] = Object.values(VERIFIED_MEDIA).filter(
  (item) => item.category === 'gallery' && !item.historyArchiveOnly
);

export const HISTORY_ARCHIVE_MEDIA: ParishMediaItem[] = Object.values(VERIFIED_MEDIA).filter(
  (item) => item.category === 'history' || item.historyArchiveOnly === true
);
