export const DESKTOP_NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'process', label: 'About' },
  { id: 'practice', label: 'Expertise' },
  { id: 'chambers', label: 'Chambers' },
  { id: 'contact', label: 'Contact' }
];

export const MOBILE_NAV_LINKS = [
  { id: 'm-home', label: '01 — Home' },
  { id: 'm-practice', label: '02 — Practice Areas' },
  { id: 'm-process', label: '03 — Process & Chambers' },
  { id: 'm-testimonials', label: '04 — Client Voices' },
  { id: 'm-contact', label: '05 — Contact' }
];

export const CASE_RECORD_DATA = [
  { year: '2021', pct: 40, rate: '82%' },
  { year: '2022', pct: 64, rate: '85%' },
  { year: '2023', pct: 48, rate: '86%' },
  { year: '2024', pct: 68, rate: '88%' },
  { year: '2025', pct: 79, rate: '89%' },
  { year: '2026', pct: 95, rate: '91%' }
];

export const DOSSIERS = [
  {
    id: 0,
    num: '01',
    label: 'FAMILY & MATRIMONIAL',
    tab: '01 / FAMILY & MATRIMONIAL',
    eyebrow: 'PRACTICE AREA // 01 — DELHI NCR FAMILY COURTS',
    title: 'FAMILY & MATRIMONIAL LAW',
    subtitle: 'Compassionate, confidential representation across Delhi NCR Family Courts since 2009.',
    courtBadge: 'CONFIDENTIALITY GUARANTEED · DELHI NCR FAMILY COURTS',
    matterType: 'Matrimonial',
    closedLines: ['DIVORCE & MATRIMONIAL •', 'CHILD CUSTODY & ALIMONY •', 'DOMESTIC VIOLENCE & MARRIAGE'],
    openText: 'Contested & Mutual Divorce · Domestic Violence · Child Custody · Alimony · Court Marriage Registration — Delhi NCR',
    closedBg: '#38332C',
    accentStyle: 'clip',
    scopes: [
      {
        num: '01',
        name: 'Contested & Mutual Divorce',
        desc: 'Comprehensive legal counsel on contested & mutual consent divorce, judicial separation, annulment, and marital asset division across Delhi NCR Family Courts.',
        tags: ['Mutual & Contested Petitions', 'High Court Appeal', 'Alimony & Asset Partition']
      },
      {
        num: '02',
        name: 'Child Custody & Guardianship',
        desc: 'Compassionate yet firm advocacy safeguarding child welfare, permanent custody, joint parenting plans, and court-ordered visitation rights.',
        tags: ['Guardians & Wards Act', 'Interim Visitation', 'Welfare Advocacy']
      },
      {
        num: '03',
        name: 'Domestic Violence Protection',
        desc: 'Dedicated legal protection and defense under the Protection of Women from Domestic Violence Act (PWDVA) and Section 498A proceedings.',
        tags: ['Protection Orders', 'Residence Rights', '498A Quashing & Defense']
      },
      {
        num: '04',
        name: 'Alimony, Maintenance & Court Marriage',
        desc: 'Fair permanent/interim maintenance settlements, Arya Samaj marriage legal support, and hassle-free Court Marriage Registration in Delhi NCR.',
        tags: ['Interim & Permanent Alimony', 'Court Marriage Registration', 'Special Marriage Act']
      }
    ],
    steps: ['Initial Evaluation', 'Petition Filing', 'Mediation', 'Court Hearings', 'Final Orders']
  },
  {
    id: 1,
    num: '02',
    label: 'SUPREME COURT & WRITS',
    tab: '02 / SUPREME COURT & WRITS',
    eyebrow: 'PRACTICE AREA // 02 — SUPREME COURT & DELHI HIGH COURT',
    title: 'SUPREME COURT & WRITS',
    subtitle: 'High-stakes constitutional, civil, criminal appellate advocacy & tribunal representation since 2009.',
    courtBadge: 'CONFIDENTIALITY GUARANTEED · SUPREME COURT & DELHI HC',
    matterType: 'Supreme Court',
    closedLines: ['SUPREME COURT OF INDIA •', 'DELHI HIGH COURT •', 'C.A.T. & DRT TRIBUNALS'],
    openText: 'Supreme Court Appeals & SLPs · Delhi High Court Writs · C.A.T. Service Matters · Debt Recovery Tribunal (DRT)',
    closedBg: '#3A352E',
    accentStyle: 'clip',
    scopes: [
      {
        num: '01',
        name: 'Supreme Court SLPs & Appeals',
        desc: 'Precision drafting and oral advocacy for Special Leave Petitions (Article 136), Transfer Petitions, Review Petitions, and civil/criminal appeals.',
        tags: ['Article 136 SLP', 'Transfer Petitions', 'Constitutional Writs']
      },
      {
        num: '02',
        name: 'Delhi High Court Writ Jurisdiction',
        desc: 'Strong representation under Articles 226 & 227 for constitutional rights, stay orders, regular first appeals, and commercial appellate disputes.',
        tags: ['Article 226 / 227 Writs', 'Interim Stay Relief', 'Appellate Litigation']
      },
      {
        num: '03',
        name: 'C.A.T. Services Matters',
        desc: 'Specialized representation before the Central Administrative Tribunal for government employee service disputes, promotions, and disciplinary appeals.',
        tags: ['Central Administrative Tribunal', 'Service Disputes', 'Departmental Appeals']
      },
      {
        num: '04',
        name: 'Debt Recovery Tribunal (DRT)',
        desc: 'Strategic representation for financial institutions, borrowers, and individuals in SARFAESI, NPA recovery, and debt restructuring disputes.',
        tags: ['DRT & DRAT Appeals', 'SARFAESI Defense', 'Financial Claims']
      }
    ],
    steps: ['Case Evaluation', 'Petition Drafting', 'Registry Filing', 'Bench Hearings', 'Judgment Execution']
  },
  {
    id: 2,
    num: '03',
    label: 'CRIMINAL & BAIL MATTERS',
    tab: '03 / CRIMINAL & BAIL MATTERS',
    eyebrow: 'PRACTICE AREA // 03 — DELHI CRIMINAL & SESSIONS COURTS',
    title: 'CRIMINAL & BAIL MATTERS',
    subtitle: 'Fierce criminal defense, urgent bail relief, cheque bounce & cyber law advocacy across Delhi NCR.',
    courtBadge: 'CONFIDENTIALITY GUARANTEED · SESSIONS & HIGH COURTS',
    matterType: 'Criminal & Bail',
    closedLines: ['CRIMINAL DEFENSE •', 'BAIL & CHEQUE BOUNCE •', 'CYBER LAW CASES'],
    openText: 'Criminal Defense · Bail Matters · Cheque Bounce (NI Act) · Cybercrime, Data Theft & Online Fraud — Delhi Courts',
    closedBg: '#505252',
    accentStyle: 'notches',
    scopes: [
      {
        num: '01',
        name: 'Anticipatory & Regular Bail',
        desc: 'Rapid filing and persuasive arguments for urgent Anticipatory Bail, Regular Bail, and Interim Protection before Sessions Courts and Delhi High Court.',
        tags: ['Anticipatory Bail', 'Regular Bail', 'Urgent Listing']
      },
      {
        num: '02',
        name: 'Criminal Trial & FIR Quashing',
        desc: 'Thorough evidence scrutiny, cross-examination, discharge applications, and High Court FIR quashing petitions protecting client liberty.',
        tags: ['Sessions Trial Defense', 'FIR Quashing', 'Criminal Appeals']
      },
      {
        num: '03',
        name: 'Cheque Bounce (NI Act Sec. 138)',
        desc: 'Swift statutory legal notices, criminal complaints, and strategic defense in dishonoured cheque recovery proceedings.',
        tags: ['Section 138 NI Act', 'Statutory Notices', 'Fast-Track Settlement']
      },
      {
        num: '04',
        name: 'Cyber Law & Online Fraud Defense',
        desc: 'Specialized counsel for cybercrime, data theft, financial phishing, digital defamation, and IT Act compliance & defense.',
        tags: ['IT Act Defense', 'Online Fraud Recovery', 'Digital Rights']
      }
    ],
    steps: ['Urgent Intake', 'FIR & Evidence Audit', 'Bail / Quash Filing', 'Trial Defense', 'Acquittal / Closure']
  },
  {
    id: 3,
    num: '04',
    label: 'CORPORATE, CIVIL & RERA',
    tab: '04 / CORPORATE, CIVIL & RERA',
    eyebrow: 'PRACTICE AREA // 04 — CORPORATE, PROPERTY & RERA TRIBUNALS',
    title: 'CORPORATE, CIVIL & RERA',
    subtitle: 'Strategic business compliance, real estate RERA disputes, property suits & legal documentation since 2009.',
    courtBadge: 'CONFIDENTIALITY GUARANTEED · CORPORATE & RERA',
    matterType: 'Property & RERA',
    closedLines: ['CORPORATE & IBC 2016 •', 'PROPERTY & RERA MATTERS •', 'CONSUMER & DOCUMENTATION'],
    openText: 'Corporate Compliance & Litigation · Property & Civil Suits · RERA Delays & Refunds · Consumer Disputes · Legal Documentation',
    closedBg: '#322D25',
    accentStyle: 'clip',
    scopes: [
      {
        num: '01',
        name: 'Corporate & Business Law',
        desc: 'End-to-end legal support for startups, SMEs, and enterprises covering IBC 2016, Competition Act, IP protection, and HR employment compliance.',
        tags: ['IBC 2016 & NCLT', 'IP & Contracts', 'Corporate Compliance']
      },
      {
        num: '02',
        name: 'RERA Real Estate Disputes',
        desc: 'Filing complaints and appeals before RERA authorities for project delays, builder defaults, delay penalties, possession, and full refunds.',
        tags: ['Delay Possession', 'Builder Refund Claims', 'RERA Appeals']
      },
      {
        num: '03',
        name: 'Civil, Property & Consumer Suits',
        desc: 'Property title due diligence, partition suits, injunctions, contract recovery, and consumer forum claims for service deficiencies.',
        tags: ['Partition & Title Suits', 'Injunction Relief', 'Consumer Disputes']
      },
      {
        num: '04',
        name: 'Legal Documentation & Drafting',
        desc: 'Accurate drafting, vetting, and notarization of sale deeds, commercial agreements, wills, power of attorney, and compliance paperwork.',
        tags: ['Sale Deeds & Wills', 'Contract Vetting', 'Notarization Support']
      }
    ],
    steps: ['Legal Audit', 'Notice & Drafting', 'Tribunal Filing', 'Negotiation / Trial', 'Decree & Compliance']
  }
];

export const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Consultation with Confidentiality',
    desc: 'We discuss your case and consult you with the latest laws ensuring your privacy and confidentiality as our pivotal aspect.'
  },
  {
    num: '02',
    title: 'Case Evaluation and Strategy Making',
    desc: 'Our team analyzes your case from every corner and customizes a tailored strategy to maximize success.'
  },
  {
    num: '03',
    title: 'Time Bound Strong Representation',
    desc: 'We vehemently advocate for your rights and provide well-timed services without any delay, making timed services our main essence.'
  },
  {
    num: '04',
    title: 'Resolution & Support',
    desc: 'We achieve the best outcome and provide ongoing assistance throughout the legal journey and thereafter.'
  }
];

export const CHAMBERS = {
  sc: {
    key: 'sc',
    title: 'ACTIVE PIN // CHAMBER 23 — SUPREME COURT OF INDIA',
    meta: '23, Lawyers Chamber, Supreme Court of India, New Delhi-110001 · 9:00 AM – 6:00 PM',
    selectVal: 'Chamber 23 — Supreme Court of India',
    pinLabel: 'Chamber 23 Supreme Court',
    badgeLabel: 'Chamber 23 — Supreme Court of India',
    mobileLabel: 'Chamber 23 — Supreme Court',
    pinPos: 'left-[42%] top-[41%]',
    labelPos: 'left-[14%] top-[29%]'
  },
  thc: {
    key: 'thc',
    title: 'ACTIVE PIN // CHAMBER 189 — TIS HAZARI COURT',
    meta: 'Chamber No. 189, Tis Hazari Court, Delhi-110054 · 9:00 AM – 6:00 PM',
    selectVal: 'Chamber 189 — Tis Hazari Court',
    pinLabel: 'Chamber 189 Tis Hazari',
    badgeLabel: 'Chamber 189 — Tis Hazari Court',
    mobileLabel: 'Chamber 189 — Tis Hazari',
    pinPos: 'left-[57%] top-[49%]',
    labelPos: 'right-[7%] top-[40%]'
  },
  kkd: {
    key: 'kkd',
    title: 'ACTIVE PIN // CHAMBER G-401 — KARKARDOOMA COURT',
    meta: 'G-401 Lawyers Chamber, Karkardooma Court, Delhi-110032 · 9:00 AM – 6:00 PM',
    selectVal: 'Chamber G-401 — Karkardooma Court',
    pinLabel: 'Chamber G-401 Karkardooma',
    badgeLabel: 'Chamber G-401 — Karkardooma Court',
    mobileLabel: 'Chamber G-401 — Karkardooma',
    pinPos: 'left-[44%] top-[66%]',
    labelPos: 'left-[10%] top-[57%]'
  },
  pv: {
    key: 'pv',
    title: 'ACTIVE PIN // HEAD OFFICE — PREET VIHAR, DELHI',
    meta: '201-202, Sincere Tower, 2nd Floor, Commercial Complex, Preet Vihar, Near Petrol Pump, Delhi-110092',
    selectVal: 'Head Office — Preet Vihar, Delhi',
    pinLabel: 'Head Office Preet Vihar',
    badgeLabel: 'Head Office — Preet Vihar, Delhi',
    mobileLabel: 'Head Office — Preet Vihar',
    pinPos: 'left-[69%] top-[64%]',
    labelPos: 'right-[10%] top-[71%]'
  }
};

export const ARCHIVE_STORIES = [
  {
    tag: '01 // DIVORCE & FAMILY LAW — ANKITA SINGH',
    quote:
      '"When a divorce starts it can get very overwhelming and painful to understand process and paperwork. However, I went to the right person and right firm. Mrs. Sandhya guided me well and hand held the process proactively. All the paperwork and guidance was taken care of in an organised manner. All her associates are well trained as well."'
  },
  {
    tag: '02 // LITIGATION — VIVEK RAJORIA',
    quote:
      '"You would be so lucky to have Advocate Sandhya mam represent you, incredibly amazing and professional team with top notch expertise in all matters. Team Sandhya Gupta is worth every single penny I paid them to finalize my high contentious divorce case. Much recommended law firm."'
  },
  {
    tag: '03 // LEGAL RESOLUTION — DEVANAND KASHYAP',
    quote:
      '"When I went to Sandhya Gupta & Associates, I knew nobody, all members were stranger to me but environment of law firm was very amicable and sociable. I explained my problems to Sandhya ma\'am without hesitation. She heard my problems carefully and gave me the right solution. Today I am happy because of Sandhya ma\'am and her law expert team."'
  }
];

export const DESKTOP_BOOKING_CHAMBERS = [
  'Preet Vihar HQ',
  'Supreme Court · Ch. 23',
  'Tis Hazari · Ch. 189',
  'Karkardooma · G-401'
];

export const DESKTOP_MATTER_TYPES = [
  'Matrimonial',
  'Supreme Court',
  'Criminal & Bail',
  'Property & RERA',
  'Corporate'
];

export const DESKTOP_TIME_SLOTS = ['10:30 AM', '12:00 PM', '03:00 PM', '05:00 PM'];

export const MOBILE_MATTER_TYPES = ['Matrimonial', 'Criminal', 'Property', 'Supreme Court'];

export const MOBILE_CHAMBERS = [
  'Preet Vihar HQ',
  'Supreme Court Ch. 23',
  'Tis Hazari Ch. 189',
  'Karkardooma G-401'
];

export const MOBILE_TIME_SLOTS = ['Today, 4:30 PM', 'Tomorrow, 10:00 AM', 'Tomorrow, 11:30 AM'];
