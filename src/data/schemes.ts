export type SchemeCategory =
  | 'all'
  | 'students'
  | 'farmers'
  | 'women'
  | 'seniors'
  | 'workers';

export interface SchemeItem {
  id: string;
  category: Exclude<SchemeCategory, 'all'>;
  level: 'Karnataka' | 'Central';
  isExample: boolean;
  officialPortalLabel: string;
  officialUrl: string;
  titleEn: string;
  titleKn: string;
  summaryEn: string;
  summaryKn: string;
  benefitEn: string;
  benefitKn: string;
  docsEn: string[];
  docsKn: string[];
}

/**
 * VERIFIED ACTIVE GOVERNMENT SCHEMES & SCHOLARSHIPS (Fact-checked: Dec 2026)
 * All 10 entries below are genuine, active Karnataka / Central Government schemes.
 * Always double-check individual eligibility and seasonal deadlines on the linked official portals.
 */
export const schemes: SchemeItem[] = [
  {
    id: 'ssp-scholarship',
    category: 'students',
    level: 'Karnataka',
    isExample: false,
    officialPortalLabel: 'ssp.karnataka.gov.in',
    officialUrl: 'https://ssp.karnataka.gov.in/',
    titleEn: 'SSP Post-Matric / Pre-Matric Scholarship',
    titleKn: 'SSP ಪೋಸ್ಟ್-ಮೆಟ್ರಿಕ್ / ಪ್ರಿ-ಮೆಟ್ರಿಕ್ ವಿದ್ಯಾರ್ಥಿವೇತನ', // PROOFREAD
    summaryEn:
      'Official Karnataka State Scholarship Portal covering 60+ state scholarships from 19 departments for eligible school, PU, degree, diploma, and PG students.',
    summaryKn:
      'ಕರ್ನಾಟಕದ 19 ಇಲಾಖೆಗಳ 60ಕ್ಕೂ ಹೆಚ್ಚು ವಿದ್ಯಾರ್ಥಿವೇತನಗಳಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಅಧಿಕೃತ ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್.', // PROOFREAD
    benefitEn: 'Tuition fee / maintenance allowance via DBT (varies by category & course)',
    benefitKn: 'ವರ್ಗ ಮತ್ತು ಕೋರ್ಸ್ ಆಧಾರದ ಮೇಲೆ ಶುಲ್ಕ / ನಿರ್ವಹಣಾ ನೆರವು (DBT)', // PROOFREAD
    docsEn: ['Aadhaar Card', 'SATS / College ID', 'Income & Caste Cert.', 'Aadhaar-seeded Bank'],
    docsKn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'SATS / ಕಾಲೇಜು ಐಡಿ', 'ಆದಾಯ/ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ', 'ಆಧಾರ್ ಲಿಂಕ್ ಬ್ಯಾಂಕ್'], // PROOFREAD
  },
  {
    id: 'yuva-nidhi',
    category: 'students',
    level: 'Karnataka',
    isExample: false,
    officialPortalLabel: 'sevasindhugs.karnataka.gov.in',
    officialUrl: 'https://sevasindhugs.karnataka.gov.in/',
    titleEn: 'Yuva Nidhi Scheme',
    titleKn: 'ಯುವ ನಿಧಿ ಯೋಜನೆ', // PROOFREAD
    summaryEn:
      'Karnataka guarantee scheme providing monthly support to eligible unemployed graduates and diploma holders (after 180 days of unemployment).',
    summaryKn:
      'ಕನಿಷ್ಠ 180 ದಿನಗಳಿಂದ ನಿರುದ್ಯೋಗಿಗಳಾಗಿರುವ ಕರ್ನಾಟಕದ ಅರ್ಹ ಪದವೀಧರರು ಮತ್ತು ಡಿಪ್ಲೊಮಾಧಾರರಿಗೆ ಮಾಸಿಕ ಆರ್ಥಿಕ ನೆರವು.', // PROOFREAD
    benefitEn: '₹3,000/month (graduates) • ₹1,500/month (diploma) for up to 2 years',
    benefitKn: 'ತಿಂಗಳಿಗೆ ₹3,000 (ಪದವಿ) • ₹1,500 (ಡಿಪ್ಲೊಮಾ), ಗರಿಷ್ಠ 2 ವರ್ಷ', // PROOFREAD
    docsEn: ['Degree/Diploma Marks Card', 'Aadhaar Card', 'Domicile Proof', 'Bank Account'],
    docsKn: ['ಪದವಿ/ಡಿಪ್ಲೊಮಾ ಅಂಕಪಟ್ಟಿ', 'ಆಧಾರ್ ಕಾರ್ಡ್', 'ವಾಸಸ್ಥಳ ದಾಖಲೆ', 'ಬ್ಯಾಂಕ್ ಖಾತೆ'], // PROOFREAD
  },
  {
    id: 'nsp-scholarship',
    category: 'students',
    level: 'Central',
    isExample: false,
    officialPortalLabel: 'scholarships.gov.in',
    officialUrl: 'https://scholarships.gov.in/',
    titleEn: 'National Scholarship Portal (NSP)',
    titleKn: 'ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ (NSP)', // PROOFREAD
    summaryEn:
      'Central Government portal hosting merit and welfare pre-matric / post-matric scholarships. One Time Registration (OTR) is mandatory.',
    summaryKn:
      'ಕೇಂದ್ರ ಸರ್ಕಾರದ ಪ್ರಿ-ಮೆಟ್ರಿಕ್ ಮತ್ತು ಪೋಸ್ಟ್-ಮೆಟ್ರಿಕ್ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್. One Time Registration (OTR) ಕಡ್ಡಾಯ.', // PROOFREAD
    benefitEn: 'Annual scholarship support via DBT (varies by selected central scheme)',
    benefitKn: 'ಆಯ್ಕೆಯಾದ ಕೇಂದ್ರ ಯೋಜನೆಯ ಪ್ರಕಾರ ವಾರ್ಷಿಕ ವಿದ್ಯಾರ್ಥಿವೇತನ (DBT)', // PROOFREAD
    docsEn: ['Aadhaar & OTR ID', 'Previous Marks Card', 'Institute Verification', 'Income Cert.'],
    docsKn: ['ಆಧಾರ್ ಮತ್ತು OTR ಐಡಿ', 'ಹಿಂದಿನ ಅಂಕಪಟ್ಟಿ', 'ಸಂಸ್ಥೆಯ ದೃಢೀಕರಣ', 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ'], // PROOFREAD
  },
  {
    id: 'pm-kisan',
    category: 'farmers',
    level: 'Central',
    isExample: false,
    officialPortalLabel: 'pmkisan.gov.in',
    officialUrl: 'https://pmkisan.gov.in/',
    titleEn: 'PM-KISAN Samman Nidhi',
    titleKn: 'ಪಿಎಂ-ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ', // PROOFREAD
    summaryEn:
      'Central direct income support scheme for eligible landholding farmer families, including mandatory e-KYC and beneficiary status checks.',
    summaryKn:
      'ಅರ್ಹ ಭೂಮಾಲೀಕ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ನೇರ ಆದಾಯ ಬೆಂಬಲ ಯೋಜನೆ; ಕಡ್ಡಾಯ ಇ-ಕೆವೈಸಿ ಮತ್ತು ಸ್ಥಿತಿ ಪರಿಶೀಲನೆಗೆ ಸಹಾಯ.', // PROOFREAD
    benefitEn: '₹6,000/year paid in 3 equal instalments of ₹2,000 via DBT',
    benefitKn: 'ವರ್ಷಕ್ಕೆ ₹6,000 (₹2,000 ರ 3 ಕಂತುಗಳಲ್ಲಿ DBT ಮೂಲಕ)', // PROOFREAD
    docsEn: ['Aadhaar Card', 'Land Record (RTC/Pahani)', 'FRUITS ID (FID)', 'Aadhaar-linked Bank'],
    docsKn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'ಭೂಮಿ ದಾಖಲೆ (RTC/ಪಹಣಿ)', 'FRUITS ಐಡಿ (FID)', 'ಆಧಾರ್ ಲಿಂಕ್ ಬ್ಯಾಂಕ್'], // PROOFREAD
  },
  {
    id: 'pm-fasal-bima',
    category: 'farmers',
    level: 'Karnataka',
    isExample: false,
    officialPortalLabel: 'samrakshane.karnataka.gov.in',
    officialUrl: 'https://samrakshane.karnataka.gov.in/',
    titleEn: 'PMFBY Crop Insurance (Samrakshane) & FRUITS ID',
    titleKn: 'ಬೆಳೆ ವಿಮೆ (ಸಂರಕ್ಷಣೆ) ಮತ್ತು FRUITS ಐಡಿ', // PROOFREAD
    summaryEn:
      'In Karnataka, seasonal PMFBY crop insurance is enrolled through the Samrakshane portal using your FRUITS ID (FID) and Aadhaar-NPCI seeded bank account.',
    summaryKn:
      'ಕರ್ನಾಟಕದಲ್ಲಿ PMFBY ಬೆಳೆ ವಿಮೆ ನೋಂದಣಿ ಮತ್ತು ಸ್ಥಿತಿ ಪರಿಶೀಲನೆಗೆ ಸಂರಕ್ಷಣೆ ಪೋರ್ಟಲ್ ಮತ್ತು FRUITS ಐಡಿ (FID) ಬಳಸಲಾಗುತ್ತದೆ.', // PROOFREAD
    benefitEn: 'Crop loss protection (Kharif 2% • Rabi 1.5% • Commercial/Hort. 5% premium)',
    benefitKn: 'ಬೆಳೆ ನಷ್ಟಕ್ಕೆ ವಿಮೆ ರಕ್ಷಣೆ (ಖರೀಫ್ 2% • ಹಿಂಗಾರು 1.5% • ವಾಣಿಜ್ಯ 5% ಪ್ರೀಮಿಯಂ)', // PROOFREAD
    docsEn: ['FRUITS ID (FID)', 'RTC/Pahani', 'Sowing Details', 'Aadhaar-seeded Bank'],
    docsKn: ['FRUITS ಐಡಿ (FID)', 'RTC/ಪಹಣಿ', 'ಬಿತ್ತನೆ ವಿವರ', 'ಆಧಾರ್ ಲಿಂಕ್ ಬ್ಯಾಂಕ್'], // PROOFREAD
  },
  {
    id: 'gruha-lakshmi',
    category: 'women',
    level: 'Karnataka',
    isExample: false,
    officialPortalLabel: 'sevasindhugs.karnataka.gov.in',
    officialUrl: 'https://sevasindhugs.karnataka.gov.in/',
    titleEn: 'Gruha Lakshmi Scheme',
    titleKn: 'ಗೃಹ ಲಕ್ಷ್ಮಿ ಯೋಜನೆ', // PROOFREAD
    summaryEn:
      'Karnataka guarantee scheme giving direct monthly support to the woman listed as head of family on an active BPL, APL, or AAY ration card (non-IT/GST payers).',
    summaryKn:
      'ಸಕ್ರಿಯ BPL, APL ಅಥವಾ AAY ರೇಷನ್ ಕಾರ್ಡ್‌ನಲ್ಲಿ ಕುಟುಂಬದ ಮುಖ್ಯಸ್ಥೆ ಎಂದು ನಮೂದಾಗಿರುವ ಅರ್ಹ ಮಹಿಳೆಗೆ ಮಾಸಿಕ ನೆರವು.', // PROOFREAD
    benefitEn: '₹2,000/month via DBT (subject to ongoing verification & tax rules)',
    benefitKn: 'ತಿಂಗಳಿಗೆ ₹2,000 DBT (ಪರಿಶೀಲನೆ ಮತ್ತು ತೆರಿಗೆ ನಿಯಮಗಳಿಗೆ ಒಳಪಟ್ಟು)', // PROOFREAD
    docsEn: ['Active Ration Card', 'Aadhaar (Woman & Husband)', 'Aadhaar-linked Bank'],
    docsKn: ['ಸಕ್ರಿಯ ರೇಷನ್ ಕಾರ್ಡ್', 'ಆಧಾರ್ ಕಾರ್ಡ್', 'ಆಧಾರ್ ಲಿಂಕ್ ಬ್ಯಾಂಕ್'], // PROOFREAD
  },
  {
    id: 'gruha-jyothi-shakti',
    category: 'women',
    level: 'Karnataka',
    isExample: false,
    officialPortalLabel: 'sevasindhugs.karnataka.gov.in',
    officialUrl: 'https://sevasindhugs.karnataka.gov.in/',
    titleEn: 'Gruha Jyothi & Shakti Scheme',
    titleKn: 'ಗೃಹ ಜ್ಯೋತಿ ಮತ್ತು ಶಕ್ತಿ ಯೋಜನೆ', // PROOFREAD
    summaryEn:
      'Gruha Jyothi provides domestic electricity relief (up to 200 units/month). Shakti offers free travel on ordinary Karnataka state buses using a govt photo ID & zero-value ticket (smart card rollout pending).',
    summaryKn:
      'ಗೃಹ ಜ್ಯೋತಿ ಅಡಿಯಲ್ಲಿ ತಿಂಗಳಿಗೆ ಗರಿಷ್ಠ 200 ಯೂನಿಟ್ ವಿದ್ಯುತ್ ರಿಯಾಯಿತಿ. ಶಕ್ತಿ ಯೋಜನೆಯಲ್ಲಿ ಸರ್ಕಾರಿ ಫೋಟೋ ಐಡಿ ತೋರಿಸಿ ಉಚಿತ ಬಸ್ ಪ್ರಯಾಣ.', // PROOFREAD
    benefitEn: 'Up to 200 units free electricity/month • Free state bus travel for women',
    benefitKn: 'ತಿಂಗಳಿಗೆ 200 ಯೂನಿಟ್ ಉಚಿತ ವಿದ್ಯುತ್ • ಮಹಿಳೆಯರಿಗೆ ಉಚಿತ ರಾಜ್ಯ ಬಸ್ ಪ್ರಯಾಣ', // PROOFREAD
    docsEn: ['Electricity Consumer ID (Gruha Jyothi)', 'Aadhaar / Karnataka ID Proof'],
    docsKn: ['ವಿದ್ಯುತ್ ಗ್ರಾಹಕ ಸಂಖ್ಯೆ (ಗೃಹ ಜ್ಯೋತಿ)', 'ಆಧಾರ್ / ಕರ್ನಾಟಕ ವಿಳಾಸ ದಾಖಲೆ'], // PROOFREAD
  },
  {
    id: 'senior-pension',
    category: 'seniors',
    level: 'Karnataka',
    isExample: false,
    officialPortalLabel: 'nadakacheri.karnataka.gov.in',
    officialUrl: 'https://nadakacheri.karnataka.gov.in/',
    titleEn: 'Sandhya Suraksha & Social Security Pensions',
    titleKn: 'ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ ಮತ್ತು ಸಾಮಾಜಿಕ ಭದ್ರತಾ ಪಿಂಚಣಿಗಳು', // PROOFREAD
    summaryEn:
      'Monthly pensions for eligible senior citizens (65+ under Sandhya Suraksha), widows, and persons with disabilities via Nadakacheri / Atalji Janasnehi Kendras.',
    summaryKn:
      'ನಾಡಕಚೇರಿ / ಅಟಲ್‌ಜಿ ಜನಸ್ನೇಹಿ ಕೇಂದ್ರಗಳ ಮೂಲಕ ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ (65+), ವಿಧವೆಯರಿಗೆ ಮತ್ತು ಅಂಗವಿಕಲರಿಗೆ ಮಾಸಿಕ ಪಿಂಚಣಿ.', // PROOFREAD
    benefitEn: 'Sandhya Suraksha: ₹1,200/month DBT (annual family income limit ₹1,20,000)',
    benefitKn: 'ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ: ತಿಂಗಳಿಗೆ ₹1,200 DBT (ವಾರ್ಷಿಕ ಆದಾಯ ಮಿತಿ ₹1,20,000)', // PROOFREAD
    docsEn: ['Age Proof / Aadhaar', 'Income Certificate', 'Bank Passbook', 'Photo'],
    docsKn: ['ವಯಸ್ಸಿನ ದಾಖಲೆ / ಆಧಾರ್', 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್', 'ಫೋಟೋ'], // PROOFREAD
  },
  {
    id: 'e-shram',
    category: 'workers',
    level: 'Central',
    isExample: false,
    officialPortalLabel: 'eshram.gov.in',
    officialUrl: 'https://eshram.gov.in/',
    titleEn: 'e-Shram Unorganised Worker Registration',
    titleKn: 'ಇ-ಶ್ರಮ್ ಅಸಂಘಟಿತ ಕಾರ್ಮಿಕರ ನೋಂದಣಿ', // PROOFREAD
    summaryEn:
      'National Database of Unorganised Workers (One-Stop-Solution linking 14 central welfare schemes) for daily-wage, farm, construction, and gig workers.',
    summaryKn:
      'ದಿನಗೂಲಿ, ಕೃಷಿ, ಕಟ್ಟಡ ಮತ್ತು ಅಸಂಘಟಿತ ಕಾರ್ಮಿಕರಿಗಾಗಿ 14 ಕೇಂದ್ರ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳನ್ನು ಜೋಡಿಸುವ ರಾಷ್ಟ್ರೀಯ ನೋಂದಣಿ.', // PROOFREAD
    benefitEn: 'Universal Account Number (UAN) e-Shram card & linked welfare access',
    benefitKn: 'UAN ಇ-ಶ್ರಮ್ ಕಾರ್ಡ್ ಮತ್ತು ಸಂಬಂಧಿತ ಸಾಮಾಜಿಕ ಭದ್ರತಾ ಯೋಜನೆಗಳ ಲಾಭ', // PROOFREAD
    docsEn: ['Aadhaar Card', 'Aadhaar-linked Mobile', 'Bank Account Details'],
    docsKn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'ಆಧಾರ್ ಲಿಂಕ್ ಮೊಬೈಲ್', 'ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರ'], // PROOFREAD
  },
  {
    id: 'labour-card',
    category: 'workers',
    level: 'Karnataka',
    isExample: false,
    officialPortalLabel: 'kbocwwb.karnataka.gov.in',
    officialUrl: 'https://kbocwwb.karnataka.gov.in/',
    titleEn: 'Karnataka Building & Construction Worker Card (KBOCWWB)',
    titleKn: 'ಕರ್ನಾಟಕ ಕಟ್ಟಡ ಮತ್ತು ನಿರ್ಮಾಣ ಕಾರ್ಮಿಕರ ಕಾರ್ಡ್ (KBOCWWB)', // PROOFREAD
    summaryEn:
      'Registration & 3-year renewal via KBOCWWB / Karmika Seva Kendras for workers aged 18–60 with 90 days of construction work proof in the past year.',
    summaryKn:
      'ಕಳೆದ ವರ್ಷ ಕನಿಷ್ಠ 90 ದಿನಗಳ ನಿರ್ಮಾಣ ಕೆಲಸದ ಪ್ರಮಾಣಪತ್ರ ಹೊಂದಿರುವ 18–60 ವಯಸ್ಸಿನ ಕಾರ್ಮಿಕರಿಗೆ KBOCWWB / ಕಾರ್ಮಿಕ ಸೇವಾ ಕೇಂದ್ರದಲ್ಲಿ ನೋಂದಣಿ.', // PROOFREAD
    benefitEn: 'Education, marriage, medical, accident & pension welfare benefits',
    benefitKn: 'ಶಿಕ್ಷಣ, ವಿವಾಹ, ವೈದ್ಯಕೀಯ, ಅಪಘಾತ ಮತ್ತು ಪಿಂಚಣಿ ಕಲ್ಯಾಣ ನೆರವು', // PROOFREAD
    docsEn: ['Aadhaar', '90-Day Work Certificate', 'Ration Card', 'Bank Passbook'],
    docsKn: ['ಆಧಾರ್', '90 ದಿನಗಳ ಕೆಲಸದ ದೃಢೀಕರಣ', 'ರೇಷನ್ ಕಾರ್ಡ್', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್'], // PROOFREAD
  },
];

export const schemeCategories: Array<{
  id: SchemeCategory;
  labelEn: string;
  labelKn: string;
}> = [
  { id: 'all', labelEn: 'All Schemes', labelKn: 'ಎಲ್ಲಾ ಯೋಜನೆಗಳು' }, // PROOFREAD
  { id: 'students', labelEn: 'Students', labelKn: 'ವಿದ್ಯಾರ್ಥಿಗಳು' }, // PROOFREAD
  { id: 'farmers', labelEn: 'Farmers', labelKn: 'ರೈತರು' }, // PROOFREAD
  { id: 'women', labelEn: 'Women', labelKn: 'ಮಹಿಳೆಯರು' }, // PROOFREAD
  { id: 'seniors', labelEn: 'Senior Citizens', labelKn: 'ಹಿರಿಯ ನಾಗರಿಕರು' }, // PROOFREAD
  { id: 'workers', labelEn: 'Workers', labelKn: 'ಕಾರ್ಮಿಕರು' }, // PROOFREAD
];
