export type ServiceIconKey =
  | 'Landmark'
  | 'GraduationCap'
  | 'Wallet'
  | 'FileText'
  | 'ShieldCheck'
  | 'Smartphone'
  | 'Printer'
  | 'Users';

export interface ServiceItem {
  id: string;
  icon: ServiceIconKey;
  accent: 'blue' | 'saffron' | 'green';
  titleEn: string;
  titleKn: string;
  descriptionEn: string;
  descriptionKn: string;
  highlightsEn: string[];
  highlightsKn: string[];
}

/**
 * SINGLE EDITABLE SERVICES LIST
 * Add, edit, reorder, or remove services here.
 * Both the Services section AND the Inquiry Form dropdown read automatically from this array.
 */
export const services: ServiceItem[] = [
  {
    id: 'govt-schemes',
    icon: 'Landmark',
    accent: 'blue',
    titleEn: 'Karnataka & Central Govt Schemes',
    titleKn: 'ಕರ್ನಾಟಕ ಮತ್ತು ಕೇಂದ್ರ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು', // PROOFREAD
    descriptionEn:
      'Easy guidance and online application assistance for state and central welfare yojanas, eligibility checks, and status tracking.',
    descriptionKn:
      'ರಾಜ್ಯ ಮತ್ತು ಕೇಂದ್ರ ಸರ್ಕಾರದ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳ ಮಾಹಿತಿ, ಅರ್ಹತೆ ಪರಿಶೀಲನೆ, ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಸಹಾಯ ಮತ್ತು ಸ್ಥಿತಿ ಪರಿಶೀಲನೆ.', // PROOFREAD
    highlightsEn: ['Eligibility check', 'Online submission', 'Status tracking'],
    highlightsKn: ['ಅರ್ಹತೆ ಪರಿಶೀಲನೆ', 'ಆನ್‌ಲೈನ್ ಅರ್ಜಿ', 'ಸ್ಥಿತಿ ಪರಿಶೀಲನೆ'], // PROOFREAD
  },
  {
    id: 'scholarships',
    icon: 'GraduationCap',
    accent: 'saffron',
    titleEn: 'Scholarship Guidance & Applications',
    titleKn: 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾಹಿತಿ ಮತ್ತು ಅರ್ಜಿ ಸಹಾಯ', // PROOFREAD
    descriptionEn:
      'Step-by-step support for SSP Karnataka, NSP, and other school and college scholarship applications, renewals, and document uploads.',
    descriptionKn:
      'SSP ಕರ್ನಾಟಕ, NSP ಮತ್ತು ಇತರ ಶಾಲಾ-ಕಾಲೇಜು ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿ, ನವೀಕರಣ ಹಾಗೂ ದಾಖಲೆ ಅಪ್‌ಲೋಡ್‌ಗೆ ಹಂತ-ಹಂತದ ಸಹಾಯ.', // PROOFREAD
    highlightsEn: ['SSP & NSP help', 'Document scanning', 'Renewal reminders'],
    highlightsKn: ['SSP ಮತ್ತು NSP ಸಹಾಯ', 'ದಾಖಲೆ ಸ್ಕ್ಯಾನಿಂಗ್', 'ನವೀಕರಣ ಮಾರ್ಗದರ್ಶನ'], // PROOFREAD
  },
  {
    id: 'cash-withdrawal',
    icon: 'Wallet',
    accent: 'green',
    titleEn: 'Cash Withdrawal (Micro-ATM / AePS)',
    titleKn: 'ನಗದು ಹಿಂತೆಗೆತ (ಮೈಕ್ರೋ-ಎಟಿಎಂ / AePS)', // PROOFREAD
    descriptionEn:
      'Safe, nearby cash withdrawal, balance enquiry, and mini-statement assistance using Aadhaar-enabled banking (AePS) and micro-ATM.',
    descriptionKn:
      'ಆಧಾರ್ ಆಧಾರಿತ ಬ್ಯಾಂಕಿಂಗ್ (AePS) ಮತ್ತು ಮೈಕ್ರೋ-ಎಟಿಎಂ ಮೂಲಕ ಹತ್ತಿರದಲ್ಲಿಯೇ ಸುರಕ್ಷಿತ ನಗದು ಹಿಂತೆಗೆತ ಮತ್ತು ಬ್ಯಾಲೆನ್ಸ್ ಪರಿಶೀಲನೆ.', // PROOFREAD
    highlightsEn: ['AePS cash out', 'Balance enquiry', 'Instant receipt'],
    highlightsKn: ['AePS ನಗದು ಸೇವೆ', 'ಬ್ಯಾಲೆನ್ಸ್ ಪರಿಶೀಲನೆ', 'ತಕ್ಷಣದ ರಸೀದಿ'], // PROOFREAD
  },
  {
    id: 'online-forms',
    icon: 'FileText',
    accent: 'blue',
    titleEn: 'Online Form Filling & Applications',
    titleKn: 'ಆನ್‌ಲೈನ್ ಫಾರ್ಮ್ ಭರ್ತಿ ಮತ್ತು ಅರ್ಜಿ ಸೇವೆಗಳು', // PROOFREAD
    descriptionEn:
      'Careful, error-free filling of exam forms, job applications, admissions, registrations, and everyday online portal submissions.',
    descriptionKn:
      'ಪರೀಕ್ಷಾ ಫಾರ್ಮ್‌ಗಳು, ಉದ್ಯೋಗ ಅರ್ಜಿಗಳು, ಕಾಲೇಜು ಪ್ರವೇಶ ಮತ್ತು ಇತರ ಆನ್‌ಲೈನ್ ನೋಂದಣಿ ಅರ್ಜಿಗಳನ್ನು ತಪ್ಪಿಲ್ಲದೆ ಭರ್ತಿ ಮಾಡುವ ಸೇವೆ.', // PROOFREAD
    highlightsEn: ['Exam & job forms', 'Photo/sign resize', 'Print acknowledgement'],
    highlightsKn: ['ಪರೀಕ್ಷೆ/ಉದ್ಯೋಗ ಫಾರ್ಮ್', 'ಫೋಟೋ/ಸಹಿ ಸೈಜ್', 'ಸ್ವೀಕೃತಿ ಪ್ರತಿ'], // PROOFREAD
  },
  {
    id: 'certificates-documents',
    icon: 'ShieldCheck',
    accent: 'saffron',
    titleEn: 'Certificates & Documents Help',
    titleKn: 'ಪ್ರಮಾಣಪತ್ರಗಳು ಮತ್ತು ದಾಖಲೆಗಳ ಸಹಾಯ', // PROOFREAD
    descriptionEn:
      'Support for Aadhaar updates/downloads, ration card services, income & caste certificates, domicile, PAN, and similar essential papers.',
    descriptionKn:
      'ಆಧಾರ್ ಡೌನ್‌ಲೋಡ್/ಸಹಾಯ, ರೇಷನ್ ಕಾರ್ಡ್, ಆದಾಯ ಮತ್ತು ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ, ವಾಸಸ್ಥಳ, ಪ್ಯಾನ್ ಹಾಗೂ ಅಗತ್ಯ ದಾಖಲೆಗಳ ಅರ್ಜಿ ಸಹಾಯ.', // PROOFREAD
    highlightsEn: ['Income & caste cert.', 'Aadhaar & PAN help', 'Ration card updates'],
    highlightsKn: ['ಆದಾಯ/ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ', 'ಆಧಾರ್ ಮತ್ತು ಪ್ಯಾನ್', 'ರೇಷನ್ ಕಾರ್ಡ್ ಸೇವೆ'], // PROOFREAD
  },
  {
    id: 'bills-recharges',
    icon: 'Smartphone',
    accent: 'green',
    titleEn: 'Bill Payments & Recharges',
    titleKn: 'ಬಿಲ್ ಪಾವತಿ ಮತ್ತು ರೀಚಾರ್ಜ್ ಸೇವೆಗಳು', // PROOFREAD
    descriptionEn:
      'Quick payment assistance for electricity, water, gas, FASTag, mobile, DTH recharges, and other utility online services.',
    descriptionKn:
      'ವಿದ್ಯುತ್, ನೀರು, ಗ್ಯಾಸ್ ಬಿಲ್ ಪಾವತಿ, ಫಾಸ್ಟ್‌ಟ್ಯಾಗ್, ಮೊಬೈಲ್, ಡಿಟಿಎಚ್ ರೀಚಾರ್ಜ್ ಮತ್ತು ಇತರ ಆನ್‌ಲೈನ್ ಸೇವೆಗಳು.', // PROOFREAD
    highlightsEn: ['Electricity & water', 'Mobile & DTH', 'Digital receipt'],
    highlightsKn: ['ವಿದ್ಯುತ್/ನೀರು ಬಿಲ್', 'ಮೊಬೈಲ್/ಡಿಟಿಎಚ್', 'ಡಿಜಿಟಲ್ ರಸೀದಿ'], // PROOFREAD
  },
  {
    id: 'printing-lamination',
    icon: 'Printer',
    accent: 'blue',
    titleEn: 'Printing, Lamination & Photocopy',
    titleKn: 'ಪ್ರಿಂಟಿಂಗ್, ಲ್ಯಾಮಿನೇಷನ್ ಮತ್ತು ಜೆರಾಕ್ಸ್', // PROOFREAD
    descriptionEn:
      'Clean black-and-white and color printing, photocopy (Xerox), document scanning, ID card prints, and durable lamination.',
    descriptionKn:
      'ಸ್ಪಷ್ಟ ಕಪ್ಪು-ಬಿಳುಪು ಮತ್ತು ಬಣ್ಣದ ಪ್ರಿಂಟಿಂಗ್, ಜೆರಾಕ್ಸ್, ಸ್ಕ್ಯಾನಿಂಗ್, ಗುರುತಿನ ಚೀಟಿ ಪ್ರಿಂಟ್ ಮತ್ತು ಗಟ್ಟಿಮುಟ್ಟಾದ ಲ್ಯಾಮಿನೇಷನ್.', // PROOFREAD
    highlightsEn: ['Color & B/W print', 'Xerox & scanning', 'ID & sheet lamination'],
    highlightsKn: ['ಬಣ್ಣ/B&W ಪ್ರಿಂಟ್', 'ಜೆರಾಕ್ಸ್ ಮತ್ತು ಸ್ಕ್ಯಾನ್', 'ಲ್ಯಾಮಿನೇಷನ್ ಸೇವೆ'], // PROOFREAD
  },
  {
    id: 'awareness-sessions',
    icon: 'Users',
    accent: 'saffron',
    titleEn: 'School & College Awareness Sessions',
    titleKn: 'ಶಾಲಾ-ಕಾಲೇಜು ಜಾಗೃತಿ ಮತ್ತು ಮಾರ್ಗದರ್ಶನ ಸಭೆಗಳು', // PROOFREAD
    descriptionEn:
      'Community awareness meetings and guidance workshops in local schools, colleges, and villages on scholarships, schemes, and digital safety.',
    descriptionKn:
      'ಸ್ಥಳೀಯ ಶಾಲೆ, ಕಾಲೇಜು ಮತ್ತು ಗ್ರಾಮಗಳಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿವೇತನ, ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಮತ್ತು ಡಿಜಿಟಲ್ ಸುರಕ್ಷತೆ ಕುರಿತು ಜಾಗೃತಿ ಸಭೆಗಳು.', // PROOFREAD
    highlightsEn: ['Campus workshops', 'Village meetings', 'Parent guidance'],
    highlightsKn: ['ಕ್ಯಾಂಪಸ್ ಕಾರ್ಯಾಗಾರ', 'ಗ್ರಾಮ ಸಭೆಗಳು', 'ಪೋಷಕರ ಮಾರ್ಗದರ್ಶನ'], // PROOFREAD
  },
];
