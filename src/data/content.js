import lailaAlHadhramiPhoto from '../assets/people/laila-al-hadhrami.png';

export const routePaths = {
  home: '/',
  allBasmahs: '/all-basmahs',
  basmah1: '/basmah-1',
  basmah2: '/basmah-2',
  partners: '/partners',
  tickets: '/tickets',
  events: '/events',
  media: '/media',
  contact: '/contact',
};

const sharedImages = {
  hero: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=80',
  stage: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80',
  audience: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=80',
  workshop: 'https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=1200&q=80',
  networking: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80',
  camera: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80',
  speaker1: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=900&q=80',
  speaker2: lailaAlHadhramiPhoto,
  speaker3: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80',
  speaker4: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=900&q=80',
};

const socialLinks = [
  { platform: 'Instagram', url: 'https://instagram.com/wfcsummit', handle: '@wfcsummit' },
  { platform: 'LinkedIn', url: 'https://linkedin.com/company/women-future-cities', handle: 'women-future-cities' },
  { platform: 'X', url: 'https://x.com/wfcglobal', handle: '@wfcglobal' },
  { platform: 'YouTube', url: 'https://youtube.com/@WFCGlobal', handle: '@WFCGlobal' },
];

export const contentByLanguage = {
  en: {
    localeName: 'English',
    languageButton: 'AR',
    direction: 'ltr',
    brand: {
      name: 'Basmah',
      subtitle: 'Women Future Cities Initiative',
      shortDescription:
        'A premium event platform connecting leadership, innovation, and social impact through clear experiences.',
    },
    nav: {
      home: 'Home',
      allBasmahs: 'All Basmahs',
      basmah1: 'Basmah 1',
      basmah2: 'Basmah 2',
      sponsors: 'Partner With Us',
      tickets: 'Tickets',
      events: 'Events',
      media: 'Media',
      contact: 'Contact',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    actions: {
      exploreNow: 'Explore Now',
      seeDetails: 'See Details',
      viewGallery: 'View Gallery',
      contactTeam: 'Contact Team',
      discoverEvents: 'Discover Events',
      allBasmahs: 'All Basmahs',
      upcomingEdition: 'Upcoming Edition',
      joinUs: 'Join Us',
      exploreInitiatives: 'Explore Our Initiatives',
      viewServices: 'View Services',
      visitMediaCenter: 'Visit Media Center',
      bookTickets: 'Book Tickets',
      exploreEdition: 'Explore Previous Edition',
    },
    home: {
      hero: {
        eyebrow: 'Basmah Future Cities Summit | Muscat 2026',
        title: 'Basmah - Women Future Cities Summit & Awards',
        description:
          'Basmah is a leading strategic platform reflecting a full year of measurable achievements in future-city development, celebrating women’s leadership and trusted partner impact.',
        primaryCta: {
          label: 'Join Us',
          path: routePaths.contact,
        },
        secondaryCta: {
          label: 'Explore Our Initiatives',
          path: routePaths.events,
        },
        tertiaryCta: {
          label: 'All Basmahs',
          path: routePaths.allBasmahs,
        },
        badges: ['20-21 November 2026', 'Muscat, Oman', 'Official domain: cccities.net'],
        image: sharedImages.hero,
        floatingPanels: [
          {
            title: 'Future Tracks',
            text: 'Policy, innovation, investment, and media pathways aligned for measurable urban impact.',
          },
          {
            title: 'Leadership Awards',
            text: 'Recognizing women leaders and partners who advanced sustainable city transformation.',
          },
        ],
      },
      summitIntro: {
        eyebrow: 'About Basmah',
        title: 'Basmah',
        description:
          'Basmah is an initiative and events platform that highlights women-led impact in future cities through clear direction and practical execution.',
        secondaryDescription:
          'It brings partnerships, knowledge exchange, and implementation into one focused, premium, and easy-to-follow experience.',
        cta: {
          label: 'Learn About Basmah',
          path: routePaths.allBasmahs,
        },
      },
      leadership: {
        title: 'About Us',
        subtitle: 'Leadership Message',
        name: 'Ms. Laila Al Hadhrami',
        role: 'Founder and Chairwoman',
        initials: 'L',
        image: sharedImages.speaker2,
        message: [
          'Basmah - Women Future Cities Summit & Awards is a leading strategic platform that reflects a full year of tangible achievements in building future cities. The event celebrates the pivotal role of women in leading change and innovation, while highlighting the meaningful contributions of partners who supported the initiative and strengthened its sustainability.',
          'Following the remarkable success of the first edition, we are pleased to invite you to become partners in the second edition of Basmah Summit & Awards and continue this shared journey toward greater social impact and women’s leadership in the transformation toward smart and sustainable cities and communities.',
          'We are confident that continuing this partnership will expand the initiative’s impact and open new horizons for collaboration across sectors, supporting development goals and building more innovative and sustainable communities.',
        ],
      },
      whyNow: {
        title: 'Basmah Pillars',
        items: [
          {
            title: 'Strategic Direction',
            cue: 'Clear Focus',
            description: 'A practical direction focused on real progress, not broad messaging.',
          },
          {
            title: 'Community Impact',
            cue: 'Real Value',
            description: 'Programs connect institutions with people to create tangible outcomes.',
          },
          {
            title: 'Knowledge Exchange',
            cue: 'Actionable Insights',
            description: 'Structured sessions turn ideas into tools, partnerships, and actions.',
          },
        ],
      },
      impact: {
        eyebrow: 'Impact Metrics',
        title: 'Measured Impact from the Previous Edition',
        description: 'A proven performance baseline that supports the growth of Basmah 2.',
        stats: [
          { label: 'Participants from public and private sectors', value: '1800+' },
          { label: 'Sessions and execution workshops', value: '42' },
          { label: 'Award categories', value: '16' },
          { label: 'Winners from different governorates', value: '11' },
        ],
      },
      initiatives: {
        eyebrow: 'Initiatives',
        title: 'Programs and Strategic Offerings',
        description: 'Clear participation tracks that convert interest into practical collaboration.',
        cards: [
          {
            title: 'Strategic Services',
            description: 'Professional collaboration tracks for institutions contributing to future-city impact.',
            path: routePaths.partners,
            ctaLabel: 'View Services',
            image: sharedImages.networking,
          },
          {
            title: 'Summit Events',
            description: 'Panels, executive discussions, and practical workshops for actionable outcomes.',
            path: routePaths.events,
            ctaLabel: 'Explore Events',
            image: sharedImages.stage,
          },
          {
            title: 'Media Center',
            description: 'News, agreements coverage, reports, and leadership stories from the initiative ecosystem.',
            path: routePaths.media,
            ctaLabel: 'Visit Media Center',
            image: sharedImages.camera,
          },
        ],
      },
      featuredSpeakers: {
        eyebrow: 'Featured Speakers',
        title: 'Leadership Shaping the Next City Map',
        description: 'A curated lineup connecting strategy, policy, and execution.',
        items: [
          {
            name: 'Dr. Maryam Al Harthy',
            role: 'Urban Transformation Leadership',
            bio: 'Leads balanced urban policy programs that merge technology with social equity.',
            image: sharedImages.speaker1,
          },
          {
            name: 'Ms. Laila Al Hadhrami',
            role: 'Founder & Chairperson',
            bio: 'Guides Basmah’s long-term strategic direction and institutional growth.',
            image: sharedImages.speaker2,
          },
          {
            name: 'Dr. Seham Al Harthy',
            role: 'Advisory Board Member',
            bio: 'Bridges research insight with implementation across future-city tracks.',
            image: sharedImages.speaker3,
          },
          {
            name: 'Dr. Amer Al Rawahi',
            role: 'Advisory Board Member',
            bio: 'Supports collaboration frameworks that ensure continuity and measurable impact.',
            image: sharedImages.speaker4,
          },
        ],
      },
      basmahSection: {
        title: 'Basmah Editions',
        description: 'Quickly navigate between completed and upcoming editions with clear pathways.',
        items: [
          {
            title: 'Basmah 1',
            status: 'Completed Edition',
            summary: 'A launch moment that built regional trust and execution momentum.',
            date: '2025',
            image: sharedImages.stage,
            path: routePaths.basmah1,
          },
          {
            title: 'Basmah 2',
            status: 'Upcoming in October',
            summary: 'A broader edition focused on scale, partnerships, and applied opportunities.',
            date: 'October 2026',
            image: sharedImages.audience,
            path: routePaths.basmah2,
          },
        ],
      },
      basmah1Recap: {
        eyebrow: 'Basmah 1 Recap',
        title: 'A Launch Moment that Built Global Trust',
        description:
          'Award stories, execution workshops, strategic partner relations, and broad media coverage positioned Basmah 1 as a strong benchmark for the next chapter.',
        listTitle: 'Highlights',
        highlights: [
          'Four session formats: leadership dialogue, policy dialogue, practical workshops, and showcase platform.',
          'Wide regional and international media coverage.',
          'Strategic relationship network across public and private sectors.',
        ],
        cta: {
          label: 'Explore Previous Edition',
          path: routePaths.basmah1,
        },
      },
      sponsors: {
        eyebrow: 'Sponsors & Partners',
        title: 'Partners Expanding the Impact',
        description: 'A curated partnership structure with clear categories and activation outcomes.',
        categories: [
          {
            title: 'Strategic Partnership',
            note: 'Anchor institutions shaping long-term transformation',
            partners: [
              { name: 'UrbanTech Group', role: 'Urban transformation ecosystem partner' },
            ],
          },
          {
            title: 'Sponsor Tiers',
            note: 'Main contributors powering growth and delivery',
            partners: [
              { name: 'Oman Future Fund', role: 'Platinum sponsor for growth and innovation' },
              { name: 'CityAI Labs', role: 'Gold sponsor for smart-city technologies' },
              { name: 'Women in Mobility Network', role: 'Gold sponsor for inclusive mobility' },
            ],
          },
          {
            title: 'Ecosystem Partners',
            note: 'Media and knowledge partners amplifying visibility',
            partners: [
              { name: 'BuildNext', role: 'Innovation partner for implementation programs' },
              { name: 'Future Cities TV', role: 'Media partner for editorial coverage' },
              { name: 'Urban Policy Lab', role: 'Knowledge partner for policy insight' },
            ],
          },
        ],
        cta: {
          label: 'Become a Partner',
          path: routePaths.partners,
        },
      },
      eventsPreview: {
        title: 'Activities Snapshot',
        description: 'Program highlights designed for practical impact and participation clarity.',
        items: [
          {
            title: 'Leadership Panels',
            description: 'Moderated conversations around innovation, urban growth, and social inclusion.',
            image: sharedImages.stage,
          },
          {
            title: 'Hands-on Workshops',
            description: 'Practical sessions designed for implementation and direct knowledge transfer.',
            image: sharedImages.workshop,
          },
          {
            title: 'Networking Moments',
            description: 'Structured networking spaces that encourage long-term collaboration.',
            image: sharedImages.networking,
          },
        ],
      },
      mediaAndTickets: {
        cards: [
          {
            eyebrow: 'Media Center',
            title: 'Our News and Official Coverage',
            description: 'Track agreements, official visits, reports, and editorial updates from the platform.',
            ctaLabel: 'Visit Media Center',
            path: routePaths.media,
            variant: 'ghost',
            meta: ['Press briefings', 'Leadership stories', 'Signed agreements'],
            points: [
              'Agreements and signing updates',
              'Leadership stories and editorials',
              'Official reports and media assets',
            ],
          },
          {
            eyebrow: 'Tickets',
            title: 'Tickets Are Now Available',
            description: 'Choose the right pass and join the summit and awards journey in Muscat.',
            ctaLabel: 'Book Tickets',
            path: routePaths.tickets,
            variant: 'primary',
            meta: ['Individual', 'VIP', 'Student'],
            points: [
              'Individual, VIP, and student access',
              'Early registration priority',
              'Guided participation support',
            ],
          },
        ],
      },
      mediaPreview: {
        title: 'Visual Snapshot',
        description: 'Supporting visuals reflecting summit atmosphere, collaboration tracks, and networking moments.',
        items: [sharedImages.camera, sharedImages.stage, sharedImages.audience, sharedImages.workshop],
      },
      finalCta: {
        title: 'Ready to Be Part of Basmah?',
        description:
          'Join the summit journey, explore initiatives, and connect with the Basmah team for partnerships and participation.',
      },
    },
    partners: {
      title: 'Sponsors & Partners',
      description:
        'Basmah partnerships are structured to create sustained value, visible contribution, and measurable implementation outcomes.',
      leadTitle: 'Build visible impact with Basmah',
      leadDescription:
        'Partnerships are designed around activation, co-created content, and measurable public value.',
      pillars: [
        {
          title: 'Strategic Alignment',
          description: 'Partnership tracks are aligned with summit outcomes, not just branding visibility.',
        },
        {
          title: 'Execution Pathways',
          description: 'Each partner profile maps into practical activities, sessions, media, or knowledge outputs.',
        },
        {
          title: 'Long-Term Impact',
          description: 'The model is designed for continuity beyond one edition through measurable milestones.',
        },
      ],
      ctaTitle: 'Ready to sponsor or partner?',
      ctaText: 'Share your goals and we will prepare the right partnership package for your team.',
      ctaLabel: 'Start Partnership Discussion',
      ctaPath: routePaths.contact,
    },
    allBasmahs: {
      title: 'All Basmahs',
      description: 'Browse all editions from one page and jump directly to each experience.',
      cards: [
        {
          title: 'Basmah 1',
          description: 'Explore the first edition journey, highlights, and key outcomes.',
          tag: 'Archive',
          image: sharedImages.stage,
          path: routePaths.basmah1,
        },
        {
          title: 'Basmah 2',
          description: 'Preview the upcoming October edition with tracks and participation paths.',
          tag: 'Upcoming',
          image: sharedImages.audience,
          path: routePaths.basmah2,
        },
      ],
    },
    basmah1: {
      title: 'Basmah 1',
      subtitle: 'Edition Recap',
      description:
        'The first edition introduced Basmah as a clear and trusted platform connecting leadership and innovation.',
      momentsEyebrow: 'Edition moments',
      momentsTitle: 'Moments that shaped the launch',
      momentsDescription:
        'A concise look at the experiences that turned the first edition into a credible platform for what comes next.',
      metrics: [
        { label: 'Sessions', value: '18' },
        { label: 'Speakers', value: '42' },
        { label: 'Attendees', value: '1,200+' },
        { label: 'Media Mentions', value: '70+' },
      ],
      cards: [
        {
          title: 'Opening Forum',
          description: 'A strong opening discussion on city innovation and future-ready leadership.',
          image: sharedImages.stage,
        },
        {
          title: 'Practical Workshops',
          description: 'Interactive workshops focused on policy, entrepreneurship, and sustainability.',
          image: sharedImages.workshop,
        },
        {
          title: 'Recognition Moment',
          description: 'Honoring impactful projects and cross-sector partnerships from the edition.',
          image: sharedImages.camera,
        },
      ],
    },
    basmah2: {
      title: 'Basmah 2',
      subtitle: 'Upcoming in October',
      description:
        'The next edition is scheduled for October 2026 with a broader agenda and richer activity design.',
      details: [
        { label: 'Date', value: 'October 2026' },
        { label: 'Location', value: 'Muscat, Oman' },
        { label: 'Format', value: 'Summit + Activities + Media Program' },
      ],
      tracks: [
        {
          title: 'Future Leadership',
          description: 'Vision sessions with decision-makers and strategic leaders.',
        },
        {
          title: 'Urban Innovation',
          description: 'Case studies and practical tracks for technology-enabled city futures.',
        },
        {
          title: 'Community Labs',
          description: 'Interactive spaces connecting participants, partners, and field experts.',
        },
      ],
      ctaTitle: 'Ready to join Basmah 2?',
      ctaText: 'Reserve your place early and receive updates as the full agenda is announced.',
    },
    events: {
      title: 'Events & Activities',
      description:
        'Explore curated activities built for learning, collaboration, and practical outcomes.',
      items: [
        {
          title: 'Panel Sessions',
          description: 'Short, high-impact discussions moderated with clear thematic flow.',
          image: sharedImages.stage,
        },
        {
          title: 'Applied Workshops',
          description: 'Skill-based sessions designed to produce actionable next steps.',
          image: sharedImages.workshop,
        },
        {
          title: 'Networking Program',
          description: 'Structured networking experiences for institutions and contributors.',
          image: sharedImages.networking,
        },
        {
          title: 'Special Features',
          description: 'Recognition moments, media interactions, and initiative announcements.',
          image: sharedImages.camera,
        },
      ],
    },
    media: {
      eyebrow: 'Official Media',
      title: 'Media Center',
      description:
        'An editorial media hub documenting Basmah through official coverage, visual stories, and selected moments from the initiative ecosystem.',
      stats: [
        { value: 'Official', label: 'Coverage' },
        { value: 'Visual', label: 'Archive' },
        { value: 'Press', label: 'Highlights' },
      ],
      featuredLabel: 'Featured Media',
      featuredTitle: 'A visual record of leadership, partnership, and future-city impact.',
      featuredDescription:
        'Explore curated moments from the stage, workshops, media interactions, and behind-the-scenes atmosphere that shape the Basmah story.',
      galleryTitle: 'Curated Visual Archive',
      galleryDescription:
        'Browse selected media by theme for a clearer view of the summit experience and its official storytelling.',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'stage', label: 'Stage' },
        { id: 'moments', label: 'Moments' },
        { id: 'coverage', label: 'Coverage' },
        { id: 'behind', label: 'Behind the Scenes' },
      ],
      gallery: [sharedImages.stage, sharedImages.audience, sharedImages.workshop, sharedImages.networking, sharedImages.camera, sharedImages.hero],
      galleryItems: [
        {
          title: 'Future Cities Main Stage',
          label: 'Official Coverage',
          category: 'stage',
          image: sharedImages.stage,
          caption: 'Keynotes, announcements, and institutional conversations from the Basmah platform.',
        },
        {
          title: 'Media Interviews',
          label: 'Press Moment',
          category: 'coverage',
          image: sharedImages.audience,
          caption: 'Press-ready scenes that capture the public voice and editorial momentum of the summit.',
        },
        {
          title: 'Executive Workshops',
          label: 'Event Moment',
          category: 'moments',
          image: sharedImages.workshop,
          caption: 'Practical discussions where ideas become implementation tracks and partner actions.',
        },
        {
          title: 'Partnership Exchange',
          label: 'Behind the Scenes',
          category: 'behind',
          image: sharedImages.networking,
          caption: 'Relationship-building moments connecting institutions, leaders, and future-city contributors.',
        },
        {
          title: 'Official Media Desk',
          label: 'Coverage',
          category: 'coverage',
          image: sharedImages.camera,
          caption: 'A focused editorial lens on agreements, updates, and milestone announcements.',
        },
        {
          title: 'Basmah Visual Identity',
          label: 'Visual Archive',
          category: 'moments',
          image: sharedImages.hero,
          caption: 'Atmospheric visuals that communicate the premium, clear, and purposeful Basmah experience.',
        },
      ],
      spotlight: {
        eyebrow: 'Media Spotlight',
        title: 'Official storytelling with a refined visual standard',
        description:
          'The media center brings together photography, editorial coverage, and documented moments in one accessible archive for partners, press, and participants.',
        points: ['Official summit coverage', 'Curated visual moments', 'Partner and press highlights'],
      },
      pressItems: [
        {
          title: 'Official Releases',
          description: 'Structured updates for announcements, agreements, and milestone partnerships.',
        },
        {
          title: 'Press Coverage',
          description: 'Editorial-ready highlights that support media partners and institutional communication.',
        },
        {
          title: 'Visual Stories',
          description: 'Selected photography that documents the atmosphere, leadership, and impact of Basmah.',
        },
      ],
      previewLabel: 'Open preview',
      closePreview: 'Close preview',
    },
    tickets: {
      title: 'Tickets',
      description:
        'Select your attendance package and secure a premium summit experience in Muscat.',
      packages: [
        {
          title: 'Individual',
          subtitle: 'For independent professionals',
          features: ['Full-day summit access', 'Session and workshop entry', 'Digital participation kit'],
          ctaLabel: 'Book Individual',
        },
        {
          title: 'VIP',
          subtitle: 'For leaders and executive guests',
          features: ['Priority seating and reception', 'VIP networking lounge', 'Priority support and registration desk'],
          ctaLabel: 'Book VIP',
          featured: true,
        },
        {
          title: 'Student',
          subtitle: 'For universities and youth delegates',
          features: ['Discounted pass', 'Learning tracks access', 'Career and mentorship touchpoints'],
          ctaLabel: 'Book Student',
        },
      ],
      supportTitle: 'Need group registration or sponsorship bundle?',
      supportText: 'Our team can curate attendance and partnership packages for institutions.',
      supportCta: {
        label: 'Contact Ticket Desk',
        path: routePaths.contact,
      },
    },
    contact: {
      title: 'Contact Basmah',
      description:
        'Reach out for partnerships, activity participation, media coordination, or general support.',
      introTitle: 'Let us build your participation path',
      introDescription:
        'Speak with the Basmah team for tickets, sponsorships, media requests, or institutional collaboration.',
      channels: [
        { label: 'Email', value: 'info@cccities.net', icon: 'email' },
        { label: 'Phone', value: '77324367', icon: 'phone' },
        { label: 'Location', value: 'مسقط، سلطنة عمان', icon: 'location' },
      ],
      form: {
        name: 'Full Name',
        email: 'Email Address',
        message: 'Your Message',
        submit: 'Send Message',
        success: 'Message received. We will contact you soon.',
      },
      quickLinks: [
        { label: 'Book Tickets', path: routePaths.tickets },
        { label: 'Partner With Us', path: routePaths.partners },
      ],
    },
    footer: {
      quickLinks: 'Quick Links',
      contact: 'Contact',
      social: 'Follow Basmah',
      rights: 'All rights reserved.',
    },
    social: {
      links: socialLinks,
    },
    theme: {
      label: 'Theme mode',
      light: 'Light',
      dark: 'Dark',
      switchToDark: 'Switch to dark mode',
      switchToLight: 'Switch to light mode',
    },
    notFound: {
      title: 'Page not found',
      description: 'The page you are looking for does not exist.',
      cta: 'Back to Home',
    },
  },
  ar: {
    localeName: 'العربية',
    languageButton: 'EN',
    direction: 'rtl',
    brand: {
      name: 'بصمة',
      subtitle: 'مبادرة نساء مدن المستقبل',
      shortDescription:
        'منصة فعاليات راقية تربط بين القيادة والابتكار والأثر المجتمعي ضمن تجربة واضحة وسهلة.',
    },
    nav: {
      home: 'الرئيسية',
      allBasmahs: 'جميع البصمات',
      basmah1: 'بصمة 1',
      basmah2: 'بصمة 2',
      sponsors: 'كن شريكًا',
      tickets: 'التذاكر',
      events: 'الفعاليات',
      media: 'الإعلام',
      contact: 'تواصل معنا',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
    },
    actions: {
      exploreNow: 'استكشف الآن',
      seeDetails: 'عرض التفاصيل',
      viewGallery: 'عرض المعرض',
      contactTeam: 'تواصل مع الفريق',
      discoverEvents: 'استعرض الفعاليات',
      allBasmahs: 'جميع البصمات',
      upcomingEdition: 'النسخة القادمة',
      joinUs: 'شارك معنا',
      exploreInitiatives: 'تعرف على مبادراتنا',
      viewServices: 'عرض الخدمات',
      visitMediaCenter: 'زيارة المركز الإعلامي',
      bookTickets: 'احجز تذكرتك',
      exploreEdition: 'استكشف النسخة السابقة',
    },
    home: {
      hero: {
        eyebrow: 'قمة بصمة لمدن المستقبل | مسقط 2026',
        title: 'قمة وجوائز نساء مدن المستقبل - بصمة',
        description:
          'تعد بصمة منصة استراتيجية رائدة تجسّد حصاد عام كامل من الإنجازات الملموسة في مسيرة بناء مدن المستقبل، مع إبراز الدور المحوري للمرأة والشركاء الداعمين للاستدامة.',
        primaryCta: {
          label: 'شارك معنا',
          path: routePaths.contact,
        },
        secondaryCta: {
          label: 'تعرف على مبادراتنا',
          path: routePaths.events,
        },
        tertiaryCta: {
          label: 'جميع البصمات',
          path: routePaths.allBasmahs,
        },
        badges: ['20-21 نوفمبر 2026', 'مسقط، سلطنة عُمان', 'النطاق الرسمي: cccities.net'],
        image: sharedImages.hero,
        floatingPanels: [
          {
            title: 'Future Tracks',
            text: 'مسارات القمة تجمع السياسات والابتكار والاستثمار والإعلام ضمن أثر حضري قابل للقياس.',
          },
          {
            title: 'Women Leadership Awards',
            text: 'تكريم القيادات النسائية والشركاء الذين قادوا التحول الحضري المستدام.',
          },
        ],
      },
      summitIntro: {
        eyebrow: 'عن بصمة',
        title: 'بصمة',
        description:
          'بصمة منصة مبادرة وفعاليات تُبرز أثر المرأة في مدن المستقبل عبر اتجاه واضح وتنفيذ عملي.',
        secondaryDescription:
          'تجمع الشراكات والتبادل المعرفي والتنفيذ في تجربة مركزة وراقية وسهلة المتابعة.',
        cta: {
          label: 'تعرّف على بصمة',
          path: routePaths.allBasmahs,
        },
      },
      leadership: {
        title: 'من نحن',
        subtitle: 'كلمة الإدارة',
        name: 'الأستاذة ليلى الحضرمية',
        role: 'المؤسس ورئيس مجلس الإدارة',
        initials: 'ل',
        image: sharedImages.speaker2,
        message: [
          'تُعد قمة وجوائز نساء مدن المستقبل – بصمة منصة استراتيجية رائدة تجسّد حصاد عام كامل من الإنجازات الملموسة في مسيرة بناء مدن المستقبل، حيث يحتفي هذا الحدث بالدور المحوري للمرأة في قيادة التغيير والابتكار، كما يسلّط الضوء على المساهمات النوعية للشركاء الذين أسهموا في دعم المبادرة وتعزيز استدامتها.',
          'وبعد النجاح الكبير الذي حققته النسخة الأولى من القمة، يسعدنا أن نمد لكم الدعوة لتكونوا شركاء في النسخة الثانية من قمة وجوائز بصمة، ومواصلة هذه المسيرة المشتركة نحو تعظيم الأثر المجتمعي وتمكين المرأة في قيادة التحول نحو مدن ومجتمعات ذكية ومستدامة.',
          'ونحن على ثقة بأن استمرار هذه الشراكة سيسهم في توسيع أثر المبادرة وفتح آفاق جديدة للتعاون بين مختلف القطاعات، بما يعزز تحقيق الأهداف التنموية وبناء مجتمعات أكثر ابتكارًا واستدامة.',
        ],
      },
      whyNow: {
        title: 'مرتكزات بصمة',
        items: [
          {
            title: 'اتجاه استراتيجي',
            cue: 'اتجاه واضح',
            description: 'رؤية عملية تركز على الإنجاز الواقعي بدل الرسائل العامة.',
          },
          {
            title: 'أثر مجتمعي',
            cue: 'أثر واقعي',
            description: 'برامج تربط المؤسسات بالأفراد لصناعة نتائج ملموسة.',
          },
          {
            title: 'تبادل معرفي',
            cue: 'معرفة عملية',
            description: 'جلسات منظمة تحوّل الأفكار إلى أدوات وعلاقات وخطط.',
          },
        ],
      },
      impact: {
        eyebrow: 'مؤشرات الأثر',
        title: 'أثر ملموس عبر النسخة السابقة',
        description: 'خط أساس موثّق يدعم الانتقال إلى نسخة أكثر عمقًا وتأثيرًا.',
        stats: [
          { label: 'مشاركة من القطاعين العام والخاص', value: '+1800' },
          { label: 'جلسة وورشة تنفيذية', value: '42' },
          { label: 'جائزة ضمن مسارات متعددة', value: '16' },
          { label: 'فائزة من محافظات مختلفة', value: '11' },
        ],
      },
      initiatives: {
        eyebrow: 'المبادرات',
        title: 'محاور البرامج والخدمات الاستراتيجية',
        description: 'مسارات واضحة تحوّل الاهتمام إلى مشاركة تنفيذية حقيقية.',
        cards: [
          {
            title: 'الخدمات الاستراتيجية',
            description: 'مسارات تعاون احترافية للجهات التي تسهم في أثر مدن المستقبل.',
            path: routePaths.partners,
            ctaLabel: 'عرض الخدمات',
            image: sharedImages.networking,
          },
          {
            title: 'فعاليات القمة',
            description: 'جلسات وحوارات تنفيذية وورش عملية تُنتج نتائج قابلة للتطبيق.',
            path: routePaths.events,
            ctaLabel: 'استعرض الفعاليات',
            image: sharedImages.stage,
          },
          {
            title: 'المركز الإعلامي',
            description: 'تغطيات الاتفاقيات، الأخبار الرسمية، والتقارير ضمن منظومة المبادرة.',
            path: routePaths.media,
            ctaLabel: 'زيارة المركز الإعلامي',
            image: sharedImages.camera,
          },
        ],
      },
      featuredSpeakers: {
        eyebrow: 'المتحدثون البارزون',
        title: 'قيادات ترسم خارطة المدن القادمة',
        description: 'نخبة تجمع بين الرؤية والسياسات والتنفيذ العملي.',
        items: [
          {
            name: 'د. مريم الحارثية',
            role: 'قيادة التحول الحضري',
            bio: 'تقود برامج سياسات حضرية متوازنة تدمج التقنية مع العدالة المجتمعية.',
            image: sharedImages.speaker1,
          },
          {
            name: 'الأستاذة ليلى الحضرمية',
            role: 'المؤسس ورئيس مجلس الإدارة',
            bio: 'تقود الاتجاه الاستراتيجي طويل المدى لمنصة بصمة وتعزز نموها المؤسسي.',
            image: sharedImages.speaker2,
          },
          {
            name: 'د. سهام الحارثية',
            role: 'عضو المجلس الاستشاري',
            bio: 'تربط بين المعرفة البحثية والتنفيذ الفعلي في مسارات المدن المستقبلية.',
            image: sharedImages.speaker3,
          },
          {
            name: 'د. عامر الرواسي',
            role: 'عضو المجلس الاستشاري',
            bio: 'يسهم في تصميم أطر تعاون تضمن الاستمرارية والأثر القابل للقياس.',
            image: sharedImages.speaker4,
          },
        ],
      },
      basmahSection: {
        title: 'نسخ بصمة',
        description: 'انتقل بسرعة بين النسخة المنجزة والنسخة القادمة بمسارات واضحة.',
        items: [
          {
            title: 'بصمة 1',
            status: 'نسخة مكتملة',
            summary: 'لحظة انطلاق قوية رسخت الثقة الإقليمية والزخم التنفيذي.',
            date: '2025',
            image: sharedImages.stage,
            path: routePaths.basmah1,
          },
          {
            title: 'بصمة 2',
            status: 'قادمة في أكتوبر',
            summary: 'نسخة أوسع تركّز على الشراكات النوعية وفرص الأثر على نطاق أكبر.',
            date: 'أكتوبر 2026',
            image: sharedImages.audience,
            path: routePaths.basmah2,
          },
        ],
      },
      basmah1Recap: {
        eyebrow: 'ملخص بصمة 1',
        title: 'بصمة 1: لحظة انطلاق صنعت ثقة عالمية',
        description:
          'قصص التكريم، الورش التنفيذية، علاقات الشركاء، والتغطية الإعلامية الواسعة جعلت النسخة الأولى مرجعية تمهد لفصل أكثر تأثيرًا.',
        listTitle: 'أبرز النقاط',
        highlights: [
          'أربعة أنماط جلسات: حوار قيادي، حوار سياسات، ورش تطبيقية، ومنصة عروض.',
          'تغطية إعلامية إقليمية ودولية واسعة.',
          'شبكة علاقات استراتيجية بين القطاعين الحكومي والخاص.',
        ],
        cta: {
          label: 'استكشف النسخة السابقة',
          path: routePaths.basmah1,
        },
      },
      sponsors: {
        eyebrow: 'الرعاة والشركاء',
        title: 'شركاء يوسّعون الأثر',
        description: 'منظومة شراكة احترافية بفئات واضحة وتفعيل نوعي لكل شريك.',
        categories: [
          {
            title: 'الشراكة الاستراتيجية',
            note: 'جهات رئيسية تقود الأثر الحضري طويل المدى',
            partners: [
              { name: 'UrbanTech Group', role: 'شريك منظومة التحول الحضري' },
            ],
          },
          {
            title: 'فئات الرعاية',
            note: 'داعمون أساسيون لمسارات القمة والتنفيذ',
            partners: [
              { name: 'Oman Future Fund', role: 'الراعي البلاتيني لدعم النمو والابتكار' },
              { name: 'CityAI Labs', role: 'الراعي الذهبي لتقنيات المدن الذكية' },
              { name: 'Women in Mobility Network', role: 'الراعي الذهبي لتمكين التنقل الشامل' },
            ],
          },
          {
            title: 'شركاء المنظومة',
            note: 'شركاء الإعلام والمعرفة لتعزيز الانتشار والمصداقية',
            partners: [
              { name: 'BuildNext', role: 'شريك الابتكار للبرامج التطبيقية' },
              { name: 'Future Cities TV', role: 'الشريك الإعلامي للتغطية التحريرية' },
              { name: 'Urban Policy Lab', role: 'الشريك المعرفي للإسناد السياساتي' },
            ],
          },
        ],
        cta: {
          label: 'كن شريكًا مع بصمة',
          path: routePaths.partners,
        },
      },
      eventsPreview: {
        title: 'لقطة من الأنشطة',
        description: 'برنامج فعاليات مصمم للأثر التطبيقي وسهولة المشاركة.',
        items: [
          {
            title: 'جلسات قيادية',
            description: 'حوارات مركزة حول الابتكار الحضري والتمكين والتأثير.',
            image: sharedImages.stage,
          },
          {
            title: 'ورش تطبيقية',
            description: 'ورش عملية لنقل المعرفة وتحويلها إلى خطوات تنفيذية.',
            image: sharedImages.workshop,
          },
          {
            title: 'مساحات تشبيك',
            description: 'لقاءات منظمة تبني علاقات تعاون مستدامة بين المشاركين.',
            image: sharedImages.networking,
          },
        ],
      },
      mediaAndTickets: {
        cards: [
          {
            eyebrow: 'المركز الإعلامي',
            title: 'أخبارنا وتغطيتنا الرسمية',
            description: 'تابع الاتفاقيات والزيارات والتقارير والتحديثات التحريرية من المنصة.',
            ctaLabel: 'زيارة المركز الإعلامي',
            path: routePaths.media,
            variant: 'ghost',
            meta: ['إحاطات صحفية', 'قصص قيادية', 'اتفاقيات موقعة'],
            points: [
              'تحديثات الاتفاقيات والتوقيعات',
              'قصص القيادات والمحتوى التحريري',
              'تقارير رسمية ومواد إعلامية',
            ],
          },
          {
            eyebrow: 'التذاكر',
            title: 'التذاكر متاحة الآن',
            description: 'اختر باقتك وابدأ رحلة المشاركة في القمة والجوائز في مسقط.',
            ctaLabel: 'احجز تذكرتك',
            path: routePaths.tickets,
            variant: 'primary',
            meta: ['فردي', 'VIP', 'طلاب'],
            points: [
              'باقات فردية وVIP وطلاب',
              'أولوية التسجيل المبكر',
              'دعم إرشادي قبل المشاركة',
            ],
          },
        ],
      },
      mediaPreview: {
        title: 'لقطة بصرية',
        description: 'محتوى بصري يوثق أجواء القمة ومسارات التعاون والتشبيك.',
        items: [sharedImages.camera, sharedImages.stage, sharedImages.audience, sharedImages.workshop],
      },
      finalCta: {
        title: 'جاهز لتكون جزءًا من بصمة؟',
        description:
          'انضم إلى رحلة القمة، استكشف المبادرات، وتواصل مع فريق بصمة للشراكات وفرص المشاركة.',
      },
    },
    partners: {
      title: 'الرعاة والشركاء',
      description:
        'شراكات بصمة مصممة لصناعة قيمة مستدامة ومساهمة واضحة ونتائج تنفيذية قابلة للقياس.',
      leadTitle: 'صمّم حضورًا نوعيًا عبر شراكة مع بصمة',
      leadDescription:
        'مسارات الشراكة مبنية على التفعيل الحقيقي، وصناعة محتوى مشترك، وأثر قابل للمتابعة.',
      pillars: [
        {
          title: 'مواءمة استراتيجية',
          description: 'تُبنى مسارات الشراكة على مخرجات القمة الفعلية وليس على الظهور البصري فقط.',
        },
        {
          title: 'مسارات تنفيذ',
          description: 'كل شريك يرتبط بأنشطة وجلسات ومخرجات إعلامية أو معرفية قابلة للتفعيل.',
        },
        {
          title: 'أثر طويل المدى',
          description: 'النموذج مصمم للاستمرارية بعد كل نسخة عبر محطات واضحة وقابلة للمتابعة.',
        },
      ],
      ctaTitle: 'جاهز للرعاية أو الشراكة؟',
      ctaText: 'شاركنا أهداف جهتك وسنقترح باقة الشراكة الأنسب لفريقك.',
      ctaLabel: 'ابدأ نقاش الشراكة',
      ctaPath: routePaths.contact,
    },
    allBasmahs: {
      title: 'جميع البصمات',
      description: 'استعرض كل النسخ من صفحة واحدة وانتقل مباشرة للتفاصيل.',
      cards: [
        {
          title: 'بصمة 1',
          description: 'تعرف على رحلة النسخة الأولى وأبرز النتائج واللحظات.',
          tag: 'الأرشيف',
          image: sharedImages.stage,
          path: routePaths.basmah1,
        },
        {
          title: 'بصمة 2',
          description: 'اطّلع على النسخة القادمة في أكتوبر ومسارات المشاركة.',
          tag: 'قريبًا',
          image: sharedImages.audience,
          path: routePaths.basmah2,
        },
      ],
    },
    basmah1: {
      title: 'بصمة 1',
      subtitle: 'ملخص النسخة الأولى',
      description:
        'قدمت النسخة الأولى من بصمة انطلاقة واضحة للمنصة وربطت بين القيادة والابتكار والأثر.',
      momentsEyebrow: 'محطات النسخة',
      momentsTitle: 'محطات صنعت الانطلاقة',
      momentsDescription:
        'نظرة مركزة على التجارب التي جعلت النسخة الأولى منصة موثوقة للفصل القادم.',
      metrics: [
        { label: 'الجلسات', value: '18' },
        { label: 'المتحدثون', value: '42' },
        { label: 'الحضور', value: '+1200' },
        { label: 'الظهور الإعلامي', value: '+70' },
      ],
      cards: [
        {
          title: 'منتدى الافتتاح',
          description: 'بداية قوية ناقشت الابتكار الحضري والقيادة المستقبلية.',
          image: sharedImages.stage,
        },
        {
          title: 'الورش التطبيقية',
          description: 'ورش عملية في السياسات وريادة الأعمال والاستدامة.',
          image: sharedImages.workshop,
        },
        {
          title: 'لحظة التكريم',
          description: 'تقدير المشاريع والشراكات ذات الأثر في النسخة الأولى.',
          image: sharedImages.camera,
        },
      ],
    },
    basmah2: {
      title: 'بصمة 2',
      subtitle: 'النسخة القادمة في أكتوبر',
      description:
        'النسخة القادمة مجدولة في أكتوبر 2026 بأجندة أوسع وتجربة أنشطة أكثر ثراءً.',
      details: [
        { label: 'التاريخ', value: 'أكتوبر 2026' },
        { label: 'الموقع', value: 'مسقط، عُمان' },
        { label: 'الصيغة', value: 'قمة + أنشطة + برنامج إعلامي' },
      ],
      tracks: [
        {
          title: 'القيادة المستقبلية',
          description: 'جلسات رؤية مع قيادات وصناع قرار وشركاء استراتيجيين.',
        },
        {
          title: 'الابتكار الحضري',
          description: 'دراسات تطبيقية حول الحلول الذكية لمدن المستقبل.',
        },
        {
          title: 'مختبرات المجتمع',
          description: 'مساحات تفاعلية تربط المشاركين بالشركاء والخبراء.',
        },
      ],
      ctaTitle: 'جاهز للمشاركة في بصمة 2؟',
      ctaText: 'احجز مبكرًا وتابع تحديثات الأجندة فور إعلانها رسميًا.',
    },
    events: {
      title: 'الفعاليات والأنشطة',
      description:
        'استكشف أنشطة مصممة للتعلم والتعاون وصناعة نتائج عملية.',
      items: [
        {
          title: 'جلسات حوارية',
          description: 'حوارات مركزة بتنسيق واضح ومحاور استراتيجية.',
          image: sharedImages.stage,
        },
        {
          title: 'ورش تطبيقية',
          description: 'ورش مهارية تنتج خطوات تنفيذ قابلة للقياس.',
          image: sharedImages.workshop,
        },
        {
          title: 'برنامج التشبيك',
          description: 'تجارب تشبيك منظمة للجهات المشاركة والمبادرات.',
          image: sharedImages.networking,
        },
        {
          title: 'فعاليات خاصة',
          description: 'فقرات تكريم وتغطية إعلامية وإعلانات مهمة للمبادرة.',
          image: sharedImages.camera,
        },
      ],
    },
    media: {
      eyebrow: 'الإعلام الرسمي',
      title: 'المركز الإعلامي',
      description:
        'مركز إعلامي تحريري يوثق بصمة عبر التغطيات الرسمية والقصص البصرية ولحظات مختارة من منظومة المبادرة.',
      stats: [
        { value: 'رسمي', label: 'تغطيات' },
        { value: 'بصري', label: 'أرشيف' },
        { value: 'صحفي', label: 'مواد' },
      ],
      featuredLabel: 'أبرز المواد',
      featuredTitle: 'سجل بصري للقيادة والشراكات وأثر مدن المستقبل.',
      featuredDescription:
        'استعرض لقطات مختارة من المسرح والورش والتغطيات الإعلامية وما خلف الكواليس ضمن قصة بصمة.',
      galleryTitle: 'الأرشيف البصري المختار',
      galleryDescription:
        'تصفح المواد حسب المحور لتكوين صورة أوضح عن تجربة القمة وسردها الإعلامي الرسمي.',
      filters: [
        { id: 'all', label: 'الكل' },
        { id: 'stage', label: 'المسرح' },
        { id: 'moments', label: 'اللحظات' },
        { id: 'coverage', label: 'التغطيات' },
        { id: 'behind', label: 'خلف الكواليس' },
      ],
      gallery: [sharedImages.stage, sharedImages.audience, sharedImages.workshop, sharedImages.networking, sharedImages.camera, sharedImages.hero],
      galleryItems: [
        {
          title: 'المسرح الرئيسي لمدن المستقبل',
          label: 'تغطية رسمية',
          category: 'stage',
          image: sharedImages.stage,
          caption: 'كلمات رئيسية وإعلانات وحوارات مؤسسية من منصة بصمة.',
        },
        {
          title: 'لقاءات إعلامية',
          label: 'لحظة صحفية',
          category: 'coverage',
          image: sharedImages.audience,
          caption: 'مشاهد إعلامية تلتقط صوت الحضور والزخم التحريري للقمة.',
        },
        {
          title: 'ورش تنفيذية',
          label: 'لحظة فعالية',
          category: 'moments',
          image: sharedImages.workshop,
          caption: 'نقاشات عملية تتحول فيها الأفكار إلى مسارات تنفيذ وشراكات.',
        },
        {
          title: 'تبادل الشراكات',
          label: 'خلف الكواليس',
          category: 'behind',
          image: sharedImages.networking,
          caption: 'لحظات بناء العلاقات بين المؤسسات والقيادات ومساهمي مدن المستقبل.',
        },
        {
          title: 'منصة الإعلام الرسمي',
          label: 'تغطية',
          category: 'coverage',
          image: sharedImages.camera,
          caption: 'عدسة تحريرية مركزة على الاتفاقيات والتحديثات والمحطات المهمة.',
        },
        {
          title: 'هوية بصمة البصرية',
          label: 'أرشيف بصري',
          category: 'moments',
          image: sharedImages.hero,
          caption: 'مشاهد تعكس تجربة بصمة الراقية والواضحة والهادفة.',
        },
      ],
      spotlight: {
        eyebrow: 'إضاءة إعلامية',
        title: 'سرد رسمي بمعيار بصري رفيع',
        description:
          'يجمع المركز الإعلامي الصور والتغطيات واللحظات الموثقة في أرشيف واضح يخدم الشركاء والإعلام والمشاركين.',
        points: ['تغطية رسمية للقمة', 'لحظات بصرية مختارة', 'مواد للشركاء والإعلام'],
      },
      pressItems: [
        {
          title: 'بيانات رسمية',
          description: 'تحديثات منظمة للإعلانات والاتفاقيات والشراكات المهمة.',
        },
        {
          title: 'تغطيات صحفية',
          description: 'مواد تحريرية تدعم الشركاء الإعلاميين والتواصل المؤسسي.',
        },
        {
          title: 'قصص بصرية',
          description: 'صور مختارة توثق أجواء بصمة وقيادتها وأثرها.',
        },
      ],
      previewLabel: 'عرض المعاينة',
      closePreview: 'إغلاق المعاينة',
    },
    tickets: {
      title: 'التذاكر',
      description:
        'اختر فئة الحضور المناسبة واحجز تجربة مشاركة راقية في قمة بصمة بمسقط.',
      packages: [
        {
          title: 'فردي',
          subtitle: 'للمشاركين الأفراد والمهنيين',
          features: ['دخول كامل ليوم القمة', 'الوصول للجلسات والورش', 'حزمة مشاركة رقمية'],
          ctaLabel: 'احجز فئة فردي',
        },
        {
          title: 'VIP',
          subtitle: 'للقيادات والضيوف التنفيذيين',
          features: ['مقاعد أولوية واستقبال خاص', 'دخول صالة التشبيك الخاصة', 'خدمة متابعة وتسجيل أولوية'],
          ctaLabel: 'احجز فئة VIP',
          featured: true,
        },
        {
          title: 'طلاب',
          subtitle: 'للجامعات والمشاركين الشباب',
          features: ['سعر مدعوم للطلبة', 'الدخول لمسارات معرفية', 'فرص توجيه وتواصل مهني'],
          ctaLabel: 'احجز فئة الطلاب',
        },
      ],
      supportTitle: 'تحتاج حجزًا جماعيًا أو باقة رعاية؟',
      supportText: 'فريقنا ينسّق باقات حضور وشراكات مخصصة للجهات والمؤسسات.',
      supportCta: {
        label: 'تواصل مع فريق التذاكر',
        path: routePaths.contact,
      },
    },
    contact: {
      title: 'تواصل مع بصمة',
      description:
        'للاستفسار عن الشراكات أو المشاركة أو الإعلام أو الدعم العام.',
      introTitle: 'نصمم لك مسار مشاركة واضحًا',
      introDescription:
        'تواصل مع فريق بصمة بشأن التذاكر أو الرعاية أو التنسيق الإعلامي أو الشراكات المؤسسية.',
      channels: [
        { label: 'البريد الإلكتروني', value: 'info@cccities.net', icon: 'email' },
        { label: 'الهاتف', value: '77324367', icon: 'phone' },
        { label: 'الموقع', value: 'مسقط، سلطنة عمان', icon: 'location' },
      ],
      form: {
        name: 'الاسم الكامل',
        email: 'البريد الإلكتروني',
        message: 'رسالتك',
        submit: 'إرسال الرسالة',
        success: 'تم استلام الرسالة، وسنتواصل معك قريبًا.',
      },
      quickLinks: [
        { label: 'احجز تذكرتك', path: routePaths.tickets },
        { label: 'كن شريكًا معنا', path: routePaths.partners },
      ],
    },
    footer: {
      quickLinks: 'روابط سريعة',
      contact: 'تواصل',
      social: 'تابع بصمة',
      rights: 'جميع الحقوق محفوظة.',
    },
    social: {
      links: socialLinks,
    },
    theme: {
      label: 'وضع العرض',
      light: 'فاتح',
      dark: 'داكن',
      switchToDark: 'تفعيل الوضع الداكن',
      switchToLight: 'تفعيل الوضع الفاتح',
    },
    notFound: {
      title: 'الصفحة غير موجودة',
      description: 'الصفحة التي تبحث عنها غير متاحة.',
      cta: 'العودة للرئيسية',
    },
  },
};
