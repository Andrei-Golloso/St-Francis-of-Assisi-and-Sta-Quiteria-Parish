export type MediaCategory =
  | 'brand'
  | 'hero'
  | 'architecture'
  | 'patrons'
  | 'history'
  | 'gallery';

export type ParishMediaId = | 'parish-logo'
  | 'parish-logo-sm'
  | 'hero-facade'
  | 'exterior-facade'
  | 'about-church-facade'
  | 'interior-sanctuary'
  | 'about-sanctuary-altar'
  | 'pastoral-fr-ramel-tapales'
  | 'feast-st-francis-altar'
  | 'feast-sta-quiteria-altar'
  | 'feast-sta-quiteria-venerated'
  | 'history-consecration-plaque'
  | 'history-past-pastors'
  | 'history-pilgrim-decree'
  | 'gallery-02-sta-quiteria-portal'
  | 'gallery-03-church-nave'
  | 'gallery-04-sta-quiteria-niche'
  | 'gallery-05-st-francis-niche'
  | 'gallery-07-credence-liturgical-vessels'
  | 'gallery-08-sacred-heart-shrine'
  | 'gallery-09-dome-belfry'
  | 'gallery-10-nave-main-doors'
  | 'gallery-11-consecration-plaque-1981'
  | 'gallery-13-02434jfbarangays-santa-quiteria-baesa-roads-church-school-caloocan-cityfvf-06'
  | 'gallery-14-02468jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01'
  | 'gallery-15-02478jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-16'
  | 'gallery-16-02495jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-05'
  | 'gallery-19-02495jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-13'
  | 'gallery-20-02510jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01'
  | 'gallery-22-02541jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-10'
  | 'gallery-23-02554jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01'
  | 'gallery-24-02554jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-08'
  | 'gallery-26-02564jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01'
  | 'gallery-28-02564jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-14'
  | 'gallery-30-02579jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-08'
  | 'gallery-31-02579jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-13'
  | 'gallery-32-02595jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-07'
  | 'gallery-33-9916caloocan-city-church-roads-landmarks-14'
  | 'gallery-12-parish-schedule-board'
  | 'gallery-11-consecration-plaque-1981'
  | 'gallery-33-9916caloocan-city-church-roads-landmarks-14'
  | 'gallery-02525jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_05'
  | 'gallery-02525jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_09'
  | 'gallery-02541jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_02'
  | 'gallery-02541jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_03'
  | 'gallery-02541jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_08'
  | 'gallery-02554jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_05'
  | 'gallery-02579jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_09'
  | 'gallery-21-02541jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-09'
  | 'gallery-06-stained-glass-quiteria';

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
  'pastoral-fr-ramel-tapales': {
    id: 'pastoral-fr-ramel-tapales',
    src: '/images/sections/Fr.RamelTapalesMSC.jpeg',
    width: 2494,
    height: 1664,
    category: 'patrons',
    title: 'Rev. Fr. Ramel A. Tapales, MSC',
    alt: 'Rev. Fr. Ramel A. Tapales, MSC celebrating liturgy at the parish sanctuary altar',
    caption: 'Parish Priest — Missionaries of the Sacred Heart (MSC)',
  },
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
    src: '/images/sections/sfasqp_altar.jpeg',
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
    src: '/images/sections/feast-sta-quiteria-sfasqp_altar.jpeg',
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
  'gallery-19-02495jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-13': { id: 'gallery-19-02495jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-13', src: '/images/gallery/gallery-19-02495jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-13.jpg', width: 1200, height: 800, category: 'gallery', title: '', alt: 'Statue of St. Francis of Assisi beside the carved red main portal at St. Francis of Assisi and Sta. Quiteria Parish', caption: '' },
  'gallery-20-02510jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01': { id: 'gallery-20-02510jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01', src: '/images/gallery/gallery-20-02510jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01.jpg', width: 1200, height: 800, category: 'gallery', title: '', alt: 'Carved wooden main entrance doors flanked by statues of St. Francis of Assisi and Sta. Quiteria', caption: '' },
  'gallery-02-sta-quiteria-portal': {
    id: 'gallery-02-sta-quiteria-portal',
    src: '/images/gallery/gallery-02-sta-quiteria-portal.jpg',
    width: 960,
    height: 720,
    category: 'gallery',
    title: '',
    alt: 'Life-size statue of Sta. Quiteria standing beside the carved red wooden main entrance doors',
    caption: '',
  },
  'gallery-22-02541jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-10': { id: 'gallery-22-02541jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-10', src: '/images/gallery/gallery-22-02541jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-10.jpg', width: 1200, height: 800, category: 'gallery', title: '', alt: 'Octagonal stained-glass window of St. Francis of Assisi at St. Francis of Assisi and Sta. Quiteria Parish', caption: '' },
  'gallery-21-02541jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-09': { id: 'gallery-21-02541jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-09', src: '/images/gallery/gallery-21-02541jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-09.jpg', width: 1200, height: 800, category: 'gallery', title: '', alt: 'Octagonal stained-glass window of the Sacred Heart of Jesus at St. Francis of Assisi and Sta. Quiteria Parish', caption: '' },
  'gallery-06-stained-glass-quiteria': { id: 'gallery-06-stained-glass-quiteria', src: '/images/gallery/gallery-06-stained-glass-quiteria.jpg', width: 1200, height: 800, category: 'gallery', title: '', alt: 'Octagonal stained-glass window of Sta. Quiteria at St. Francis of Assisi and Sta. Quiteria Parish', caption: '' },
  'gallery-24-02554jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-08': { id: 'gallery-24-02554jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-08', src: '/images/gallery/gallery-24-02554jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-08.jpg', width: 1200, height: 800, category: 'gallery', title: '', alt: 'Wooden ambo decorated with Christ the Teacher relief and floral arrangement at St. Francis of Assisi and Sta. Quiteria Parish', caption: '' },
  'gallery-28-02564jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-14': { id: 'gallery-28-02564jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-14', src: '/images/gallery/gallery-28-02564jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-14.jpg', width: 1200, height: 800, category: 'gallery', title: '', alt: 'Crucifix of Jesus in the sanctuary at St. Francis of Assisi and Sta. Quiteria Parish', caption: '' },
  'gallery-08-sacred-heart-shrine': {
    id: 'gallery-08-sacred-heart-shrine',
    src: '/images/gallery/gallery-08-sacred-heart-shrine.jpg',
    width: 960,
    height: 720,
    category: 'gallery',
    title: '',
    alt: 'Shrine of the Sacred Heart of Jesus and Our Lady of Perpetual Help at St. Francis of Assisi and Sta. Quiteria Parish',
    caption: '',
  },
  'gallery-26-02564jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01': { id: 'gallery-26-02564jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01', src: '/images/gallery/gallery-26-02564jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01.jpg', width: 1200, height: 800, category: 'gallery', title: '', alt: 'Wooden niche of the Virgin and Child beside a framed icon of Our Lady of Perpetual Help at St. Francis of Assisi and Sta. Quiteria Parish', caption: '' },
  'gallery-04-sta-quiteria-niche': {
    id: 'gallery-04-sta-quiteria-niche',
    src: '/images/gallery/gallery-04-sta-quiteria-niche.jpg',
    width: 960,
    height: 720,
    category: 'gallery',
    title: '',
    alt: 'Close view of Sta. Quiteria inside her ornate sanctuary retablo niche',
    caption: '',
  },
  'gallery-23-02554jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01': { id: 'gallery-23-02554jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01', src: '/images/gallery/gallery-23-02554jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01.jpg', width: 1200, height: 800, category: 'gallery', title: '', alt: 'Glass-enclosed image of Sta. Quiteria beside a framed devotional portrait at St. Francis of Assisi and Sta. Quiteria Parish', caption: '' },
  'gallery-31-02579jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-13': { id: 'gallery-31-02579jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-13', src: '/images/gallery/gallery-31-02579jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-13.jpg', width: 1200, height: 800, category: 'gallery', title: '', alt: 'Outdoor garden statue of the Virgin Mary holding the Child Jesus at St. Francis of Assisi and Sta. Quiteria Parish', caption: '' },
  'gallery-30-02579jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-08': { id: 'gallery-30-02579jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-08', src: '/images/gallery/gallery-30-02579jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-08.jpg', width: 1200, height: 800, category: 'gallery', title: '', alt: 'Statue of the Sacred Heart of Jesus under a covered courtyard canopy with wrought-iron railing at St. Francis of Assisi and Sta. Quiteria Parish', caption: '' },
  'gallery-13-02434jfbarangays-santa-quiteria-baesa-roads-church-school-caloocan-cityfvf-06': { id: 'gallery-13-02434jfbarangays-santa-quiteria-baesa-roads-church-school-caloocan-cityfvf-06', src: '/images/gallery/gallery-13-02434jfbarangays-santa-quiteria-baesa-roads-church-school-caloocan-cityfvf-06.jpg', width: 1200, height: 800, category: 'gallery', title: '', alt: 'Statue of the Blessed Virgin Mary in a green shell-shaped outdoor niche at St. Francis of Assisi and Sta. Quiteria Parish', caption: '' },
  'gallery-11-consecration-plaque-1981': {
    id: 'gallery-11-consecration-plaque-1981',
    src: '/images/sections/history-consecration-plaque.jpg',
    width: 960,
    height: 720,
    category: 'gallery',
    title: '',
    alt: 'Detail view of the May 10, 1981 bronze consecration plaque inscription',
    caption: '',
  },
  'gallery-32-02595jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-07': { id: 'gallery-32-02595jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-07', src: '/images/gallery/gallery-32-02595jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-07.jpg', width: 1200, height: 800, category: 'gallery', title: '', alt: 'Bronze commemorative plaque of Samahang Nagmamahal sa Mahal na Sta. Quiteria dated 1980 at St. Francis of Assisi and Sta. Quiteria Parish', caption: '' },
  'gallery-15-02478jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-16': { id: 'gallery-15-02478jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-16', src: '/images/gallery/gallery-15-02478jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-16.jpg', width: 1200, height: 800, category: 'gallery', title: '', alt: 'Twin stone tablets inscribed in Tagalog with Ang Sampung Utos ng Diyos on the grounds of St. Francis of Assisi and Sta. Quiteria Parish', caption: '' },
  'gallery-07-credence-liturgical-vessels': {
    id: 'gallery-07-credence-liturgical-vessels',
    src: '/images/gallery/gallery-07-credence-liturgical-vessels.jpg',
    width: 960,
    height: 720,
    category: 'gallery',
    title: '',
    alt: 'Credence table in the sanctuary prepared with veiled chalice, water and wine cruets, and purificator',
    caption: '',
  },
  'gallery-05-st-francis-niche': {
    id: 'gallery-05-st-francis-niche',
    src: '/images/gallery/gallery-05-st-francis-niche.jpg',
    width: 960,
    height: 720,
    category: 'gallery',
    title: '',
    alt: 'Close view of St. Francis of Assisi inside his ornate sanctuary retablo niche',
    caption: '',
  },
  'gallery-16-02495jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-05': { id: 'gallery-16-02495jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-05', src: '/images/gallery/gallery-16-02495jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-05.jpg', width: 1200, height: 800, category: 'gallery', title: '', alt: 'Glass-enclosed devotional images of Sta. Quiteria and St. Francis of Assisi behind votive candle racks at St. Francis of Assisi and Sta. Quiteria Parish', caption: '' },
  'gallery-03-church-nave': {
    id: 'gallery-03-church-nave',
    src: '/images/gallery/gallery-03-church-nave.jpg',
    width: 960,
    height: 720,
    category: 'gallery',
    title: '',
    alt: 'Interior view of the church nave pews and arched side aisles',
    caption: '',
  },
  'gallery-10-nave-main-doors': {
    id: 'gallery-10-nave-main-doors',
    src: '/images/gallery/gallery-10-nave-main-doors.jpg',
    width: 960,
    height: 720,
    category: 'gallery',
    title: '',
    alt: 'View from the sanctuary looking down the central nave toward the carved red main entrance doors',
    caption: '',
  },
  'gallery-02554jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_05': { id: 'gallery-02554jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_05', src: '/images/gallery/02554jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_05.jpg', width: 1200, height: 800, category: 'gallery', title: '', alt: 'Wooden pews along the side aisle and wrought-iron grille at St. Francis of Assisi and Sta. Quiteria Parish', caption: '' },
  'gallery-02541jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_08': { id: 'gallery-02541jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_08', src: '/images/gallery/02541jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_08.jpg', width: 1200, height: 800, category: 'gallery', title: '', alt: 'Santa Quiteria Baesa Roads Church Caloocan Cityfvf 08 at St. Francis of Assisi and Sta. Quiteria Parish', caption: '' },
  'gallery-02541jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_03': { id: 'gallery-02541jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_03', src: '/images/gallery/02541jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_03.jpg', width: 1200, height: 800, category: 'gallery', title: '', alt: 'Santa Quiteria Baesa Roads Church Caloocan Cityfvf 03 at St. Francis of Assisi and Sta. Quiteria Parish', caption: '' },
  'gallery-33-9916caloocan-city-church-roads-landmarks-14': { id: 'gallery-33-9916caloocan-city-church-roads-landmarks-14', src: '/images/gallery/gallery-33-9916caloocan-city-church-roads-landmarks-14.jpg', width: 960, height: 720, category: 'gallery', title: '', alt: 'Interior view of the central nave looking toward the main entrance at St. Francis of Assisi and Sta. Quiteria Parish', caption: '' },
  'gallery-12-parish-schedule-board': {
    id: 'gallery-12-parish-schedule-board',
    src: '/images/gallery/gallery-12-parish-schedule-board.jpg',
    width: 960,
    height: 720,
    category: 'history',
    title: '',
    alt: 'Archival photograph of the physical parish signboard from Fr. Lauro C. Mozo, MSC tenure showing historical Mass times',
    caption: '',
    historyArchiveOnly: true,
  },
  'gallery-14-02468jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01': { id: 'gallery-14-02468jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01', src: '/images/gallery/gallery-14-02468jfbarangays-santa-quiteria-baesa-roads-church-caloocan-cityfvf-01.jpg', width: 1200, height: 800, category: 'gallery', title: '', alt: 'Brick exterior facade and entrance canopy of St. Francis of Assisi and Sta. Quiteria Parish in Caloocan City', caption: '' },
  'gallery-02579jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_09': { id: 'gallery-02579jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_09', src: '/images/gallery/02579jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_09.jpg', width: 1200, height: 800, category: 'gallery', title: '', alt: 'Santa Quiteria Baesa Roads Church Caloocan Cityfvf 09 at St. Francis of Assisi and Sta. Quiteria Parish', caption: '' },
  'gallery-02525jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_05': { id: 'gallery-02525jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_05', src: '/images/gallery/02525jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_05.jpg', width: 1200, height: 800, category: 'gallery', title: '', alt: 'Covered parish pavilion and grounds at St. Francis of Assisi and Sta. Quiteria Parish in Baesa, Caloocan City', caption: '' },
  'gallery-02525jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_09': { id: 'gallery-02525jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_09', src: '/images/gallery/02525jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_09.jpg', width: 1200, height: 800, category: 'gallery', title: '', alt: 'Open parish court and compound grounds at St. Francis of Assisi and Sta. Quiteria Parish in Baesa, Caloocan City', caption: '' },
  'gallery-02541jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_02': { id: 'gallery-02541jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_02', src: '/images/gallery/02541jfBarangays_Santa_Quiteria_Baesa_Roads_Church_Caloocan_Cityfvf_02.jpg', width: 1200, height: 800, category: 'gallery', title: '', alt: 'Santa Quiteria Baesa Roads Church Caloocan Cityfvf 02 at St. Francis of Assisi and Sta. Quiteria Parish', caption: '' },
  'gallery-09-dome-belfry': { id: 'gallery-09-dome-belfry', src: '/images/gallery/gallery-09-dome-belfry.jpg', width: 960, height: 720, category: 'gallery', title: '', alt: 'Exterior view of the dome and belfry at St. Francis of Assisi and Sta. Quiteria Parish', caption: '' },
};

export const PUBLIC_GALLERY_MEDIA: ParishMediaItem[] = Object.values(VERIFIED_MEDIA).filter(
  (item) => item.category === 'gallery' && !item.historyArchiveOnly
);

export const HISTORY_ARCHIVE_MEDIA: ParishMediaItem[] = Object.values(VERIFIED_MEDIA).filter(
  (item) => item.category === 'history' || item.historyArchiveOnly === true
);
