export interface GalleryItem {
  id: string;
  src: string;
  fileName: string;
  captionEn: string;
  captionKn: string;
  category: 'inauguration' | 'education' | 'community' | 'service';
  altEn: string;
  altKn: string;
}

/**
 * Editable caption & category overrides keyed by file slug (filename without extension).
 * Any new photo dropped into src/assets/gallery/ is automatically displayed in the gallery!
 */
const captionOverrides: Record<
  string,
  Omit<GalleryItem, 'id' | 'src' | 'fileName'>
> = {
  'shri-multi-services-shop-front': {
    captionEn: 'Shri Multi-Services Shop Front – Mandaknalli',
    captionKn: 'ಶ್ರೀ ಮಲ್ಟಿ-ಸರ್ವೀಸಸ್ ಅಂಗಡಿ ಹೊರನೋಟ – ಮಂದಕನಳ್ಳಿ', // PROOFREAD
    category: 'service',
    altEn:
      'Front entrance of Shri Multi-Services center in Mandaknalli with blue doorway decorated with marigold flower garlands',
    altKn: 'ಮಂದಕನಳ್ಳಿಯಲ್ಲಿರುವ ಶ್ರೀ ಮಲ್ಟಿ-ಸರ್ವೀಸಸ್ ಕೇಂದ್ರದ ಪ್ರವೇಶ ದ್ವಾರದ ಹೊರನೋಟ', // PROOFREAD
  },
  'shop-photo-img-20261216-wa0005': {
    captionEn: 'Ribbon-Cutting Inauguration of Shri Multi-Services',
    captionKn: 'ಶ್ರೀ ಮಲ್ಟಿ-ಸರ್ವೀಸಸ್ ರಿಬ್ಬನ್ ಕಟಿಂಗ್ ಉದ್ಘಾಟನಾ ಸಮಾರಂಭ', // PROOFREAD
    category: 'inauguration',
    altEn:
      'Local elders and community members cutting the ribbon with marigold flowers at the inauguration of Shri Multi-Services',
    altKn: 'ಮಂದಕನಳ್ಳಿಯಲ್ಲಿ ಶ್ರೀ ಮಲ್ಟಿ-ಸರ್ವೀಸಸ್ ಉದ್ಘಾಟನಾ ರಿಬ್ಬನ್ ಕಟಿಂಗ್ ಸಮಾರಂಭ', // PROOFREAD
  },
  'shop-photo-img-20261216-wa0006': {
    captionEn: 'Traditional Lamp Lighting Puja at the Service Desk',
    captionKn: 'ಸೇವಾ ಕೇಂದ್ರದಲ್ಲಿ ದೀಪ ಬೆಳಗುವ ಸಾಂಪ್ರದಾಯಿಕ ಪೂಜೆ', // PROOFREAD
    category: 'inauguration',
    altEn:
      'Women lighting a traditional diya lamp in front of the center laptop decorated with marigold flowers during inauguration',
    altKn: 'ಉದ್ಘಾಟನೆಯ ಸಂದರ್ಭದಲ್ಲಿ ಲ್ಯಾಪ್‌ಟಾಪ್ ಮುಂದೆ ದೀಪ ಬೆಳಗುತ್ತಿರುವ ದೃಶ್ಯ', // PROOFREAD
  },
  'shop-photo-img-20261216-wa0014': {
    captionEn: 'Inauguration Day Team & Well-Wishers',
    captionKn: 'ಉದ್ಘಾಟನಾ ದಿನದ ತಂಡ ಮತ್ತು ಹಿತೈಷಿಗಳು', // PROOFREAD
    category: 'inauguration',
    altEn:
      'Center operator and community well-wishers standing together beside the floral-decorated desk on opening day',
    altKn: 'ಉದ್ಘಾಟನಾ ದಿನದಂದು ಕೇಂದ್ರದ ಸಿಬ್ಬಂದಿ ಮತ್ತು ಹಿತೈಷಿಗಳು', // PROOFREAD
  },
  'guide-people-img-20261216-wa0013': {
    captionEn: 'Inauguration Ceremony Community Meeting – Mandaknalli',
    captionKn: 'ಉದ್ಘಾಟನಾ ಸಮಾರಂಭ ಮತ್ತು ಗ್ರಾಮಸ್ಥರ ಸಭೆ – ಮಂದಕನಳ್ಳಿ', // PROOFREAD
    category: 'inauguration',
    altEn:
      'Community leaders and women gathered at Mandaknalli for the Artisan SoochnaPreneur center inauguration ceremony',
    altKn: 'ಮಂದಕನಳ್ಳಿಯಲ್ಲಿ ನಡೆದ ಉದ್ಘಾಟನಾ ಸಮಾರಂಭದಲ್ಲಿ ಭಾಗವಹಿಸಿದ ಗ್ರಾಮಸ್ಥರು', // PROOFREAD
  },
  'guide-people-img-20261216-wa0012': {
    captionEn: 'School Student Guidance & Awareness Session – Bidar',
    captionKn: 'ಶಾಲಾ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಜಾಗೃತಿ ಸಭೆ – ಬೀದರ್', // PROOFREAD
    category: 'education',
    altEn:
      'Educators and center representatives addressing high school students in a classroom in Bidar about digital services and scholarships',
    altKn: 'ಬೀದರ್‌ನ ಶಾಲೆಯಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಡಿಜಿಟಲ್ ಸೇವೆಗಳು ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನ ಜಾಗೃತಿ ಸಭೆ', // PROOFREAD
  },
  'guide-people-img-20261216-wa0007': {
    captionEn: "Women's Digital Literacy & CSC Awareness – Kangankot",
    captionKn: 'ಮಹಿಳೆಯರಿಗಾಗಿ ಡಿಜಿಟಲ್ ಸಾಕ್ಷರತೆ ಮತ್ತು ಸೇವಾ ಜಾಗೃತಿ – ಕಂಗನಕೋಟ', // PROOFREAD
    category: 'community',
    altEn:
      'Coordinator presenting digital literacy and CSC citizen services banner to a group of women in Kangankot, Bidar',
    altKn: 'ಕಂಗನಕೋಟದಲ್ಲಿ ಮಹಿಳೆಯರಿಗೆ ಡಿಜಿಟಲ್ ಸಾಕ್ಷರತೆ ಮತ್ತು ಸೇವೆಗಳ ಬಗ್ಗೆ ಮಾಹಿತಿ ನೀಡುತ್ತಿರುವುದು', // PROOFREAD
  },
  'guide-people-img-20261216-wa0008': {
    captionEn: 'Explaining Government Schemes & Online Services – Kangankot',
    captionKn: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಮತ್ತು ಆನ್‌ಲೈನ್ ಸೇವೆಗಳ ವಿವರಣೆ – ಕಂಗನಕೋಟ', // PROOFREAD
    category: 'community',
    altEn:
      'Small group awareness meeting explaining government and financial services booklets to rural women in Kangankot',
    altKn: 'ಕಂಗನಕೋಟದಲ್ಲಿ ಗ್ರಾಮೀಣ ಮಹಿಳೆಯರಿಗೆ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಕೈಪಿಡಿ ವಿವರಣೆ', // PROOFREAD
  },
  'guide-people-img-20261216-wa0009': {
    captionEn: 'Community Q&A on Everyday Digital Help – Kangankot',
    captionKn: 'ದೈನಂದಿನ ಡಿಜಿಟಲ್ ಸೇವೆಗಳ ಕುರಿತು ಪ್ರಶ್ನೋತ್ತರ – ಕಂಗನಕೋಟ', // PROOFREAD
    category: 'community',
    altEn:
      'Villagers listening attentively during an informational outreach session beside the DEF digital empowerment banner',
    altKn: 'DEF ಡಿಜಿಟಲ್ ಸಬಲೀಕರಣ ಬ್ಯಾನರ್ ಮುಂದೆ ಮಾಹಿತಿ ಕೇಳುತ್ತಿರುವ ಗ್ರಾಮಸ್ಥರು', // PROOFREAD
  },
  'guide-people-img-20261216-wa0010': {
    captionEn: 'Digital Literacy Guidance Session at Our Center',
    captionKn: 'ನಮ್ಮ ಕೇಂದ್ರದಲ್ಲಿ ಡಿಜಿಟಲ್ ಸಾಕ್ಷರತೆ ಮಾರ್ಗದರ್ಶನ ಸಭೆ', // PROOFREAD
    category: 'service',
    altEn:
      'Operator sharing digital service brochures with visiting women and students inside Shri Multi-Services center',
    altKn: 'ಶ್ರೀ ಮಲ್ಟಿ-ಸರ್ವೀಸಸ್ ಕೇಂದ್ರದಲ್ಲಿ ಮಹಿಳೆಯರು ಮತ್ತು ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಮಾರ್ಗದರ್ಶನ', // PROOFREAD
  },
  'shop-photo-img-20261216-wa0004': {
    captionEn: 'Celebrating 25 Years of DEF (Digital Empowerment Foundation)',
    captionKn: 'DEF (ಡಿಜಿಟಲ್ ಎಂಪವರ್‌ಮೆಂಟ್ ಫೌಂಡೇಶನ್) 25 ವರ್ಷಗಳ ಸಂಭ್ರಮ', // PROOFREAD
    category: 'community',
    altEn: 'Official poster celebrating 25 years of Digital Empowerment Foundation (defindia.org)',
    altKn: 'ಡಿಜಿಟಲ್ ಎಂಪವರ್‌ಮೆಂಟ್ ಫೌಂಡೇಶನ್ 25 ವರ್ಷಗಳ ಅಧಿಕೃತ ಪೋಸ್ಟರ್', // PROOFREAD
  },
  'shop-photo-img-20261216-wa0015': {
    captionEn: 'DEF Enters Its 25th Year – Community Milestone',
    captionKn: 'DEF 25ನೇ ವರ್ಷಕ್ಕೆ ಪದಾರ್ಪಣೆ – ಸಮುದಾಯದ ಮೈಲಿಗಲ್ಲು', // PROOFREAD
    category: 'community',
    altEn: 'Poster announcing Digital Empowerment Foundation entering its 25th year on 16 December',
    altKn: 'ಡಿಸೆಂಬರ್ 16 ರಂದು DEF ತನ್ನ 25ನೇ ವರ್ಷಕ್ಕೆ ಪದಾರ್ಪಣೆ ಮಾಡುತ್ತಿರುವ ಪೋಸ್ಟರ್', // PROOFREAD
  },
};

// Automatically read ALL image files inside src/assets/gallery/ (lazy rendered in <img>)
const modules = import.meta.glob<string>(
  '../assets/gallery/*.{png,jpg,jpeg,webp,avif,PNG,JPG,JPEG,WEBP}',
  { eager: true, import: 'default' }
);

function titleFromSlug(slug: string): string {
  return slug
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
    .trim();
}

const preferredOrder = [
  'shri-multi-services-shop-front',
  'shop-photo-img-20261216-wa0005',
  'shop-photo-img-20261216-wa0006',
  'shop-photo-img-20261216-wa0014',
  'guide-people-img-20261216-wa0013',
  'guide-people-img-20261216-wa0012',
  'guide-people-img-20261216-wa0007',
  'guide-people-img-20261216-wa0008',
  'guide-people-img-20261216-wa0009',
  'guide-people-img-20261216-wa0010',
  'shop-photo-img-20261216-wa0004',
  'shop-photo-img-20261216-wa0015',
];

export const galleryItems: GalleryItem[] = Object.entries(modules)
  .map(([modulePath, src]) => {
    const fileName = modulePath.split('/').pop() || modulePath;
    const slug = fileName.replace(/\.[^.]+$/, '').toLowerCase();
    const override = captionOverrides[slug];
    const autoTitle = titleFromSlug(slug);

    return {
      id: slug,
      src,
      fileName,
      captionEn: override?.captionEn || autoTitle,
      captionKn: override?.captionKn || autoTitle,
      category: override?.category || 'community',
      altEn: override?.altEn || `${autoTitle} – Shri Multi-Services community activity`,
      altKn: override?.altKn || `${autoTitle} – ಶ್ರೀ ಮಲ್ಟಿ-ಸರ್ವೀಸಸ್ ಚಟುವಟಿಕೆ`, // PROOFREAD
    };
  })
  .sort((a, b) => {
    const ai = preferredOrder.indexOf(a.id);
    const bi = preferredOrder.indexOf(b.id);
    if (ai !== -1 && bi !== -1) return ai - bi;
    if (ai !== -1) return -1;
    if (bi !== -1) return 1;
    return a.fileName.localeCompare(b.fileName);
  });
