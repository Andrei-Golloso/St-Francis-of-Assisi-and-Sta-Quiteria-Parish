export interface ClergyMember {
  name: string;
  role: string;
  congregation: string;
}

export interface TimelineMilestone {
  dateLabel: string;
  title: string;
  description: string;
  mediaId?:
    | 'history-consecration-plaque'
    | 'history-past-pastors'
    | 'history-pilgrim-decree'
    | 'about-church-facade';
}

export interface SacramentGuide {
  id: string;
  title: string;
  scheduleSummary: string;
  leadTime: string;
  requirements: string[];
  notes: string;
}

export interface MinistryGroup {
  name: string;
  cluster: 'Liturgical' | 'Formation & Catechesis' | 'Social Action & Family' | 'Youth & Devotional';
  description: string;
  meetingSchedule: string;
}

export const PARISH_INFO = {
  officialName: 'St. Francis of Assisi and Sta. Quiteria Parish',
  shortName: 'SFASQ Parish',
  diocese: 'Diocese of Kalookan',
  vicariate: 'Vicariate of the Sacred Heart of Jesus',
  address: '28 Tullahan Road corner Baesa Road, Brgy. 162, Sta. Quiteria / Baesa, Caloocan City, 1402 Metro Manila',
  establishedDate: 'September 11, 1979',
  consecratedDate: 'May 10, 1981',
  landline: '(02) 8984-3063',
  mobile: '0917 631 5538',
  emails: [
    'staquiteriaandstfrancisofasisi@dioceseofkalookan.ph',
    'st.francis.sta.quiteria@gmail.com',
  ],
  facebookUrl: 'https://www.facebook.com/SFASQ',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=St.+Francis+of+Assisi+and+Sta.+Quiteria+Parish+28+Tullahan+Road+Baesa+Caloocan+City',
  officeHours: [
    { days: 'Tuesday – Friday', hours: '8:00 AM – 11:30 AM & 2:00 PM – 5:30 PM' },
    { days: 'Saturday', hours: '8:00 AM – 11:30 AM & 2:00 PM – 5:30 PM' },
    { days: 'Sunday', hours: '7:00 AM – 11:30 AM & 2:00 PM – 5:30 PM' },
    { days: 'Monday', hours: 'Closed (Monday 6:00 AM Mass is celebrated; call parish mobile for emergency sick calls)' },
  ],
  confessionNote:
    'Confessions are arranged by appointment through the Parish Office (Tuesday to Sunday) or immediately before/after scheduled Masses when a priest is available.',
} as const;

export const CLERGY_ROSTER: ClergyMember[] = [
  {
    name: 'Rev. Fr. Ramel A. Tapales, MSC',
    role: 'Parish Priest',
    congregation: 'Missionaries of the Sacred Heart (MSC)',
  },
  {
    name: 'Rev. Fr. Richie Y. Estrada, MSC',
    role: 'Parochial Vicar',
    congregation: 'Missionaries of the Sacred Heart (MSC)',
  },
];

export const HISTORY_TIMELINE: TimelineMilestone[] = [
  {
    dateLabel: '1977 – 1978',
    title: 'Grassroots Chapel Devotion Along Tullahan River',
    description:
      'Early Basic Ecclesial Communities in Baesa and Sta. Quiteria gathered around neighborhood chapels devoted to Sta. Quiteria, Virgin and Martyr, laid out through the pastoral vision of Missionaries of the Sacred Heart (MSC) pioneers.',
    mediaId: 'about-church-facade',
  },
  {
    dateLabel: 'September 11, 1979',
    title: 'Canonical Establishment as a Parish',
    description:
      'Erected as St. Francis of Assisi and Sta. Quiteria Parish, uniting devotion to the Poverello of Assisi with the longstanding local veneration of Sta. Quiteria under the pastoral care of the Missionaries of the Sacred Heart.',
  },
  {
    dateLabel: 'May 10, 1981',
    title: 'Solemn Consecration of the Parish Church',
    description:
      'Solemnly consecrated by His Eminence Jaime Cardinal Sin, D.D., Archbishop of Manila, during the pastoral leadership of Fr. Antonio Gabrielli Pelletierre, OFM Conv. and the early MSC-led community.',
    mediaId: 'history-consecration-plaque',
  },
  {
    dateLabel: 'June 15, 1984 – Present',
    title: 'Missionaries of the Sacred Heart (MSC) Stewardship',
    description:
      'Generations of MSC parish priests—including Fr. Rudy Abao, MSC, Fr. George B. Alfonso, MSC, Fr. Lauro C. Mozo, MSC, and today Rev. Fr. Ramel A. Tapales, MSC—shepherded the parish and its twenty surrounding chapels.',
    mediaId: 'history-past-pastors',
  },
  {
    dateLabel: '2016',
    title: 'Jubilee of Mercy Pilgrim Church Declaration',
    description:
      'Designated by Bishop Pablo Virgilio S. David, D.D. of the Diocese of Kalookan as an official Pilgrim Church for the Extraordinary Jubilee of Mercy, opening the Porta Sancta to faithful across northern Metro Manila.',
    mediaId: 'history-pilgrim-decree',
  },
  {
    dateLabel: 'September 8, 2017 – Today',
    title: 'Vicariate of the Sacred Heart & Living Devotion',
    description:
      'Reorganized within the Vicariate of the Sacred Heart of Jesus of the Diocese of Kalookan, sustaining daily Eucharist, Basic Ecclesial Communities, and the annual May 22 and October 4 patronal fiestas.',
  },
];

export const SACRAMENT_GUIDES: SacramentGuide[] = [
  {
    id: 'baptism',
    title: 'Sacrament of Baptism (Binyag)',
    scheduleSummary: 'Sundays after the 9:30 AM Mass (or private schedule upon office approval)',
    leadTime: 'Register at least 2 weeks before the preferred Sunday',
    requirements: [
      'PSA or Local Civil Registrar Birth Certificate of the child (photocopy)',
      'Parents’ Catholic Marriage Certificate (if married in the Church)',
      'Names and addresses of Catholic Godparents (Ninong and Ninang, at least 16 years old and confirmed)',
      'Attendance at the Pre-Baptismal Seminar (Parents and Godparents)',
    ],
    notes: 'Visit the Parish Office Tuesday to Sunday during office hours to reserve a date.',
  },
  {
    id: 'confirmation',
    title: 'Sacrament of Confirmation (Kumpil)',
    scheduleSummary: 'Scheduled annually with the Diocese of Kalookan Bishop or Vicar Forane',
    leadTime: 'Enroll during Parish Catechetical registration (1–2 months prior)',
    requirements: [
      'Recent Baptismal Certificate with notation "For Confirmation Purposes"',
      'PSA Birth Certificate copy',
      'One confirmed, practicing Catholic Sponsor (Ninong or Ninang)',
      'Completion of Parish Confirmation Catechesis and Retreat/Recollection',
    ],
    notes: 'Adult candidates preparing for Matrimony may inquire at the Parish Office for special diocesan schedules.',
  },
  {
    id: 'matrimony',
    title: 'Sacrament of Holy Matrimony (Kasal)',
    scheduleSummary: 'Tuesday to Saturday (morning or afternoon slots subject to parish liturgical calendar)',
    leadTime: 'Apply at least 3 to 6 months before the wedding date',
    requirements: [
      'Newly issued Baptismal and Confirmation Certificates ("For Marriage Purposes", valid within 6 months)',
      'PSA Birth Certificates and CENOMAR (Certificate of No Marriage) for both bride and groom',
      'Marriage License from the Local Civil Registrar (or Civil Marriage Contract if already civilly married)',
      'Canonical Interview with the Parish Priest, Publication of Marriage Banns (3 consecutive Sundays), and Pre-Cana Seminar',
    ],
    notes: 'If either party resides outside Sta. Quiteria / Baesa, a Permission (Licentia) from their home parish is required.',
  },
  {
    id: 'confession',
    title: 'Sacrament of Reconciliation (Kumpisal)',
    scheduleSummary: 'By appointment through the Parish Office (Tuesday – Sunday)',
    leadTime: 'Schedule ahead via landline (02) 8984-3063 or in person at the office',
    requirements: [
      'Examination of conscience prior to meeting the priest',
      'Contrition and firm purpose of amendment',
    ],
    notes: 'Additional communal penance schedules are announced during Advent, Lent, and prior to the May 22 and October 4 fiestas.',
  },
  {
    id: 'anointing-funeral',
    title: 'Anointing of the Sick & Funeral Blessings',
    scheduleSummary: 'Immediate pastoral response for urgent sick calls; Funeral Masses scheduled Tuesday – Sunday',
    leadTime: 'Contact the Parish Office or emergency mobile 0917 631 5538 immediately',
    requirements: [
      'For Sick Calls: Patient’s name, exact address/landmark in Baesa or Sta. Quiteria, and contact number',
      'For Funeral Mass / Blessing: Death Certificate copy and coordination with the Parish Office before finalizing cemetery timing',
    ],
    notes: 'Never delay calling for Anointing of the Sick until the final moments; the sacrament brings strength and peace.',
  },
];

export const PARISH_MINISTRIES: MinistryGroup[] = [
  {
    name: 'Ministry of Lectors and Commentators (MLEC)',
    cluster: 'Liturgical',
    description: 'Proclaims the Word of God and leads the Prayers of the Faithful across all Sunday and weekday Masses.',
    meetingSchedule: 'Every 1st Saturday after the 6:00 PM Anticipated Mass',
  },
  {
    name: 'Extraordinary Ministers of Holy Communion (EMHC)',
    cluster: 'Liturgical',
    description: 'Assists the priests in distributing Holy Communion at Mass and bringing the Eucharist to homebound sick parishioners.',
    meetingSchedule: 'Every 2nd Sunday at 11:00 AM (Parish Hall)',
  },
  {
    name: 'Ministry of Altar Servers (Knights of the Altar)',
    cluster: 'Liturgical',
    description: 'Young men and boys serving faithfully at the sanctuary altar during weekday, Sunday, and solemn fiesta liturgies.',
    meetingSchedule: 'Saturdays, 2:00 PM at the Main Church',
  },
  {
    name: 'Sacred Music & Parish Choirs Ministry',
    cluster: 'Liturgical',
    description: 'Leads congregational singing across the six Sunday Masses (including the 7:00 PM English Mass) and novena celebrations.',
    meetingSchedule: 'Individual choir rehearsals per assigned Sunday Mass',
  },
  {
    name: 'Parish Catechetical Ministry',
    cluster: 'Formation & Catechesis',
    description: 'Prepares public school children, youth, and adults for First Holy Communion, Confirmation, and Christian initiation.',
    meetingSchedule: 'Saturdays, 9:00 AM – 11:30 AM',
  },
  {
    name: 'Basic Ecclesial Communities (BEC / Munting Sambayanang Kristiyano)',
    cluster: 'Formation & Catechesis',
    description: 'Unites families across 20 neighborhood chapels for weekly Gospel sharing (Biblia at Buhay) and pastoral solidarity.',
    meetingSchedule: 'Weekly neighborhood block sessions across 20 chapels',
  },
  {
    name: 'Parish Social Action & Caritas Ministry',
    cluster: 'Social Action & Family',
    description: 'Coordinates relief drives, feeding outreach, medical missions, and disaster response along the Tullahan River communities.',
    meetingSchedule: 'Every 3rd Saturday, 3:00 PM',
  },
  {
    name: 'Cofradia de Sta. Quiteria & Franciscan Devotees',
    cluster: 'Youth & Devotional',
    description: 'Cares for the venerated image of Sta. Quiteria and her 40+ traditional vestments, organizing the May 22 and October 4 fiestas.',
    meetingSchedule: 'Every 22nd of the month (Devotional Mass & Novena)',
  },
];

export const CHAPEL_COMMUNITIES: string[] = [
  'Our Lady of the Sacred Heart Mission Station (Baesa)',
  'San Isidro Labrador Chapel — Tullahan Area',
  'Sta. Cruz Chapel — Baesa Road',
  'Sto. Niño Chapel — Libis Baesa',
  'Our Lady of Fatima Chapel — Sta. Quiteria',
  'Sacred Heart of Jesus Chapel — Sitio Militar',
  'Immaculate Conception Chapel — Mendez Road',
  'St. Joseph the Worker Chapel — Quirino Highway Border',
  'Our Lady of Lourdes Chapel — P. Jacinto',
  'San Roque Chapel — Reparo Border',
  'San Lorenzo Ruiz Chapel — Cadena de Amor',
  'Our Lady of Perpetual Help Chapel — Sampaguita',
  'St. Jude Thaddeus Chapel — T. Sora Extension',
  'Sta. Rita de Cascia Chapel — Howmart Road',
  'San Vicente Ferrer Chapel — Camachile Area',
  'San Antonio de Padua Chapel — Oliveros',
  'Our Lady of Guadalupe Chapel — Tandang Sora North',
  'Sto. Rosario Chapel — Villa Sabina',
  'Christ the King Chapel — Jordan Plains Border',
  'San Pedro Calungsod Chapel — Youth & New Subdivisions',
];
