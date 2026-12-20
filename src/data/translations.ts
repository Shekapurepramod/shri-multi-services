export type Language = 'en' | 'kn';

/**
 * Complete bilingual translations for UI chrome and page copy.
 * Every Kannada line marked `// PROOFREAD` should be reviewed by a native Kannada speaker
 * from Bidar/North Karnataka before final launch for natural local phrasing.
 */
export const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      schemes: 'Schemes',
      gallery: 'Activities',
      foundation: 'DEF Foundation',
      contact: 'Contact',
      inquireBtn: 'Send Inquiry',
      langSwitch: 'ಕನ್ನಡ',
      langAria: 'Switch language to Kannada',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
    },
    hero: {
      badge: 'Operated by DEF Foundation • Mandaknalli, Bidar',
      headline: 'Shri Multi-Services – Your Digital Seva Partner',
      subheadline: 'Also known as Shree Multi-Services • PIN 585226',
      tagline:
        'Helping villagers, students, parents, farmers, senior citizens, and small businesses access government schemes, scholarships, banking, and everyday digital services right nearby.',
      ctaInquiry: 'Send Inquiry',
      ctaWhatsapp: 'Call / WhatsApp Us',
      trustItems: [
        'Local & Trusted Help',
        'Student & Farmer Friendly',
        'English & ಕನ್ನಡ Support',
      ],
      scrollHint: 'Scroll to explore services',
      liteModeBadge: 'Lite Mode Active',
    },
    about: {
      eyebrow: 'About Our Center',
      title: 'Making Digital Services Simple, Close & Friendly',
      story1:
        'Shri Multi-Services (Shree Multi-Services) was started in Mandaknalli, Bidar Taluk so families do not have to travel far or feel confused by complicated online portals. Whether you need help checking a government yojana, filling a student scholarship form, withdrawing cash safely, or printing important certificates, we walk you through every step patiently.',
      story2:
        'Operated by DEF Foundation, our center combines reliable technology with human care—supporting students, parents, farmers, women, workers, and senior citizens across Mandaknalli and nearby villages.',
      operatedBadge: 'Operated by DEF Foundation',
      pillars: [
        {
          title: 'Clear Guidance',
          desc: 'We explain documents, steps, and official timelines in simple English and Kannada.',
        },
        {
          title: 'Right in Mandaknalli',
          desc: 'Save travel time and money to Bidar town for everyday forms, banking, and print needs.',
        },
        {
          title: 'Community First',
          desc: 'Backed by DEF Foundation to support rural digital literacy and fair access for everyone.',
        },
      ],
      note: 'Independent service assistance center — not an official government website.',
    },
    services: {
      eyebrow: 'What We Offer',
      title: 'Everyday Services Under One Roof',
      subtitle:
        'From government schemes and scholarships to cash withdrawal, documents, bills, and printing — ask us anytime.',
      askBtn: 'Inquire about this',
    },
    schemes: {
      eyebrow: 'Schemes & Scholarships',
      title: 'Helpful Karnataka & Central Scheme Highlights',
      subtitle:
        'Explore common programs we help citizens understand and apply for. Choose a group below to filter.',
      exampleBadge: 'Example – update with latest official details',
      visitNoteTitle: 'Important Note:',
      visitNote:
        'All schemes listed below are genuine government programs (checked Dec 2026). Please visit the shop or the linked official portal to confirm personal eligibility, latest rules, and current deadlines.',
      docsLabel: 'Typical documents to carry:',
      askBtn: 'Ask for Help',
      empty: 'No schemes found in this category.',
    },
    gallery: {
      eyebrow: 'Our Activities',
      title: 'Moments from Our Community',
      subtitle:
        'Highlights from our shop inauguration, school and college guidance workshops, and village awareness meetings.',
      photosNote: 'Representative activity photos — replace files in src/assets/gallery/ with your own event photos anytime.',
      openLightbox: 'View larger photo',
      closeLightbox: 'Close gallery preview',
      prev: 'Previous photo',
      next: 'Next photo',
      categories: {
        all: 'All',
        inauguration: 'Inauguration',
        education: 'Schools & Colleges',
        community: 'Awareness',
        service: 'At Our Center',
      },
    },
    steps: {
      eyebrow: 'How We Help',
      title: 'Four Simple Steps from Question to Benefit',
      subtitle: 'No complicated jargon. Just step in and we will guide you carefully.',
      items: [
        {
          step: '01',
          title: 'Visit',
          desc: 'Walk into Shri Multi-Services in Mandaknalli or send us a quick inquiry / WhatsApp message.',
        },
        {
          step: '02',
          title: 'Tell Us Your Need',
          desc: 'Share what scheme, scholarship, document, or payment you need help with and check required papers.',
        },
        {
          step: '03',
          title: 'We Process It',
          desc: 'We carefully fill forms, scan documents, submit applications, and hand you the acknowledgement.',
        },
        {
          step: '04',
          title: 'You Benefit',
          desc: 'Track status with our help and receive your service, certificate, payment, or guidance smoothly.',
        },
      ],
    },
    foundation: {
      eyebrow: 'Community Stewardship',
      title: 'About DEF Foundation',
      subtitle: 'Empowering Mandaknalli and nearby villages through practical digital access and awareness.',
      body1:
        'Shri Multi-Services is operated by DEF Foundation with a simple commitment: every villager, student, farmer, woman, and elder deserves respectful, easy-to-understand help with digital opportunities and essential services.',
      body2:
        'Beyond daily counter services, DEF Foundation supports outreach meetings in local schools, colleges, and village squares so families learn about scholarships, welfare schemes, and safe online habits before deadlines pass.',
      highlights: [
        {
          title: 'School & College Outreach',
          desc: 'Free guidance sessions on SSP/NSP scholarships and career/exam online portals.',
        },
        {
          title: 'Rural Digital Inclusion',
          desc: 'Patient assistance for first-time smartphone users, farmers, and senior citizens.',
        },
        {
          title: 'Transparent Community Desk',
          desc: 'Clear communication, honest guidance, and zero confusion about official rules.',
        },
      ],
      regLabel: 'Organization Info:',
    },
    inquiry: {
      eyebrow: 'Send an Inquiry',
      title: 'How Can We Help You Today?',
      subtitle:
        'Fill out this quick form and we will reach back shortly. You can also chat directly on WhatsApp or send via Gmail.',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Ramesh Kulkarni',
      phoneLabel: 'Phone Number (10-digit Indian mobile)',
      phonePlaceholder: 'e.g. 9876543210',
      emailLabel: 'Email (Optional – for instant auto-reply)',
      emailPlaceholder: 'e.g. name@example.com',
      villageLabel: 'Village / Town',
      villagePlaceholder: 'e.g. Mandaknalli',
      serviceLabel: 'Service Needed',
      servicePlaceholder: 'Select a service…',
      serviceOther: 'Other / General Question',
      messageLabel: 'Message / Details',
      messagePlaceholder: 'Briefly tell us what help or documents you want to check…',
      consentLabel: 'I agree to be contacted by Shri Multi-Services regarding my inquiry.',
      submitBtn: 'Submit Inquiry',
      submittingBtn: 'Sending your inquiry…',
      gmailFallbackBtn: 'Send via Gmail',
      gmailFallbackHint: 'Prefer emailing directly? Open a pre-filled draft in Gmail.',
      mailtoFallbackBtn: 'Open Email App',
      requiredMark: '*',
      successBadge: 'Inquiry Received',
      successTemplate:
        'Hi {name}, welcome to Shri Multi-Services! We have received your message and will contact you soon.',
      successAutoReplyNote:
        'We also sent a confirmation email to {email}. (Please check Spam/Promotions if you do not see it.)',
      successNoEmailNote:
        'Want an immediate update? Tap below to continue this inquiry on WhatsApp.',
      whatsappCta: 'Chat on WhatsApp',
      sendAnotherBtn: 'Send Another Inquiry',
      errorTitle: 'Could not send inquiry right now',
      errorFallback:
        'Please try again in a moment, or use "Send via Gmail" / WhatsApp below to reach us immediately.',
      validationErrors: {
        name: 'Please enter your full name (at least 2 characters).',
        phone: 'Please enter a valid 10-digit Indian mobile number.',
        email: 'Please enter a valid email address or leave it blank.',
        village: 'Please enter your village or town name.',
        service: 'Please choose the service you need.',
        message: 'Please write a short message (at least 5 characters).',
        consent: 'Please tick the checkbox agreeing to be contacted.',
      },
      asideTitle: 'What happens next?',
      asideSteps: [
        'Your inquiry goes straight to our center inbox.',
        'If you shared your email, you get an instant welcome confirmation.',
        'We contact you by phone/WhatsApp with exact document checklists and timings.',
      ],
      privacyNote:
        'We never ask for OTPs, Aadhaar passwords, or bank PINs through this website.',
    },
    contact: {
      eyebrow: 'Visit or Contact Us',
      title: 'Find Us in Mandaknalli, Bidar',
      subtitle: 'Come in during working hours or message us before visiting to confirm required documents.',
      addressLabel: 'Address',
      phoneLabel: 'Phone',
      whatsappLabel: 'WhatsApp',
      hoursLabel: 'Working Hours',
      ownerLabel: 'Center Contact',
      callBtn: 'Call Now',
      whatsappBtn: 'WhatsApp Us',
      directionsBtn: 'Open in Google Maps',
      mapTitle: 'Google Map showing Mandaknalli, Bidar, Karnataka 585226',
    },
    footer: {
      aboutText:
        'Your friendly local multi-service center in Mandaknalli, Bidar — operated by DEF Foundation. Helping our community access schemes, scholarships, and digital services with care.',
      quickLinksTitle: 'Quick Links',
      servicesTitle: 'Popular Services',
      contactTitle: 'Contact',
      disclaimer:
        'We provide assistance with government services. This is not an official government portal.',
      madeWith: 'Made with care for our community',
      copyright: 'All rights reserved.',
    },
    floating: {
      call: 'Call',
      whatsapp: 'WhatsApp',
      inquire: 'Inquire',
    },
  },
  kn: {
    // PROOFREAD: Review all Kannada navigation labels
    nav: {
      home: 'ಮುಖಪುಟ',
      about: 'ನಮ್ಮ ಬಗ್ಗೆ',
      services: 'ಸೇವೆಗಳು',
      schemes: 'ಯೋಜನೆಗಳು',
      gallery: 'ಚಟುವಟಿಕೆಗಳು',
      foundation: 'DEF ಫೌಂಡೇಶನ್',
      contact: 'ಸಂಪರ್ಕ',
      inquireBtn: 'ವಿಚಾರಣೆ ಕಳುಹಿಸಿ',
      langSwitch: 'English',
      langAria: 'Switch language to English',
      menuOpen: 'ಮೆನು ತೆರೆಯಿರಿ',
      menuClose: 'ಮೆನು ಮುಚ್ಚಿ',
    },
    hero: {
      // PROOFREAD: Verify hero headlines and tagline for natural Bidar Kannada
      badge: 'DEF ಫೌಂಡೇಶನ್ ನಿರ್ವಹಣೆ • ಮಂದಕನಳ್ಳಿ, ಬೀದರ್',
      headline: 'ಶ್ರೀ ಮಲ್ಟಿ-ಸರ್ವೀಸಸ್ – ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಸೇವಾ ಸಂಗಾತಿ',
      subheadline: 'Shri Multi-Services (Shree Multi-Services) • ಪಿನ್ 585226',
      tagline:
        'ಗ್ರಾಮಸ್ಥರು, ವಿದ್ಯಾರ್ಥಿಗಳು, ಪೋಷಕರು, ರೈತರು, ಹಿರಿಯ ನಾಗರಿಕರು ಮತ್ತು ಸಣ್ಣ ವ್ಯಾಪಾರಿಗಳಿಗೆ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು, ವಿದ್ಯಾರ್ಥಿವೇತನ, ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ದೈನಂದಿನ ಡಿಜಿಟಲ್ ಸೇವೆಗಳನ್ನು ಹತ್ತಿರದಲ್ಲಿಯೇ ಸುಲಭವಾಗಿ ಒದಗಿಸುವ ಕೇಂದ್ರ.',
      ctaInquiry: 'ವಿಚಾರಣೆ ಕಳುಹಿಸಿ',
      ctaWhatsapp: 'ಕರೆ / ವಾಟ್ಸಾಪ್ ಮಾಡಿ',
      trustItems: [
        'ಸ್ಥಳೀಯ ಮತ್ತು ವಿಶ್ವಾಸಾರ್ಹ ಸಹಾಯ',
        'ವಿದ್ಯಾರ್ಥಿ ಮತ್ತು ರೈತ ಸ್ನೇಹಿ',
        'ಕನ್ನಡ & English ಸಹಾಯ',
      ],
      scrollHint: 'ಸೇವೆಗಳನ್ನು ನೋಡಲು ಕೆಳಗೆ ಸ್ಕ್ರೋಲ್ ಮಾಡಿ',
      liteModeBadge: 'ಲೈಟ್ ಮೋಡ್ ಸಕ್ರಿಯವಾಗಿದೆ',
    },
    about: {
      // PROOFREAD: Review About section Kannada translation
      eyebrow: 'ನಮ್ಮ ಕೇಂದ್ರದ ಬಗ್ಗೆ',
      title: 'ಡಿಜಿಟಲ್ ಸೇವೆಗಳನ್ನು ಸರಳ, ಹತ್ತಿರ ಮತ್ತು ಸ್ನೇಹಪರವಾಗಿಸುವುದು',
      story1:
        'ಮಂದಕನಳ್ಳಿ ಮತ್ತು ಸುತ್ತಮುತ್ತಲಿನ ಗ್ರಾಮಗಳ ಕುಟುಂಬಗಳು ಆನ್‌ಲೈನ್ ಅರ್ಜಿಗಳಿಗಾಗಿ ದೂರ ಪ್ರಯಾಣಿಸುವ ಅಗತ್ಯವಿಲ್ಲದೆ ಸುಲಭ ಸಹಾಯ ಪಡೆಯಲೆಂದು ಶ್ರೀ ಮಲ್ಟಿ-ಸರ್ವೀಸಸ್ ಆರಂಭಿಸಲಾಗಿದೆ. ಸರ್ಕಾರಿ ಯೋಜನೆ, ವಿದ್ಯಾರ್ಥಿವೇತನ ಫಾರ್ಮ್, ಸುರಕ್ಷಿತ ನಗದು ಹಿಂತೆಗೆತ ಅಥವಾ ಪ್ರಮಾಣಪತ್ರಗಳ ಪ್ರಿಂಟಿಂಗ್ — ಪ್ರತಿ ಹಂತದಲ್ಲೂ ನಾವು ತಾಳ್ಮೆಯಿಂದ ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತೇವೆ.',
      story2:
        'DEF ಫೌಂಡೇಶನ್ ನಿರ್ವಹಿಸುತ್ತಿರುವ ನಮ್ಮ ಕೇಂದ್ರವು ಆಧುನಿಕ ತಂತ್ರಜ್ಞಾನವನ್ನು ಮಾನವೀಯ ಕಾಳಜಿಯೊಂದಿಗೆ ಜೋಡಿಸಿ ವಿದ್ಯಾರ್ಥಿಗಳು, ಪೋಷಕರು, ರೈತರು, ಮಹಿಳೆಯರು, ಕಾರ್ಮಿಕರು ಮತ್ತು ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಸೇವೆ ನೀಡುತ್ತಿದೆ.',
      operatedBadge: 'DEF ಫೌಂಡೇಶನ್‌ನಿಂದ ನಿರ್ವಹಿಸಲ್ಪಡುತ್ತದೆ',
      pillars: [
        {
          title: 'ಸ್ಪಷ್ಟ ಮಾರ್ಗದರ್ಶನ',
          desc: 'ಅಗತ್ಯ ದಾಖಲೆಗಳು, ಹಂತಗಳು ಮತ್ತು ದಿನಾಂಕಗಳನ್ನು ಸರಳ ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ವಿವರಿಸುತ್ತೇವೆ.',
        },
        {
          title: 'ಮಂದಕನಳ್ಳಿಯಲ್ಲೇ ಲಭ್ಯ',
          desc: 'ಸಾಮಾನ್ಯ ಫಾರ್ಮ್, ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ಪ್ರಿಂಟಿಂಗ್ ಕೆಲಸಗಳಿಗೆ ಬೀದರ್ ನಗರಕ್ಕೆ ಹೋಗುವ ಸಮಯ ಮತ್ತು ಖರ್ಚು ಉಳಿಸಿ.',
        },
        {
          title: 'ಸಮುದಾಯ ಮೊದಲು',
          desc: 'ಗ್ರಾಮೀಣ ಡಿಜಿಟಲ್ ಅರಿವು ಮತ್ತು ಸಮಾನ ಅವಕಾಶಗಳಿಗಾಗಿ DEF ಫೌಂಡೇಶನ್ ಬೆಂಬಲದೊಂದಿಗೆ ಸೇವೆ.',
        },
      ],
      note: 'ಸ್ವತಂತ್ರ ಸೇವಾ ಸಹಾಯ ಕೇಂದ್ರ — ಇದು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ವೆಬ್‌ಸೈಟ್ ಅಲ್ಲ.',
    },
    services: {
      // PROOFREAD: Review Services section headings
      eyebrow: 'ನಮ್ಮ ಸೇವೆಗಳು',
      title: 'ಒಂದೇ ಸೂರಿನಡಿ ದೈನಂದಿನ ಡಿಜಿಟಲ್ ಸೇವೆಗಳು',
      subtitle:
        'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನದಿಂದ ಹಿಡಿದು ನಗದು ಹಿಂತೆಗೆತ, ದಾಖಲೆಗಳು, ಬಿಲ್ ಪಾವತಿ ಮತ್ತು ಪ್ರಿಂಟಿಂಗ್‌ವರೆಗೆ.',
      askBtn: 'ಈ ಸೇವೆಯ ಬಗ್ಗೆ ಕೇಳಿ',
    },
    schemes: {
      // PROOFREAD: Review Schemes section copy and disclaimers
      eyebrow: 'ಯೋಜನೆಗಳು ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನ',
      title: 'ಕರ್ನಾಟಕ ಮತ್ತು ಕೇಂದ್ರ ಸರ್ಕಾರದ ಪ್ರಮುಖ ಯೋಜನೆಗಳ ಮಾಹಿತಿ',
      subtitle:
        'ನಾವು ಮಾರ್ಗದರ್ಶನ ನೀಡುವ ಸಾಮಾನ್ಯ ಯೋಜನೆಗಳನ್ನು ಕೆಳಗೆ ನೋಡಿ. ನಿಮ್ಮ ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      exampleBadge: 'ಉದಾಹರಣೆ – ಇತ್ತೀಚಿನ ಅಧಿಕೃತ ವಿವರಗಳೊಂದಿಗೆ ನವೀಕರಿಸಿ',
      visitNoteTitle: 'ಪ್ರಮುಖ ಸೂಚನೆ:',
      visitNote:
        'ಕೆಳಗಿನ ಎಲ್ಲಾ ಯೋಜನೆಗಳು ಅಧಿಕೃತ ಮತ್ತು ಸಕ್ರಿಯ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳಾಗಿವೆ (ಡಿಸೆಂಬರ್ 2026 ರಂತೆ ಪರಿಶೀಲಿಸಲಾಗಿದೆ). ವೈಯಕ್ತಿಕ ಅರ್ಹತೆ ಮತ್ತು ಇತ್ತೀಚಿನ ದಿನಾಂಕಗಳನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಲು ಅಂಗಡಿಗೆ ಭೇಟಿ ನೀಡಿ ಅಥವಾ ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ನೋಡಿ.',
      docsLabel: 'ಸಾಮಾನ್ಯವಾಗಿ ಬೇಕಾಗುವ ದಾಖಲೆಗಳು:',
      askBtn: 'ಸಹಾಯ ಕೇಳಿ',
      empty: 'ಈ ವಿಭಾಗದಲ್ಲಿ ಯಾವುದೇ ಯೋಜನೆಗಳು ಲಭ್ಯವಿಲ್ಲ.',
    },
    gallery: {
      // PROOFREAD: Review Gallery captions and controls
      eyebrow: 'ನಮ್ಮ ಚಟುವಟಿಕೆಗಳು',
      title: 'ನಮ್ಮ ಸಮುದಾಯದ ಕ್ಷಣಗಳು',
      subtitle:
        'ಅಂಗಡಿ ಉದ್ಘಾಟನೆ, ಶಾಲಾ-ಕಾಲೇಜು ಮಾರ್ಗದರ್ಶನ ಸಭೆಗಳು ಮತ್ತು ಗ್ರಾಮೀಣ ಜಾಗೃತಿ ಕಾರ್ಯಕ್ರಮಗಳ ಚಿತ್ರಗಳು.',
      photosNote: 'ಮಂದಕನಳ್ಳಿ, ಕಂಗನಕೋಟ ಮತ್ತು ಬೀದರ್‌ನ ನೈಜ ಚಟುವಟಿಕೆ ಚಿತ್ರಗಳು.',
      openLightbox: 'ದೊಡ್ಡ ಚಿತ್ರ ನೋಡಿ',
      closeLightbox: 'ಮುಚ್ಚಿ',
      prev: 'ಹಿಂದಿನ ಚಿತ್ರ',
      next: 'ಮುಂದಿನ ಚಿತ್ರ',
      categories: {
        all: 'ಎಲ್ಲಾ',
        inauguration: 'ಉದ್ಘಾಟನೆ',
        education: 'ಶಾಲೆ ಮತ್ತು ಕಾಲೇಜು',
        community: 'ಜಾಗೃತಿ ಸಭೆಗಳು',
        service: 'ನಮ್ಮ ಕೇಂದ್ರದಲ್ಲಿ',
      },
    },
    steps: {
      // PROOFREAD: Review 4-step process
      eyebrow: 'ನಾವು ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತೇವೆ',
      title: 'ಪ್ರಶ್ನೆಯಿಂದ ಲಾಭದವರೆಗೆ 4 ಸರಳ ಹಂತಗಳು',
      subtitle: 'ಯಾವುದೇ ಗೊಂದಲವಿಲ್ಲದೆ ನೇರವಾಗಿ ಬನ್ನಿ, ನಾವು ಕಾಳಜಿಯಿಂದ ಸಹಾಯ ಮಾಡುತ್ತೇವೆ.',
      items: [
        {
          step: '01',
          title: 'ಭೇಟಿ ನೀಡಿ',
          desc: 'ಮಂದಕನಳ್ಳಿಯ ಶ್ರೀ ಮಲ್ಟಿ-ಸರ್ವೀಸಸ್‌ಗೆ ಬನ್ನಿ ಅಥವಾ ಆನ್‌ಲೈನ್ ವಿಚಾರಣೆ / ವಾಟ್ಸಾಪ್ ಸಂದೇಶ ಕಳುಹಿಸಿ.',
        },
        {
          step: '02',
          title: 'ನಿಮ್ಮ ಅಗತ್ಯ ತಿಳಿಸಿ',
          desc: 'ಯಾವ ಯೋಜನೆ, ವಿದ್ಯಾರ್ಥಿವೇತನ, ದಾಖಲೆ ಅಥವಾ ಬಿಲ್ ಸೇವೆ ಬೇಕೆಂದು ತಿಳಿಸಿ ಅಗತ್ಯ ಪೇಪರ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
        },
        {
          step: '03',
          title: 'ನಾವು ಪ್ರಕ್ರಿಯೆ ಮಾಡುತ್ತೇವೆ',
          desc: 'ಫಾರ್ಮ್‌ಗಳನ್ನು ಜಾಗರೂಕತೆಯಿಂದ ಭರ್ತಿ ಮಾಡಿ, ದಾಖಲೆ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ಸ್ವೀಕೃತಿ ನೀಡುತ್ತೇವೆ.',
        },
        {
          step: '04',
          title: 'ನೀವು ಲಾಭ ಪಡೆಯಿರಿ',
          desc: 'ನಮ್ಮ ಸಹಾಯದಿಂದ ಅರ್ಜಿ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ ನಿಮ್ಮ ಸೇವೆ, ಪ್ರಮಾಣಪತ್ರ ಅಥವಾ ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ.',
        },
      ],
    },
    foundation: {
      // PROOFREAD: Review DEF Foundation Kannada section
      eyebrow: 'ಸಮುದಾಯ ಸೇವಾ ಬೆಂಬಲ',
      title: 'DEF ಫೌಂಡೇಶನ್ ಬಗ್ಗೆ',
      subtitle: 'ಡಿಜಿಟಲ್ ಅವಕಾಶಗಳು ಮತ್ತು ಜಾಗೃತಿಯ ಮೂಲಕ ಮಂದಕನಳ್ಳಿ ಮತ್ತು ಸುತ್ತಮುತ್ತಲಿನ ಗ್ರಾಮಗಳ ಬಲವರ್ಧನೆ.',
      body1:
        'ಪ್ರತಿ ಗ್ರಾಮಸ್ಥರು, ವಿದ್ಯಾರ್ಥಿ, ರೈತ, ಮಹಿಳೆ ಮತ್ತು ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಡಿಜಿಟಲ್ ಸೇವೆಗಳ ಬಗ್ಗೆ ಗೌರವಯುತ ಹಾಗೂ ಸುಲಭ ಮಾರ್ಗದರ್ಶನ ಸಿಗಬೇಕು ಎಂಬ ಉದ್ದೇಶದೊಂದಿಗೆ DEF ಫೌಂಡೇಶನ್ ಈ ಕೇಂದ್ರವನ್ನು ನಡೆಸುತ್ತಿದೆ.',
      body2:
        'ಕೇಂದ್ರದ ದೈನಂದಿನ ಸೇವೆಗಳ ಜೊತೆಗೆ, ಶಾಲೆಗಳು, ಕಾಲೇಜುಗಳು ಮತ್ತು ಗ್ರಾಮಗಳಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿವೇತನ ಹಾಗೂ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಕುರಿತು ಜಾಗೃತಿ ಸಭೆಗಳನ್ನು ಹಮ್ಮಿಕೊಳ್ಳಲಾಗುತ್ತದೆ.',
      highlights: [
        {
          title: 'ಶಾಲಾ-ಕಾಲೇಜು ಜಾಗೃತಿ',
          desc: 'SSP/NSP ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಪರೀಕ್ಷಾ ಆನ್‌ಲೈನ್ ಪೋರ್ಟಲ್‌ಗಳ ಕುರಿತು ಮಾರ್ಗದರ್ಶನ.',
        },
        {
          title: 'ಗ್ರಾಮೀಣ ಡಿಜಿಟಲ್ ಸೇರ್ಪಡೆ',
          desc: 'ಮೊದಲ ಬಾರಿಗೆ ಆನ್‌ಲೈನ್ ಸೇವೆ ಬಳಸುವ ರೈತರು ಮತ್ತು ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ತಾಳ್ಮೆಯ ಸಹಾಯ.',
        },
        {
          title: 'ಪಾರದರ್ಶಕ ಸೇವಾ ಕೇಂದ್ರ',
          desc: 'ಸ್ಪಷ್ಟ ಮಾಹಿತಿ, ಪ್ರಾಮಾಣಿಕ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಅಧಿಕೃತ ನಿಯಮಗಳ ಬಗ್ಗೆ ಪಾರದರ್ಶಕತೆ.',
        },
      ],
      regLabel: 'ಸಂಸ್ಥೆಯ ಮಾಹಿತಿ:',
    },
    inquiry: {
      // PROOFREAD: Review all form labels, messages, and errors in Kannada
      eyebrow: 'ವಿಚಾರಣೆ ಕಳುಹಿಸಿ',
      title: 'ಇಂದು ನಾವು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?',
      subtitle:
        'ಈ ಸರಳ ಫಾರ್ಮ್ ಭರ್ತಿ ಮಾಡಿ, ನಾವು ಶೀಘ್ರದಲ್ಲೇ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತೇವೆ. ವಾಟ್ಸಾಪ್ ಅಥವಾ Gmail ಮೂಲಕವೂ ಸಂದೇಶ ಕಳುಹಿಸಬಹುದು.',
      nameLabel: 'ಪೂರ್ಣ ಹೆಸರು',
      namePlaceholder: 'ಉದಾ: ರಮೇಶ್ ಕುಲಕರ್ಣಿ',
      phoneLabel: 'ಫೋನ್ ಸಂಖ್ಯೆ (10 ಅಂಕಿಗಳ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ)',
      phonePlaceholder: 'ಉದಾ: 9876543210',
      emailLabel: 'ಇಮೇಲ್ (ಐಚ್ಛಿಕ – ತಕ್ಷಣದ ಉತ್ತರಕ್ಕಾಗಿ)',
      emailPlaceholder: 'ಉದಾ: name@example.com',
      villageLabel: 'ಗ್ರಾಮ / ಪಟ್ಟಣ',
      villagePlaceholder: 'ಉದಾ: ಮಂದಕನಳ್ಳಿ',
      serviceLabel: 'ಬೇಕಾದ ಸೇವೆ',
      servicePlaceholder: 'ಸೇವೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ…',
      serviceOther: 'ಇತರೆ / ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆ',
      messageLabel: 'ಸಂದೇಶ / ವಿವರಗಳು',
      messagePlaceholder: 'ನಿಮಗೆ ಯಾವ ಸಹಾಯ ಅಥವಾ ದಾಖಲೆಗಳ ಮಾಹಿತಿ ಬೇಕು ಎಂದು ಬರೆಯಿರಿ…',
      consentLabel: 'ನನ್ನ ವಿಚಾರಣೆಯ ಬಗ್ಗೆ ಶ್ರೀ ಮಲ್ಟಿ-ಸರ್ವೀಸಸ್ ನನ್ನನ್ನು ಸಂಪರ್ಕಿಸಲು ನಾನು ಒಪ್ಪುತ್ತೇನೆ.',
      submitBtn: 'ವಿಚಾರಣೆ ಸಲ್ಲಿಸಿ',
      submittingBtn: 'ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ…',
      gmailFallbackBtn: 'Gmail ಮೂಲಕ ಕಳುಹಿಸಿ',
      gmailFallbackHint: 'ನೇರವಾಗಿ ಇಮೇಲ್ ಕಳುಹಿಸಬೇಕೇ? ಪೂರ್ವ-ಭರ್ತಿ Gmail ಕರಡು ತೆರೆಯಿರಿ.',
      mailtoFallbackBtn: 'ಇಮೇಲ್ ಆ್ಯಪ್ ತೆರೆಯಿರಿ',
      requiredMark: '*',
      successBadge: 'ವಿಚಾರಣೆ ಸ್ವೀಕರಿಸಲಾಗಿದೆ',
      successTemplate:
        'ನಮಸ್ಕಾರ {name}, ಶ್ರೀ ಮಲ್ಟಿ-ಸರ್ವೀಸಸ್‌ಗೆ ಸ್ವಾಗತ! ನಿಮ್ಮ ಸಂದೇಶ ನಮಗೆ ತಲುಪಿದೆ, ನಾವು ಶೀಘ್ರದಲ್ಲೇ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತೇವೆ.',
      successAutoReplyNote:
        'ನಿಮ್ಮ {email} ಇಮೇಲ್‌ಗೆ ದೃಢೀಕರಣ ಸಂದೇಶ ಕಳುಹಿಸಲಾಗಿದೆ. (ಕಾಣದಿದ್ದರೆ Spam ಫೋಲ್ಡರ್ ಪರಿಶೀಲಿಸಿ.)',
      successNoEmailNote:
        'ತಕ್ಷಣ ಮಾಹಿತಿ ಬೇಕೇ? ಕೆಳಗಿನ ಬಟನ್ ಒತ್ತಿ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಚಾಟ್ ಮಾಡಿ.',
      whatsappCta: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಚಾಟ್ ಮಾಡಿ',
      sendAnotherBtn: 'ಮತ್ತೊಂದು ವಿಚಾರಣೆ ಕಳುಹಿಸಿ',
      errorTitle: 'ಸದ್ಯಕ್ಕೆ ವಿಚಾರಣೆ ಕಳುಹಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
      errorFallback:
        'ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಕೆಳಗಿನ "Gmail ಮೂಲಕ ಕಳುಹಿಸಿ" / ವಾಟ್ಸಾಪ್ ಬಳಸಿ.',
      validationErrors: {
        name: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
        phone: 'ದಯವಿಟ್ಟು ಮಾನ್ಯ 10 ಅಂಕಿಗಳ ಭಾರತೀಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
        email: 'ದಯವಿಟ್ಟು ಮಾನ್ಯ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ ಅಥವಾ ಖಾಲಿ ಬಿಡಿ.',
        village: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಗ್ರಾಮ ಅಥವಾ ಪಟ್ಟಣದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
        service: 'ದಯವಿಟ್ಟು ನಿಮಗೆ ಬೇಕಾದ ಸೇವೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
        message: 'ದಯವಿಟ್ಟು ಸಣ್ಣ ಸಂದೇಶವನ್ನು ಬರೆಯಿರಿ (ಕನಿಷ್ಠ 5 ಅಕ್ಷರಗಳು).',
        consent: 'ದಯವಿಟ್ಟು ಸಂಪರ್ಕಿಸಲು ಒಪ್ಪಿಗೆ ಪೆಟ್ಟಿಗೆಯನ್ನು ಗುರುತು ಹಾಕಿ.',
      },
      asideTitle: 'ಮುಂದೆ ಏನಾಗುತ್ತದೆ?',
      asideSteps: [
        'ನಿಮ್ಮ ವಿಚಾರಣೆ ನೇರವಾಗಿ ನಮ್ಮ ಕೇಂದ್ರದ ಇನ್‌ಬಾಕ್ಸ್‌ಗೆ ತಲುಪುತ್ತದೆ.',
        'ಇಮೇಲ್ ನೀಡಿದ್ದರೆ, ನಿಮಗೆ ತಕ್ಷಣ ಸ್ವಾಗತ ದೃಢೀಕರಣ ಸಿಗುತ್ತದೆ.',
        'ಅಗತ್ಯ ದಾಖಲೆಗಳ ಪಟ್ಟಿಯೊಂದಿಗೆ ನಾವು ಫೋನ್/ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಸಂಪರ್ಕಿಸುತ್ತೇವೆ.',
      ],
      privacyNote:
        'ನಾವು ಈ ವೆಬ್‌ಸೈಟ್ ಮೂಲಕ OTP, ಆಧಾರ್ ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ಪಿನ್ ಅನ್ನು ಎಂದಿಗೂ ಕೇಳುವುದಿಲ್ಲ.',
    },
    contact: {
      // PROOFREAD: Review contact labels
      eyebrow: 'ಭೇಟಿ ನೀಡಿ ಅಥವಾ ಸಂಪರ್ಕಿಸಿ',
      title: 'ಮಂದಕನಳ್ಳಿ, ಬೀದರ್‌ನಲ್ಲಿ ನಮ್ಮನ್ನು ಭೇಟಿಯಾಗಿ',
      subtitle: 'ಕೆಲಸದ ಸಮಯದಲ್ಲಿ ಭೇಟಿ ನೀಡಿ ಅಥವಾ ಬರುವ ಮೊದಲು ಅಗತ್ಯ ದಾಖಲೆಗಳಿಗಾಗಿ ಸಂದೇಶ ಕಳುಹಿಸಿ.',
      addressLabel: 'ವಿಳಾಸ',
      phoneLabel: 'ಫೋನ್',
      whatsappLabel: 'ವಾಟ್ಸಾಪ್',
      hoursLabel: 'ಕೆಲಸದ ಸಮಯ',
      ownerLabel: 'ಕೇಂದ್ರದ ಸಂಪರ್ಕ',
      callBtn: 'ಕರೆ ಮಾಡಿ',
      whatsappBtn: 'ವಾಟ್ಸಾಪ್ ಮಾಡಿ',
      directionsBtn: 'ಗೂಗಲ್ ಮ್ಯಾಪ್ ತೆರೆಯಿರಿ',
      mapTitle: 'ಮಂದಕನಳ್ಳಿ, ಬೀದರ್, ಕರ್ನಾಟಕ 585226 ತೋರಿಸುವ ಗೂಗಲ್ ಮ್ಯಾಪ್',
    },
    footer: {
      // PROOFREAD: Review footer text and disclaimer
      aboutText:
        'DEF ಫೌಂಡೇಶನ್ ನಿರ್ವಹಿಸುವ ಮಂದಕನಳ್ಳಿ, ಬೀದರ್‌ನ ನಿಮ್ಮ ಸ್ನೇಹಪರ ಮಲ್ಟಿ-ಸರ್ವೀಸ್ ಕೇಂದ್ರ. ನಮ್ಮ ಸಮುದಾಯಕ್ಕೆ ಯೋಜನೆಗಳು, ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಡಿಜಿಟಲ್ ಸೇವೆಗಳನ್ನು ಕಾಳಜಿಯಿಂದ ತಲುಪಿಸುತ್ತೇವೆ.',
      quickLinksTitle: 'ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು',
      servicesTitle: 'ಪ್ರಮುಖ ಸೇವೆಗಳು',
      contactTitle: 'ಸಂಪರ್ಕ',
      disclaimer:
        'ನಾವು ಸರ್ಕಾರಿ ಸೇವೆಗಳಿಗೆ ಸಹಾಯ ಒದಗಿಸುತ್ತೇವೆ. ಇದು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್ ಅಲ್ಲ.',
      madeWith: 'ನಮ್ಮ ಸಮುದಾಯಕ್ಕಾಗಿ ಕಾಳಜಿಯಿಂದ ನಿರ್ಮಿಸಲಾಗಿದೆ',
      copyright: 'ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
    },
    floating: {
      call: 'ಕರೆ',
      whatsapp: 'ವಾಟ್ಸಾಪ್',
      inquire: 'ವಿಚಾರಣೆ',
    },
  },
} as const;

export type TranslationDict = (typeof translations)['en'];
