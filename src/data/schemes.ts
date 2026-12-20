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
 * SINGLE EDITABLE SCHEMES & SCHOLARSHIPS LIST
 * IMPORTANT: All entries below are EXAMPLE summaries only.
 * Always verify eligibility, amounts, and deadlines from official portals
 * before finalizing applications or advising citizens.
 */
export const schemes: SchemeItem[] = [
  {
    id: 'ssp-scholarship',
    category: 'students',
    level: 'Karnataka',
    isExample: true,
    titleEn: 'SSP Post-Matric / Pre-Matric Scholarship',
    titleKn: 'SSP ಪೋಸ್ಟ್-ಮೆಟ್ರಿಕ್ / ಪ್ರಿ-ಮೆಟ್ರಿಕ್ ವಿದ್ಯಾರ್ಥಿವೇತನ', // PROOFREAD
    summaryEn:
      'State Scholarship Portal support for eligible school, PU, degree, diploma, and postgraduate students in Karnataka.',
    summaryKn:
      'ಕರ್ನಾಟಕದ ಅರ್ಹ ಶಾಲಾ, ಪಿಯುಸಿ, ಪದವಿ, ಡಿಪ್ಲೊಮಾ ಮತ್ತು ಸ್ನಾತಕೋತ್ತರ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ ಸಹಾಯ.', // PROOFREAD
    benefitEn: 'Tuition fee / maintenance support (as per category & official rules)',
    benefitKn: 'ಶುಲ್ಕ / ನಿರ್ವಹಣಾ ಸಹಾಯ (ವರ್ಗ ಮತ್ತು ಸರ್ಕಾರಿ ನಿಯಮಗಳ ಪ್ರಕಾರ)', // PROOFREAD
    docsEn: ['Aadhaar Card', 'SATS / College ID', 'Income & Caste Cert.', 'Bank Passbook'],
    docsKn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'SATS / ಕಾಲೇಜು ಐಡಿ', 'ಆದಾಯ/ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್'], // PROOFREAD
  },
  {
    id: 'yuva-nidhi',
    category: 'students',
    level: 'Karnataka',
    isExample: true,
    titleEn: 'Yuva Nidhi Scheme',
    titleKn: 'ಯುವ ನಿಧಿ ಯೋಜನೆ', // PROOFREAD
    summaryEn:
      'Financial assistance program for eligible unemployed graduates and diploma holders who are permanent residents of Karnataka.',
    summaryKn:
      'ಕರ್ನಾಟಕದ ಅರ್ಹ ನಿರುದ್ಯೋಗಿ ಪದವೀಧರರು ಮತ್ತು ಡಿಪ್ಲೊಮಾಧಾರರಿಗೆ ಮಾಸಿಕ ಆರ್ಥಿಕ ನೆರವು ನೀಡುವ ಯೋಜನೆ.', // PROOFREAD
    benefitEn: 'Monthly stipend example: ₹3,000 (graduates) / ₹1,500 (diploma)',
    benefitKn: 'ಮಾಸಿಕ ನೆರವು ಉದಾಹರಣೆ: ₹3,000 (ಪದವಿ) / ₹1,500 (ಡಿಪ್ಲೊಮಾ)', // PROOFREAD
    docsEn: ['Degree/Diploma Marks Card', 'Aadhaar', 'Domicile Proof', 'Bank Account'],
    docsKn: ['ಪದವಿ/ಡಿಪ್ಲೊಮಾ ಅಂಕಪಟ್ಟಿ', 'ಆಧಾರ್', 'ವಾಸಸ್ಥಳ ದಾಖಲೆ', 'ಬ್ಯಾಂಕ್ ಖಾತೆ'], // PROOFREAD
  },
  {
    id: 'nsp-scholarship',
    category: 'students',
    level: 'Central',
    isExample: true,
    titleEn: 'National Scholarship Portal (NSP)',
    titleKn: 'ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ (NSP)', // PROOFREAD
    summaryEn:
      'Central portal hosting multiple pre-matric, post-matric, and merit-cum-means scholarships for eligible students.',
    summaryKn:
      'ಅರ್ಹ ವಿದ್ಯಾರ್ಥಿಗಳಿಗಾಗಿ ವಿವಿಧ ಕೇಂದ್ರ ಸರ್ಕಾರಿ ಪ್ರಿ-ಮೆಟ್ರಿಕ್ ಮತ್ತು ಪೋಸ್ಟ್-ಮೆಟ್ರಿಕ್ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳ ಪೋರ್ಟಲ್.', // PROOFREAD
    benefitEn: 'Annual scholarship support based on selected scheme',
    benefitKn: 'ಆಯ್ಕೆಯಾದ ಯೋಜನೆಯ ಪ್ರಕಾರ ವಾರ್ಷಿಕ ವಿದ್ಯಾರ್ಥಿವೇತನ', // PROOFREAD
    docsEn: ['Aadhaar', 'Previous Marks Card', 'Institution Verification', 'Income Cert.'],
    docsKn: ['ಆಧಾರ್', 'ಹಿಂದಿನ ಅಂಕಪಟ್ಟಿ', 'ಸಂಸ್ಥೆಯ ದೃಢೀಕರಣ', 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ'], // PROOFREAD
  },
  {
    id: 'pm-kisan',
    category: 'farmers',
    level: 'Central',
    isExample: true,
    titleEn: 'PM-KISAN Samman Nidhi',
    titleKn: 'ಪಿಎಂ-ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ', // PROOFREAD
    summaryEn:
      'Direct income support program for eligible landholding farmer families, including e-KYC and status check help.',
    summaryKn:
      'ಅರ್ಹ ಕೃಷಿಕ ಕುಟುಂಬಗಳಿಗೆ ನೇರ ಆದಾಯ ಬೆಂಬಲ ಯೋಜನೆ; ಇ-ಕೆವೈಸಿ ಮತ್ತು ಸ್ಥಿತಿ ಪರಿಶೀಲನೆಗೆ ಸಹಾಯ.', // PROOFREAD
    benefitEn: 'Example: ₹6,000/year in instalments (subject to official rules)',
    benefitKn: 'ಉದಾಹರಣೆ: ವರ್ಷಕ್ಕೆ ₹6,000 ಕಂತುಗಳಲ್ಲಿ (ನಿಯಮಗಳಿಗೆ ಒಳಪಟ್ಟು)', // PROOFREAD
    docsEn: ['Aadhaar Card', 'Land Record (RTC/Pahani)', 'Aadhaar-linked Bank'],
    docsKn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'ಭೂಮಿ ದಾಖಲೆ (RTC/ಪಹಣಿ)', 'ಆಧಾರ್ ಲಿಂಕ್ ಬ್ಯಾಂಕ್'], // PROOFREAD
  },
  {
    id: 'pm-fasal-bima',
    category: 'farmers',
    level: 'Central',
    isExample: true,
    titleEn: 'Crop Insurance & Farmer Portal Help',
    titleKn: 'ಬೆಳೆ ವಿಮೆ ಮತ್ತು ರೈತ ಪೋರ್ಟಲ್ ಸಹಾಯ', // PROOFREAD
    summaryEn:
      'Guidance for seasonal crop insurance registration (PMFBY), FRUITS ID updates, and checking claim status.',
    summaryKn:
      'ಹಂಗಾಮು ಬೆಳೆ ವಿಮೆ ನೋಂದಣಿ (PMFBY), FRUITS ಐಡಿ ನವೀಕರಣ ಮತ್ತು ಅರ್ಜಿ ಸ್ಥಿತಿ ಪರಿಶೀಲನೆಗೆ ಸಹಾಯ.', // PROOFREAD
    benefitEn: 'Crop loss protection during notified seasons',
    benefitKn: 'ಅಧಿಸೂಚಿತ ಹಂಗಾಮುಗಳಲ್ಲಿ ಬೆಳೆ ನಷ್ಟಕ್ಕೆ ರಕ್ಷಣೆ', // PROOFREAD
    docsEn: ['RTC/Pahani', 'Sowing Certificate', 'Bank Passbook', 'Aadhaar'],
    docsKn: ['RTC/ಪಹಣಿ', 'ಬಿತ್ತನೆ ದೃಢೀಕರಣ', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್', 'ಆಧಾರ್'], // PROOFREAD
  },
  {
    id: 'gruha-lakshmi',
    category: 'women',
    level: 'Karnataka',
    isExample: true,
    titleEn: 'Gruha Lakshmi Scheme',
    titleKn: 'ಗೃಹ ಲಕ್ಷ್ಮಿ ಯೋಜನೆ', // PROOFREAD
    summaryEn:
      'Karnataka guarantee program offering direct financial support to eligible women heads of households.',
    summaryKn:
      'ಕುಟುಂಬದ ಅರ್ಹ ಮಹಿಳಾ ಮುಖ್ಯಸ್ಥರಿಗೆ ನೇರ ಆರ್ಥಿಕ ನೆರವು ನೀಡುವ ಕರ್ನಾಟಕದ ಗ್ಯಾರಂಟಿ ಯೋಜನೆ.', // PROOFREAD
    benefitEn: 'Example: ₹2,000/month DBT (verify current re-verification rules)',
    benefitKn: 'ಉದಾಹರಣೆ: ತಿಂಗಳಿಗೆ ₹2,000 DBT (ಪ್ರಸ್ತುತ ನಿಯಮ ಪರಿಶೀಲಿಸಿ)', // PROOFREAD
    docsEn: ['Ration Card (BPL/APL/AAY)', 'Aadhaar (Woman & Husband)', 'Bank Account'],
    docsKn: ['ರೇಷನ್ ಕಾರ್ಡ್', 'ಆಧಾರ್ ಕಾರ್ಡ್', 'ಬ್ಯಾಂಕ್ ಖಾತೆ'], // PROOFREAD
  },
  {
    id: 'gruha-jyothi-shakti',
    category: 'women',
    level: 'Karnataka',
    isExample: true,
    titleEn: 'Gruha Jyothi & Shakti Info',
    titleKn: 'ಗೃಹ ಜ್ಯೋತಿ ಮತ್ತು ಶಕ್ತಿ ಯೋಜನೆ ಮಾಹಿತಿ', // PROOFREAD
    summaryEn:
      'Guidance for household electricity subsidy registration (Gruha Jyothi) and smart card/info updates for Shakti travel.',
    summaryKn:
      'ಗೃಹ ಜ್ಯೋತಿ ವಿದ್ಯುತ್ ಸಬ್ಸಿಡಿ ನೋಂದಣಿ ಮತ್ತು ಶಕ್ತಿ ಯೋಜನೆಯ ಮಾಹಿತಿಗೆ ಮಾರ್ಗದರ್ಶನ.', // PROOFREAD
    benefitEn: 'Domestic power relief & free eligible bus travel (as notified)',
    benefitKn: 'ಗೃಹ ವಿದ್ಯುತ್ ರಿಯಾಯಿತಿ ಮತ್ತು ಅರ್ಹ ಮಹಿಳೆಯರಿಗೆ ಬಸ್ ಪ್ರಯಾಣ ನೆರವು', // PROOFREAD
    docsEn: ['Electricity Consumer ID', 'Aadhaar Card', 'Karnataka Address Proof'],
    docsKn: ['ವಿದ್ಯುತ್ ಗ್ರಾಹಕ ಸಂಖ್ಯೆ', 'ಆಧಾರ್ ಕಾರ್ಡ್', 'ವಿಳಾಸ ದಾಖಲೆ'], // PROOFREAD
  },
  {
    id: 'senior-pension',
    category: 'seniors',
    level: 'Karnataka',
    isExample: true,
    titleEn: 'Senior Citizen & Social Security Pensions',
    titleKn: 'ಹಿರಿಯ ನಾಗರಿಕರ ಮತ್ತು ಸಾಮಾಜಿಕ ಭದ್ರತಾ ಪಿಂಚಣಿಗಳು', // PROOFREAD
    summaryEn:
      'Support for Sandhya Suraksha, Old Age Pension, Widow Pension, and life certificate (Jeevan Pramaan) guidance.',
    summaryKn:
      'ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ, ವೃದ್ಧಾಪ್ಯ ವೇತನ, ವಿಧವಾ ವೇತನ ಮತ್ತು ಜೀವನ್ ಪ್ರಮಾಣ (Life Certificate) ಅರ್ಜಿ ಸಹಾಯ.', // PROOFREAD
    benefitEn: 'Monthly social security pension (as per eligibility)',
    benefitKn: 'ಮಾಸಿಕ ಸಾಮಾಜಿಕ ಭದ್ರತಾ ಪಿಂಚಣಿ (ಅರ್ಹತೆಗೆ ಅನುಗುಣವಾಗಿ)', // PROOFREAD
    docsEn: ['Age Proof / Aadhaar', 'Income Certificate', 'Bank Passbook', 'Photo'],
    docsKn: ['ವಯಸ್ಸಿನ ದಾಖಲೆ / ಆಧಾರ್', 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್', 'ಫೋಟೋ'], // PROOFREAD
  },
  {
    id: 'e-shram',
    category: 'workers',
    level: 'Central',
    isExample: true,
    titleEn: 'e-Shram & Unorganised Worker Registration',
    titleKn: 'ಇ-ಶ್ರಮ್ ಮತ್ತು ಅಸಂಘಟಿತ ಕಾರ್ಮಿಕರ ನೋಂದಣಿ', // PROOFREAD
    summaryEn:
      'Online registration, card download, and profile update support for daily-wage, farm, construction, and gig workers.',
    summaryKn:
      'ದಿನಗೂಲಿ, ಕೃಷಿ, ಕಟ್ಟಡ ಮತ್ತು ಅಸಂಘಟಿತ ಕಾರ್ಮಿಕರಿಗೆ ಇ-ಶ್ರಮ್ ನೋಂದಣಿ, ಕಾರ್ಡ್ ಡೌನ್‌ಲೋಡ್ ಮತ್ತು ನವೀಕರಣ ಸಹಾಯ.', // PROOFREAD
    benefitEn: 'UAN card & access to eligible social security schemes',
    benefitKn: 'UAN ಕಾರ್ಡ್ ಮತ್ತು ಅರ್ಹ ಸಾಮಾಜಿಕ ಭದ್ರತಾ ಯೋಜನೆಗಳ ಲಾಭ', // PROOFREAD
    docsEn: ['Aadhaar Card', 'Aadhaar-linked Mobile', 'Bank Account Details'],
    docsKn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'ಆಧಾರ್ ಲಿಂಕ್ ಮೊಬೈಲ್', 'ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರ'], // PROOFREAD
  },
  {
    id: 'labour-card',
    category: 'workers',
    level: 'Karnataka',
    isExample: true,
    titleEn: 'Karnataka Building & Construction Worker Card',
    titleKn: 'ಕರ್ನಾಟಕ ಕಟ್ಟಡ ಮತ್ತು ನಿರ್ಮಾಣ ಕಾರ್ಮಿಕರ ಕಾರ್ಡ್', // PROOFREAD
    summaryEn:
      'Assistance for Labour Card applications, renewals, and dependent education/welfare claims on the Seva Sindhu portal.',
    summaryKn:
      'ಸೇವಾ ಸಿಂಧು ಪೋರ್ಟಲ್ ಮೂಲಕ ಕಾರ್ಮಿಕ ಕಾರ್ಡ್ ಅರ್ಜಿ, ನವೀಕರಣ ಮತ್ತು ಮಕ್ಕಳ ಶಿಕ್ಷಣ/ಕಲ್ಯಾಣ ನೆರವು ಅರ್ಜಿ ಸಹಾಯ.', // PROOFREAD
    benefitEn: 'Welfare benefits for registered workers & families',
    benefitKn: 'ನೋಂದಾಯಿತ ಕಾರ್ಮಿಕರು ಮತ್ತು ಕುಟುಂಬಗಳಿಗೆ ಕಲ್ಯಾಣ ನೆರವು', // PROOFREAD
    docsEn: ['Aadhaar', 'Work Proof / 90-day Certificate', 'Ration Card', 'Bank Passbook'],
    docsKn: ['ಆಧಾರ್', 'ಕೆಲಸದ ದೃಢೀಕರಣ ಪತ್ರ', 'ರೇಷನ್ ಕಾರ್ಡ್', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್'], // PROOFREAD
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
