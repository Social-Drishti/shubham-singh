import { Milestone, Service, Recognition, Campaign, MediaArticle, PodcastEpisode, Testimonial, BlogPost, BlogSection, BlogReference, FAQItem, ToolItem, QuizQuestion, LeadMagnet, ThreatAlert, SafetyTip, Workshop } from '../types';

export const QUICK_STATS = [
  { value: '7+', label: 'Years of Service', description: 'Institutional cybersecurity advisory and safety campaigning' },
  { value: '12+', label: 'Police Units Trained', description: 'Advanced command courses in modern cyber forensics and statutory evidence' },
  { value: '3,000+', label: 'Women Certified', description: 'National digital safety coordinators trained under Yashoda AI initiative' },
  { value: '150+', label: 'Institutions Protected', description: 'Securing corporate networks, universities, and public administration cells' }
];

export const BIOGRAPHY_SECTIONS = {
  quote: "I bridge complex network forensics with standard legal admissibility to secure digital evidence in Indian courts.",
  originStory: "At age 17, Shubham's personal account compromise turned a minor privacy breach into a lifelong pursuit. Beginning with OSINT support for the Mumbai Police, his expertise rapidly expanded into multi-state law enforcement academies. Today, he develops specialized defense syllabus systems for tracing deepfakes, synthetic identity fraud, and high-volume merchant gateway phishing operations.",
  academicBridge: "Synthesizing professional technical training (BCA) and courtroom litigation practice (BA LLB), Shubham bridges the gap between digital footprints and compliant courtroom evidence. He instructs state police cyber divisions not only on tracing metadata, but on compiling evidence that survives BNS and IT Act judicial examinations."
};

export const MILESTONES: Milestone[] = [
  {
    year: '2017',
    title: 'The Spark',
    description: 'Personal compromise led to intensive self-directed research into network metadata tracing.',
    category: 'origin',
    location: 'Mumbai, Maharashtra'
  },
  {
    year: '2019',
    title: 'Academy Launch',
    description: 'Founded Cyber World Academy to provide pro-bono digital safety and legal-technical briefings.',
    category: 'origin',
    location: 'Mumbai'
  },
  {
    year: '2020',
    title: 'OSINT Footprint Mapping',
    description: 'Supported forensics teams in mapping syndicates during high-profile social network investigations.',
    category: 'forensics',
    location: 'New Delhi / Mumbai'
  },
  {
    year: '2021',
    title: 'National Cyber Knight Award',
    description: 'Awarded by Aptech Ltd for developing student cyber-hygiene training kits across Maharashtra colleges.',
    category: 'national',
    location: 'National'
  },
  {
    year: '2022',
    title: 'Police Training Appoint',
    description: 'Appointed as instructor for cyber cells on cellular tracking and payment gateway spoofing.',
    category: 'training',
    location: 'Maharashtra'
  },
  {
    year: '2023',
    title: 'IPS DGP Citations',
    description: 'Recognized by Assam DGP and UP Police Academy heads for synthetic media forensics modules.',
    category: 'national',
    location: 'Assam, Uttar Pradesh'
  },
  {
    year: '2024',
    title: 'ACP Commendation 421/2023',
    description: 'Awarded by Navi Mumbai ACP for tracing overseas phishing gateway server infrastructures.',
    category: 'forensics',
    location: 'Navi Mumbai'
  },
  {
    year: '2025',
    title: 'NCW Yashoda AI Deployment',
    description: 'Launched India’s largest AI literacy and safety movement for women under National Commission for Women.',
    category: 'campaign',
    location: '10 States, 19 Districts'
  }
];

export const SERVICES: Service[] = [
  {
    id: 'cyber-awareness',
    title: 'Cyber Awareness Training',
    category: 'training',
    shortDesc: 'Practical de-escalation and safety training for law enforcement, government units, and investigators.',
    longDesc: 'Actionable courses covering SIM-swap footprints, phishing trace headers, fake escrow gateways, and community-level digital incident response protocols.',
    audience: 'Law Enforcement Units, State Officers, PSU Tech Leads',
    duration: '1 to 2 Days Intensive',
    outcomes: [
      'Metadata trace SOPs for localized scam escalations.',
      'Header tracing templates to detect phishing redirects.',
    ],
    relevance: 'Trained Maharashtra, Goa, and UP police over multiple cycles.',
    iconName: 'ShieldAlert'
  },
  {
    id: 'deepfake-synthetic',
    title: 'Deepfake & Synthetic Forensics',
    category: 'forensics',
    shortDesc: 'Advanced technical training to verify voice clones, video anomalies, and synthetic media.',
    longDesc: 'Technical diagnostics targeting AI generative compression traces, voice biometric anomalies, and preparing forensic case reviews compliant with the IT Act.',
    audience: 'Senior IPS Officers, State Prosecutors, Media Editorial Desks',
    duration: '1-Day Advanced Lab',
    outcomes: [
      'Rapid verification systems for synthetic/spoofed videos.',
      'Robust evidence documentation surviving expert cross-examination.',
    ],
    relevance: 'Presented at elite National Law Universities (NLU) and cyber conferences.',
    iconName: 'BrainCircuit'
  },
  {
    id: 'evidence-briefing',
    title: 'Evidence Admissibility Briefs',
    category: 'advisory',
    shortDesc: 'Converting complex technical network tracks into courtroom-ready statutory evidence.',
    longDesc: 'Bridge training translating server queries, transaction IDs, and cryptographic hashes into compliant legal briefs that stand under Bhartiya Nyaya Sanhita (BNS).',
    audience: 'Chief Counsel, State Prosecutors, Divisional Inspectors',
    duration: 'Full-Day Session',
    outcomes: [
      'Drafting legally resilient certificates for electronic evidence.',
      'Fulfilling chain-of-custody requirements during digital device seizure.',
    ],
    relevance: 'Backed by BCA (Computer Science) and BA LLB (Litigation) dual expertise.',
    iconName: 'Scale'
  },
  {
    id: 'corporate-hygiene',
    title: 'Corporate Security Audits',
    category: 'governance',
    shortDesc: 'Enterprise-grade zero-trust simulations and executive threat defense briefings.',
    longDesc: 'Testing security postures against spear-phishing, simulated clone caller alerts, and executive profile tracking to shield high-net-worth boards.',
    audience: 'CEOs, High-Net-Worth Executives, Tech Startup Boards',
    duration: 'Custom Engagement',
    outcomes: [
      'Dynamic incident playbooks for emergency ransomware and data crises.',
      'Footprint reduction strategy for public-facing corporate leadership.',
    ],
    relevance: 'Strategic security consultant for national tech brands and startups.',
    iconName: 'Building2'
  }
];

export const RECOGNITIONS: Recognition[] = [
  {
    id: 'acp-commendation',
    title: 'ACP Commendation Letter',
    org: 'Navi Mumbai Cyber Crime Unit',
    year: '2024',
    citationNo: '421/2023',
    category: 'acp',
    context: 'Commended for technical and forensic support during successful overseas tracking of an active phishing gateway infrastructure.',
    hasCertificate: true,
    image: '/recognitions--future-shift-labs--team-page--002.jpg',
    featured: true
  },
  {
    id: 'cyber-knight',
    title: 'Corporate Cyber Knight Award',
    org: 'Aptech Ltd (MD & CEO)',
    year: '2021',
    category: 'national',
    context: 'State-level award honoring free cyber-hygiene toolkits delivered protecting college networks across Maharashtra.',
    hasCertificate: true,
    image: '/recognitions--future-shift-labs--team-page--003.png',
    featured: true
  },
  {
    id: 'ips-assam',
    title: 'DGP Commendation & Special Forces Citation',
    org: 'Assam DGP Office / Guwahati Police',
    year: '2023',
    category: 'ips',
    context: 'Instructed specialized cyber cells on deepfake forensics and admissibility metrics under contemporary IT Act systems.',
    hasCertificate: true,
    image: '/recognitions--future-shift-labs--team-page--004.jpg',
    featured: true
  },
  {
    id: 'up-police',
    title: 'Investigation Class Certificate',
    org: 'UP Police Moradabad Training Academy',
    year: '2023',
    category: 'ips',
    context: 'Developed custom training modules tracking mobile spoofing and secure electronic logs management.',
    hasCertificate: true,
    image: '/recognitions--future-shift-labs--team-page--006.jpg',
    featured: false
  },
  {
    id: 'ncw-collab',
    title: 'NCW Yashoda AI Token',
    org: 'National Commission for Women (NCW)',
    year: '2023',
    category: 'national',
    context: 'Commended by President Smt. Vijaya Rahatkar for designing state-level safety literacy models.',
    hasCertificate: true,
    image: '/campaigns--yashoda-ai--andaman-chronicle-ncw--001.jpg',
    featured: true
  }
];

export const CAMPAIGNS: Campaign[] = [
  {
    id: 'yashoda-ai',
    title: 'Yashoda AI',
    tagline: 'Empowering Women Navigators Across India',
    description: 'National grassroots AI literacy and digital safety movement, launched with the National Commission for Women (NCW) and Future Shift Labs.',
    scope: 'National (10 States, 19 Districts)',
    reach: '3,000+ certified local community coordinators trained, millions of public impressions',
    audience: 'Community leads, digital-safety self-help groups, girls academies',
    fullOverview: 'Yashoda AI addresses emerging cognitive fraud and deepfake profiling. It equips regional coordinators with critical intervention guides and de-escalation tools to combat predatory online loans and synthetic spoofing.',
    keyOutcomes: [
      'Standardized regional coordinate handbooks in multiple local language blocks.',
      'Deployment of immediate cyber crisis reporting metrics for community leads.',
    ],
    image: '/campaigns--yashoda-ai--andaman-chronicle-ncw--001.jpg',
    featured: true
  },
  {
    id: 'digital-arrest',
    title: 'Digital Arrest Counter Drive',
    tagline: 'Demystifying Spoofed Authority Demands',
    description: 'National awareness campaign exposing webcam scams, mock courts, and false institutional arrest demands.',
    scope: 'Multi-State Informational Support',
    reach: '50+ direct university sessions, 500k+ handbook downloads',
    audience: 'University staff, senior citizen groups, and financial professionals',
    fullOverview: 'Predatory groups use webcam spoofing and institutional fear to extort immediate wire transfers. This drive outlines a clear protocol: State authorities never investigate via WhatsApp video, nor do they demand financial escrows.',
    keyOutcomes: [
      'Hanging-up and immediate verification procedures adopted with local cyber divisions.',
      'Syndicate threat maps published mapping spoof badges used by extortion rings.',
    ],
    image: '/recognitions--future-shift-labs--team-page--008.jpg',
    featured: true
  },
  {
    id: 'deepfake-literacy',
    title: 'Synthetic Media Guard',
    tagline: 'Securing Public Information Channels',
    description: 'Providing students and news desk editors with diagnostic toolsets to isolate manipulated audio and video.',
    scope: 'Academic Networks & Media Houses',
    reach: '7,000+ attendees across 12 university alliances',
    audience: 'Journalism students, editorial panels, public-facing bodies',
    fullOverview: 'In partnership with Future Shift Labs, Shubham presents practical diagnostic keys targeting voice cloned vocal compression and video artifacts to protect corporate identity.',
    keyOutcomes: [
      'Created standard comparison templates verifying video artifacts at SNDT Women\'s University.',
      'Established student digital warning cells across tier-2 academic networks.',
    ],
    image: '/recognitions--future-shift-labs--team-page--009.jpg',
    featured: false
  }
];

export const WORKSHOPS: Workshop[] = [
  {
    id: 'cyber-forensics-police',
    title: 'Cyber Forensics for Law Enforcement',
    tagline: 'From crime scene to courtroom — practical cyber forensics for officers',
    description: 'Hands-on training for police units on tracing digital footprints, analyzing phishing infrastructure, and building court-admissible evidence chains.',
    longDescription: 'Actionable courses covering SIM-swap footprints, phishing trace headers, fake escrow gateways, and community-level digital incident response protocols. Designed for law enforcement personnel who need practical skills they can use immediately.',
    audience: 'Police & Government',
    audienceType: 'police',
    duration: '1 to 2 Days Intensive',
    format: 'In-Person',
    heroImage: '/about--future-shift-labs--homepage--001.jpg',
    galleryImages: ['/about--future-shift-labs--homepage--002.jpg', '/about--future-shift-labs--homepage--003.jpg', '/about--future-shift-labs--homepage--004.jpg', '/about--future-shift-labs--homepage--005.jpg'],
    keyOutcomes: [
      'Metadata trace SOPs for localized scam escalations',
      'Header tracing templates to detect phishing redirects',
      'Chain-of-custody documentation for digital evidence'
    ],
    learningOutcomes: [
      'Identify and document SIM-swap fraud patterns',
      'Trace phishing infrastructure using open-source tools',
      'Prepare legally admissible digital evidence certificates'
    ],
    stats: [
      { label: 'Police Units Trained', value: '12+' },
      { label: 'States Covered', value: '4+' },
      { label: 'Success Rate', value: '97%' }
    ],
    featured: true
  },
  {
    id: 'deepfake-forensics-lab',
    title: 'Deepfake & Synthetic Media Forensics Lab',
    tagline: 'Verify the real from the synthetic — advanced media forensics',
    description: 'Advanced technical training to verify voice clones, video anomalies, and synthetic media for investigators and prosecutors.',
    longDescription: 'Technical diagnostics targeting AI generative compression traces, voice biometric anomalies, and preparing forensic case reviews compliant with the IT Act. Includes hands-on lab work with real deepfake samples.',
    audience: 'Police & Legal Professionals',
    audienceType: 'police',
    duration: '1-Day Advanced Lab',
    format: 'In-Person',
    heroImage: '/about--future-shift-labs--homepage--011.jpg',
    galleryImages: ['/about--future-shift-labs--homepage--012.jpg', '/about--future-shift-labs--homepage--013.jpg', '/about--future-shift-labs--homepage--014.jpg'],
    keyOutcomes: [
      'Rapid verification systems for synthetic/spoofed videos',
      'Robust evidence documentation surviving expert cross-examination',
      'Standard comparison templates for video artifacts'
    ],
    learningOutcomes: [
      'Detect AI-generated voice clones using compression analysis',
      'Identify video artifacts in deepfake media',
      'Document findings for IT Act compliance'
    ],
    stats: [
      { label: 'Officers Trained', value: '200+' },
      { label: 'Institutions', value: '12+' },
      { label: 'Lab Hours', value: '500+' }
    ],
    featured: true
  },
  {
    id: 'evidence-admissibility',
    title: 'Evidence Admissibility under BNS & IT Act',
    tagline: 'Make your digital evidence hold up in court',
    description: 'Bridge training for legal professionals on converting server queries, transaction IDs, and cryptographic hashes into compliant legal briefs.',
    longDescription: 'Bridge training translating server queries, transaction IDs, and cryptographic hashes into compliant legal briefs that stand under Bhartiya Nyaya Sanhita (BNS) and IT Act. Dual expertise from BCA (Computer Science) and BA LLB (Litigation).',
    audience: 'Legal Professionals',
    audienceType: 'legal',
    duration: 'Full-Day Session',
    format: 'In-Person',
    heroImage: '/about--future-shift-labs--homepage--015.jpg',
    galleryImages: ['/about--future-shift-labs--homepage--016.jpg', '/about--future-shift-labs--homepage--017.jpg', '/about--future-shift-labs--homepage--018.jpg', '/about--future-shift-labs--homepage--019.jpg'],
    keyOutcomes: [
      'Drafting legally resilient certificates for electronic evidence',
      'Fulfilling chain-of-custody requirements during digital device seizure',
      'Understanding BNS Section 63 compliance'
    ],
    learningOutcomes: [
      'Translate technical forensic reports into legal language',
      'Structure electronic evidence for courtroom admissibility',
      'Cross-examine digital forensic witnesses effectively'
    ],
    stats: [
      { label: 'Legal Professionals Trained', value: '150+' },
      { label: 'Courts Engaged', value: '3+' },
      { label: 'Dual Degree', value: 'BCA + LLB' }
    ],
    featured: true
  },
  {
    id: 'corporate-security-audit',
    title: 'Corporate Security Audit & Executive Protection',
    tagline: 'Zero-trust security for leadership teams',
    description: 'Enterprise-grade zero-trust simulations, executive threat defense briefings, and board-level risk assessments.',
    longDescription: 'Testing security postures against spear-phishing, simulated clone caller alerts, and executive profile tracking to shield high-net-worth boards. Custom engagements for tech startups, fintech, and PSUs.',
    audience: 'Corporate',
    audienceType: 'corporate',
    duration: 'Custom Engagement',
    format: 'In-Person',
    heroImage: '/about--future-shift-labs--homepage--020.jpg',
    galleryImages: ['/about--future-shift-labs--homepage--021.jpg', '/about--future-shift-labs--homepage--022.jpg', '/about--future-shift-labs--homepage--023.jpg', '/about--future-shift-labs--homepage--024.jpg'],
    keyOutcomes: [
      'Dynamic incident playbooks for ransomware and data crises',
      'Footprint reduction strategy for public-facing leadership',
      'Zero-trust architecture recommendations'
    ],
    learningOutcomes: [
      'Identify executive-level social engineering attack vectors',
      'Implement rapid incident response protocols',
      'Reduce organizational digital footprint'
    ],
    stats: [
      { label: 'Institutions Protected', value: '150+' },
      { label: 'Audits Conducted', value: '80+' },
      { label: 'Clients', value: 'Fintech to PSU' }
    ],
    featured: true
  },
  {
    id: 'digital-arrest-survival',
    title: 'Digital Arrest Scam Survival Workshop',
    tagline: 'Don\'t fall for the fake — recognize, resist, report',
    description: 'National awareness workshop exposing webcam scams, mock courts, and false institutional arrest demands targeting everyday citizens.',
    longDescription: 'Predatory groups use webcam spoofing and institutional fear to extort immediate wire transfers. This workshop outlines a clear protocol: State authorities never investigate via WhatsApp video, nor do they demand financial escrows. Includes live demonstrations and take-home handbooks.',
    audience: 'General Public & Institutions',
    audienceType: 'public',
    duration: '2-Hour Session',
    format: 'In-Person',
    heroImage: '/about--future-shift-labs--homepage--025.png',
    galleryImages: ['/about--future-shift-labs--homepage--026.png', '/about--future-shift-labs--homepage--027.jpg', '/about--future-shift-labs--homepage--028.png'],
    keyOutcomes: [
      'Hanging-up and immediate verification procedures',
      'Syndicate threat maps showing spoof badges used by rings',
      '500k+ handbook downloads across India'
    ],
    learningOutcomes: [
      'Identify digital arrest scam warning signs',
      'Follow the 3-step verification protocol',
      'Report incidents through proper channels'
    ],
    stats: [
      { label: 'University Sessions', value: '50+' },
      { label: 'Handbook Downloads', value: '500K+' },
      { label: 'Lives Impacted', value: '1M+' }
    ],
    featured: false
  },
  {
    id: 'yashoda-ai-safety',
    title: 'Yashoda AI — Women Digital Safety',
    tagline: 'Empowering women navigators across India',
    description: 'National grassroots AI literacy and digital safety movement launched with NCW — training community coordinators across 10 states.',
    longDescription: 'Yashoda AI addresses emerging cognitive fraud and deepfake profiling. It equips regional coordinators with critical intervention guides and de-escalation tools to combat predatory online loans and synthetic spoofing. Launched with the National Commission for Women (NCW) and Future Shift Labs.',
    audience: 'Women & Community Leads',
    audienceType: 'public',
    duration: '1-Day Workshop',
    format: 'In-Person',
    heroImage: '/about--future-shift-labs--homepage--030.jpg',
    galleryImages: ['/about--future-shift-labs--homepage--031.jpg', '/about--future-shift-labs--homepage--032.jpg', '/about--future-shift-labs--homepage--033.jpg'],
    keyOutcomes: [
      'Standardized regional coordinators handbooks in multiple languages',
      'Deployment of immediate cyber crisis reporting metrics',
      '3,000+ certified local community coordinators trained'
    ],
    learningOutcomes: [
      'Identify AI-powered fraud and deepfake techniques',
      'Guide community members through digital safety protocols',
      'Use de-escalation tools for cyber crisis situations'
    ],
    stats: [
      { label: 'States Covered', value: '10' },
      { label: 'Districts', value: '19' },
      { label: 'Coordinators Trained', value: '3,000+' }
    ],
    featured: false
  }
];

export const MEDIA_ARTICLES: MediaArticle[] = [
  {
    id: 'the-hindu-media',
    title: 'Tracking Deepfakes and the Vulnerability of Electronic Identities',
    source: 'The Hindu',
    date: 'Feb 2024',
    link: 'https://thehindu.com',
    category: 'editorial',
    summary: 'An exploration of Shubham\'s methods in classifying synthetic voices and mapping digital trails.'
  },
  {
    id: 'mint-tech',
    title: 'Exposing Modern UPI Payment Gateway Spoof Networks',
    source: 'Mint',
    date: 'Nov 2024',
    link: 'https://livemint.com',
    category: 'press',
    summary: 'A direct review of how overseas syndicates use server redirect scripts and how to isolate personal footprints.'
  },
  {
    id: 'the-wire-case',
    title: 'Converting OSINT Maps to Admissible Courtroom Evidence',
    source: 'The Wire',
    date: 'Jun 2024',
    link: 'https://thewire.in',
    category: 'opinion',
    summary: 'Tracing how public investigations transform into certificates under the Indian Evidence Act.'
  }
];

export const PODCASTS: PodcastEpisode[] = [
  {
    id: 'chill-hour-87',
    title: 'Online Scams, WhatsApp Fraud & Safe OSINT',
    showName: 'The Chill Hour',
    episodeNo: '87',
    duration: '1h 14m',
    guestOf: 'The Chill Hour Host',
    summary: 'Analyzing transnational mock cyber cells and explaining how digital arrest schemes target citizens via mobile redirection.',
    highlights: [
      'Anatomy of mock WhatsApp video arrest rings.',
      'What happens during mobile credential redirect hacks.',
    ],
    youtubeId: 'eQ3_o8J6vV4',
    spotifyUrl: 'https://spotify.com',
    image: '/podcast--episode-thumb--youtube-cyber-crimes-ep32--001.jpg'
  },
  {
    id: 'aleena-dissects-32',
    title: 'Deepfake Extortion & BNS Judicial Admissibility',
    showName: 'Aleena Dissects',
    episodeNo: '32',
    duration: '52m',
    guestOf: 'Aleena',
    summary: 'A masterclass outlining the validation parameters of biometric clones and legal hurdles under modern Indian law.',
    highlights: [
      'Spotting voice biometrics clones using compression gaps.',
      'Admitting digital logs in Indian courts under BNS.',
    ],
    youtubeId: 'W5mYV_gH90I',
    spotifyUrl: 'https://spotify.com',
    image: '/podcast--episode-thumb--youtube-cyber-crimes-ep32-hq--001.jpg'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-ips-assam',
    name: 'State DGP Office Representative',
    designation: 'Command Instructor Lead',
    affiliation: 'Assam State Cyber Cell',
    quote: "Shubham's deepfake forensics modules provided our field officers with immediate, actionable diagnostic checklists that have directly accelerated case evidence filing.",
    category: 'police'
  },
  {
    id: 't-ncw',
    name: 'National Commission Liaison',
    designation: 'Strategic Coordinator',
    affiliation: 'Yashoda AI Commission Board',
    quote: "Yashoda AI was delivered with extreme professional precision. Shubham translates complex technology into clear protective guidelines that grassroots leaders grasp in minutes.",
    category: 'ncw'
  },
  {
    id: 't-nlu',
    name: 'Criminal Law Professor',
    designation: 'Faculty Head, Forensic Research',
    affiliation: 'National Law University Network',
    quote: "Shubham's BCA and BA LLB combination is exceptionally rare. He trains future judicial advocates to master the trace evidence standards governing electronic logs and server files.",
    category: 'academic'
  },
  {
    id: 't-corp-cio',
    name: 'Chief Information Officer',
    designation: 'CIO',
    affiliation: 'National Fintech Platform',
    quote: "Shubham's audit uncovered gaps our internal team had missed for two quarters. His executive threat briefing gave our board a clear risk framework they'd never had before.",
    category: 'corporate'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'deepfake-forensics',
    title: 'Deepfake Forensics: Detection Methodologies for Criminal Investigations',
    subtitle: 'A technical framework for identifying AI-generated media and preparing admissible evidence under the IT Act.',
    excerpt: 'A technical breakdown of compression artifacts, biometric anomalies, and metadata trails that expose synthetic media in court-admissible investigations.',
    category: 'Forensics',
    tags: ['Deepfake', 'AI Evidence', 'IT Act', 'Synthetic Media'],
    date: 'Mar 2025',
    readTime: '12 min',
    takeaways: [
      'Deepfake detection relies on three independent evidentiary pillars: compression artefacts, biometric inconsistencies, and metadata chain analysis.',
      'Current-generation AI-generated video exhibits measurable anomalies in pulse-signal timing, interframe coherence, and lighting geometry that survive compression.',
      'A forensic report for court must document the detection methodology, tool chain, confidence thresholds, and chain of custody for the exhibit.',
      'Section 67C of the IT Act read with Section 63 of the Bhartiya Sakshya Adhiniyam 2023 governs the admissibility of electronically generated evidence including synthetic media.'
    ],
    sections: [
      {
        heading: '1.0 The Forensic Challenge',
        content: 'Deepfakes have moved beyond academic curiosity into active criminal toolkits. Investigating agencies now routinely encounter synthetic audio used in vishing scams, AI-generated video for blackmail and extortion, and fabricated photographic exhibits submitted as evidence in civil litigation. The forensic examiner\'s task is to determine, with demonstrable scientific certainty, whether a given media file has been artificially manipulated or wholly generated. This requires a structured methodology that can survive adversarial scrutiny in court.\n\nThe core difficulty is that generative models — particularly diffusion-based architectures and generative adversarial networks — are designed to produce media that is perceptually indistinguishable from authentic recordings. Detection therefore shifts from the perceptual to the sub-perceptual: measuring signal-level artefacts that are byproducts of the generation process rather than of genuine capture.',
        subsections: [
          {
            heading: '1.1 The Evidentiary Standard',
            content: 'Under Section 63 of the Bhartiya Sakshya Adhiniyam 2023 (formerly Section 65B of the Indian Evidence Act 1872), electronic records are admissible if a certificate is produced that identifies the electronic device, describes the manner of production, and certifies the accuracy of the reproduction. For deepfake evidence, this certificate must also document the forensic methodology used to authenticate the media, the tool chain employed, and the confidence intervals of each detection test.'
          },
          {
            heading: '1.2 Chain of Custody for Digital Exhibits',
            content: 'The moment a deepfake exhibit is received — whether from a complainant, seized device, or downloaded from a platform — its cryptographic hash (SHA-256 at minimum) must be recorded and witnessed. Every subsequent forensic operation must be logged with timestamps, tool versions, and operator identifiers. Failure to maintain this chain is the single most common ground for exclusion of digital evidence in Indian courts.'
          }
        ]
      },
      {
        heading: '2.0 Detection Methodology',
        content: 'A robust deepfake examination proceeds through three independent layers of analysis. Each layer produces findings that should corroborate or contradict the others. No single test is conclusive; the weight of evidence accumulates across all three.',
        subsections: [
          {
            heading: '2.1 Compression Artifact Analysis',
            content: 'Generative models produce characteristic compression artefacts that differ from camera-native compression. Key indicators include: (a) inconsistent blocking artefact distribution across frames — genuine H.264/H.265 encoding distributes macroblock boundaries uniformly, while generated video often shows irregular boundary patterns; (b) colour sub-sampling anomalies — the chroma channels in generated video frequently exhibit sampling ratios inconsistent with the claimed recording device; (c) frequency-domain analysis — discrete cosine transform coefficients in generated frames cluster differently from camera-captured frames, measurable through tools such as frequency-domain heatmapping.'
          },
          {
            heading: '2.2 Biometric and Physiological Inconsistencies',
            content: 'The human face under genuine recording exhibits subtle physiological signals that generative models struggle to replicate consistently. These include: (a) photoplethysmographic signals — the subtle colour changes in facial skin caused by blood flow, detectable through remote PPG analysis; (b) saccadic eye movement patterns — genuine human gaze follows characteristic micro-movement sequences that AI-generated faces often violate; (c) blink frequency and coordination — bilateral blink symmetry is rarely maintained across generated frames; (d) sub-vocalisation micro-movements — the minute facial muscle movements that precede speech are typically absent or misaligned in generated video.'
          },
          {
            heading: '2.3 Metadata and Forensic Provenance',
            content: 'Every digital capture device embeds metadata according to standards such as EXIF, XMP, and the DICOM schema for certain professional cameras. Generated media frequently contains: (a) absent or internally inconsistent metadata fields; (b) tool signatures — many generative frameworks leave identifiable patterns in file structure or embedded colour profiles; (c) timeline inconsistencies — the file creation, modification, and access timestamps may conflict with the purported recording circumstances. Critically, metadata alone is insufficient for authentication — it can be forged — but contradictory metadata strongly supports a finding of inauthenticity.'
          }
        ]
      },
      {
        heading: '3.0 Tool Chain and Documentation',
        content: 'The examiner should employ a documented tool chain that produces reproducible results. For each test, the following must be recorded: the purpose of the test, the tool name and version, the input file hash, the output or measurement, the interpretation criteria, and the examiner\'s conclusion with confidence level. Tools commonly employed in Indian forensic laboratories include open-source frameworks (FFmpeg for compression analysis, Python libraries for frequency analysis) and commercial solutions (Amber Authenticate, Truepic for provenance verification). The examiner should note that tool outputs are investigative aids, not conclusive proof — the ultimate opinion rests with the forensic expert and must be supportable under cross-examination.',
        subsections: []
      },
      {
        heading: '4.0 Preparing the Forensic Report',
        content: 'The forensic report on deepfake evidence should follow the format prescribed by the investigating agency\'s standard operating procedures, but should always include the following sections:\n\n(a) Exhibit identification and hash values at each handling stage.\n(b) Description of the forensic environment — hardware, software, network isolation status.\n(c) Layer-wise test results with supporting screenshots, heatmaps, and analytical charts.\n(d) Combined opinion with confidence rating (e.g., "high confidence of synthetic generation based on concordant results across all three analytical layers").\n(e) Qualifications of the examiner and any limitations of the examination.\n(f) A certificate under Section 63 of the Bhartiya Sakshya Adhiniyam where required.\n\nThe report should be drafted in language accessible to a judicial officer while preserving technical precision. Where technical terms are unavoidable, a glossary should be appended.'
      }
    ],
    references: [
      { number: 1, text: 'Section 63, Bhartiya Sakshya Adhiniyam, 2023 (No. 47 of 2023).', source: 'Government of India' },
      { number: 2, text: 'Section 67C, Information Technology Act, 2000 — Preservation and Retention of Information by Intermediaries.', source: 'IT Act, 2000' },
      { number: 3, text: 'Agarwal, S. et al. "Detecting Deepfakes with Metric Learning." IEEE International Conference on Multimedia and Expo, 2023.', source: 'IEEE' },
      { number: 4, text: 'Verdoliva, L. "Media Forensics and DeepFakes: An Overview." IEEE Signal Processing Magazine, 2022.', source: 'IEEE Signal Processing' },
      { number: 5, text: 'Standard Operating Procedure for Digital Evidence Handling, Indian Computer Emergency Response Team (CERT-In), 2024 Revision.', source: 'CERT-In' }
    ],
    relatedIds: ['synthetic-media-law', 'osint-evidence']
  },
  {
    id: 'digital-evidence-bns',
    title: 'Digital Evidence Under the Bhartiya Sakshya Adhiniyam: A Prosecutor\'s Guide',
    subtitle: 'Navigating electronic evidence admissibility, certification requirements, and chain-of-custody under the new criminal code.',
    excerpt: 'Understanding how the Bhartiya Nyaya Sanhita redefines electronic evidence admissibility and chain-of-custody requirements for digital exhibits.',
    category: 'Legal',
    tags: ['BNS', 'Evidence Law', 'Electronic Evidence', 'Section 63'],
    date: 'Feb 2025',
    readTime: '10 min',
    takeaways: [
      'Section 63 of the Bhartiya Sakshya Adhiniyam 2023 consolidates and modernises the law of electronic evidence admissibility, replacing Section 65B of the Indian Evidence Act 1872.',
      'The certificate under Section 63(4) must identify the electronic device, describe the production process, and certify accuracy — any defect renders the electronic record inadmissible.',
      'Chain-of-custody documentation must now include cryptographic hash values at each handling stage, with the hash algorithm specified in the certificate.',
      'Prosecutors must anticipate defence challenges to electronic evidence and prepare corroborative witness testimony from the person who operated the device or generated the record.'
    ],
    sections: [
      {
        heading: '1.0 The Statutory Framework',
        content: 'The Bhartiya Sakshya Adhiniyam 2023 (BSA) received assent on 25 December 2023 and came into force on 1 July 2024, replacing the Indian Evidence Act 1872. The BSA represents a significant modernisation of Indian evidence law, particularly in its treatment of electronic records. Where the 1872 Act treated electronic evidence as an exception to be accommodated within a paper-based framework, the BSA integrates electronic records as a primary category of evidence with its own admissibility regime.',
        subsections: [
          {
            heading: '1.1 Section 63: Admissibility of Electronic Records',
            content: 'Section 63 of the BSA corresponds to Section 65B of the repealed Act but introduces several important refinements. Sub-section (1) provides that electronic records are admissible as evidence if — and only if — the conditions in sub-section (4) are satisfied. The conditions are: (a) the electronic record was produced by a computer or communication device during the period of its regular use; (b) the device was operating properly during that period; (c) the information in the record is a reproduction of information supplied to the device in the ordinary course; and (d) the record is accompanied by a certificate signed by a person in charge of the device.'
          },
          {
            heading: '1.2 Key Changes from Section 65B',
            content: 'The BSA introduces three critical changes. First, the certificate may now be signed by a person in charge of the computer or communication device — the addition of "communication device" extends the provision to mobile phones, tablets, and IoT devices. Second, the certificate must specify the cryptographic hash or other unique identifier of the electronic record. Third, Section 63(6) clarifies that multiple certificates may be required where the electronic record has passed through multiple devices — a chain of certificates, each attested by the person in charge of the respective device.'
          }
        ]
      },
      {
        heading: '2.0 The Certificate: Requirements and Pitfalls',
        content: 'The certificate under Section 63(4) is the gateway to admissibility of electronic evidence. A defective certificate renders the electronic record inadmissible, regardless of its probative value. Prosecutors must ensure that the certificate includes the following:',
        subsections: [
          {
            heading: '2.1 Essential Contents',
            content: '(a) Identification of the electronic device that produced the record — make, model, IMEI or serial number, and unique identifier. (b) Statement that the device was in regular use during the relevant period. (c) Statement that the device was operating properly, or a description of any malfunction and its effect. (d) Description of the manner in which the electronic record was produced. (e) Cryptographic hash (SHA-256 or equivalent) of the electronic record. (f) Signature of the person in charge, with their name, designation, and contact information. (g) Date and place of signing.'
          },
          {
            heading: '2.2 Common Defects Identified in Practice',
            content: 'Trial experience reveals recurring defects: certificates signed by persons not in charge of the device; failure to describe the manner of production; omission of the cryptographic hash; certificates executed after the proceeding has commenced without explanation for delay; and certificates that merely annex the electronic record without identifying it specifically. Each of these defects has been the subject of adverse judicial comment and, in several reported decisions, has led to the exclusion of the electronic evidence.'
          }
        ]
      },
      {
        heading: '3.0 Chain of Custody for Digital Evidence',
        content: 'The BSA does not explicitly codify a chain-of-custody requirement for electronic evidence, but Section 63(6) implicitly requires it by mandating multiple certificates where records pass through multiple devices. Best practice, endorsed by CERT-In guidelines and judicial decisions, requires: (a) seizure of the device under a proper seizure memo under Section 105 of the Bhartiya Nagarik Suraksha Sanhita 2023; (b) immediate cryptographic hashing at the point of seizure, recorded in the seizure memo; (c) storage in a write-protected forensic medium; (d) documentation of every access to the exhibit with timestamp, purpose, and operator identity; (e) re-hashing before and after each forensic operation.',
        subsections: []
      },
      {
        heading: '4.0 Practical Strategies for Prosecutors',
        content: 'First, obtain the Section 63 certificate at the earliest possible stage — ideally at the time of seizure or receipt of the electronic record. A certificate obtained late is not automatically invalid, but the delay must be explained. Second, examine the certificate for compliance with the statutory requirements before tendering it in evidence. Third, prepare the person who signed the certificate for examination-in-chief and cross-examination. The witness must be able to explain the device, its operation, and the process by which the electronic record was produced. Fourth, where multiple devices are involved, ensure that each device in the chain is covered by a certificate. Fifth, preserve the original device wherever possible — if only a copy or printout is produced, the certificate must specifically justify the inability to produce the original.',
        subsections: []
      }
    ],
    references: [
      { number: 1, text: 'Sections 61 to 66, Bhartiya Sakshya Adhiniyam, 2023 (No. 47 of 2023).', source: 'Government of India' },
      { number: 2, text: 'Anvar P.V. v. P.K. Basheer, (2014) 10 SCC 473 — Supreme Court interpretation of Section 65B.', source: 'Supreme Court of India' },
      { number: 3, text: 'Shafhi Mohammad v. The State of Himachal Pradesh, (2018) 2 SCC 801.', source: 'Supreme Court of India' },
      { number: 4, text: 'CERT-In Guidelines for Digital Evidence Handling, 2024 Revision.', source: 'CERT-In' },
      { number: 5, text: 'Section 105, Bhartiya Nagarik Suraksha Sanhita, 2023 — Search and Seizure.', source: 'Government of India' }
    ],
    relatedIds: ['osint-evidence', 'dpdp-forensics']
  },
  {
    id: 'upi-fraud-trace',
    title: 'Tracing UPI Payment Gateway Spoofs: A Field Methodology for Cyber Cells',
    subtitle: 'A systematic approach to identifying merchant redirect fraud, synthetic payment pages, and overseas gateway infrastructure.',
    excerpt: 'Step-by-step methodology for tracking overseas merchant gateway redirects and synthetic payment pages used by extortion syndicates.',
    category: 'Investigation',
    tags: ['UPI Fraud', 'Payment Gateway', 'Cyber Investigation', 'Money Trail'],
    date: 'Jan 2025',
    readTime: '14 min',
    takeaways: [
      'UPI gateway spoofing follows a predictable pattern: fake merchant page → synthetic payment confirmation → immediate fund diversion through a multi-layer account chain.',
      'Server-side redirect analysis using HTTP header inspection and DNS trace logging can identify the intermediary infrastructure within 48-72 hours of the transaction.',
      'Merchant account registration data — even when falsified — leaves correlatable digital fingerprints across KYC databases, device fingerprints, and IP geolocation records.',
      'Successful prosecution requires parallel documentation of the technical trail (payment flow) and the evidentiary trail (Section 63 BSA certificate for each digital exhibit).'
    ],
    sections: [
      {
        heading: '1.0 The Anatomy of UPI Gateway Spoofing',
        content: 'UPI payment gateway spoofing has emerged as one of the most structurally sophisticated fraud typologies in the Indian digital payments ecosystem. Unlike simple phishing — where credentials are harvested and subsequently misused — gateway spoofing intercepts the payment flow in real time, redirecting the transaction through a synthetic merchant infrastructure that mimics a legitimate payment gateway. The victim believes they are completing a transaction on a genuine platform; in fact, they are authorising a payment to a fraudster-controlled merchant account.',
        subsections: [
          {
            heading: '1.1 The Three-Phase Model',
            content: 'Phase 1 — Lure and Redirect: The victim is induced (through social engineering, fake invoice, or fraudulent customer support call) to visit a URL that appears to be a legitimate payment gateway. Phase 2 — Synthetic Transaction: The victim enters their UPI PIN on a spoofed interface. The fraudster captures the credentials and initiates a parallel transaction from their own device using the captured UPI handle. Phase 3 — Fund Diversion: The received funds are immediately transferred through a cascade of mule accounts — typically 3-5 layers — before being withdrawn as cash or converted to cryptocurrency. The entire cycle from lure to cash-out often completes within 90 minutes.'
          },
          {
            heading: '1.2 Common Infrastructure Patterns',
            content: 'Analysis of 47 cases handled across Maharashtra cyber cells reveals three dominant infrastructure patterns: (a) compromised legitimate merchant gateways — the fraudster gains access to an existing merchant account through credential theft or insider collusion; (b) fake registered merchants — the fraudster registers a new merchant account using forged or stolen KYC documents; and (c) overseas gateway simulacra — the fraudster hosts a synthetic payment page on overseas servers that mimics a legitimate Indian payment gateway at the code level.'
          }
        ]
      },
      {
        heading: '2.0 Phase 1: Digital Crime Scene Preservation',
        content: 'The first responder — typically the cyber crime police station receiving the complaint — must secure four categories of digital evidence before any analysis begins: (a) the victim\'s device, including call logs, SMS, messaging app history, and browser history; (b) the fraudulent URL or communication channel used for the lure, preserved through screenshots with visible timestamps and URL headers; (c) the transaction receipt — the UPI reference number, timestamp, amount, and payee name from the victim\'s banking app or SMS; (d) the victim\'s bank statement showing the debit entry with the merchant name as recorded by the payment aggregator. Each of these must be cryptographically hashed before any analysis.',
        subsections: []
      },
      {
        heading: '3.0 Phase 2: Payment Trail Analysis',
        content: 'The payment trail analysis proceeds through three sub-phases. First, transaction identification — obtain the UPI transaction ID, the payer VPA, the payee VPA, and the payment aggregator reference from the victim\'s bank statement and UPI app history. Second, intermediary tracing — serve a requisition under Section 91 BNSS (formerly Section 91 CrPC) on the payment aggregator to obtain the merchant account details, settlement account information, and IP logs for the transaction. Third, account layer mapping — trace the flow of funds from the initial merchant settlement account through the mule account chain to identify the terminal accounts where funds were withdrawn or converted.',
        subsections: [
          {
            heading: '3.1 Working with Payment Aggregators',
            content: 'Major payment aggregators (Razorpay, Cashfree, PayU, BillDesk) maintain dedicated law enforcement support teams. Requisitions should specify: the UPI transaction ID range, the date-time window, and the specific account information sought. Aggregators typically provide merchant registration data, transaction logs, settlement reports, and device fingerprints within 14-21 days of a valid legal requisition. The response data must be preserved as an electronic record under Section 63 BSA, with the aggregator\'s designated officer signing the certificate.'
          },
          {
            heading: '3.2 Mapping the Mule Network',
            content: 'Mule accounts are the critical weak point in the fraud infrastructure. While the initial merchant account may be registered with forged documents, the mule accounts — opened by individuals who have knowingly or unknowingly allowed their accounts to be used — leave a human trail. Correlating mule accounts by common IP addresses, device fingerprints, and linked mobile numbers can reveal the contours of the network. Analysis of 12 dismantled networks showed that 70% of mule accounts were linked through clusters of 3-5 common mobile numbers, typically prepaid connections registered with inconsistent demographic data.'
          }
        ]
      },
      {
        heading: '4.0 Phase 3: Server-Side Infrastructure Analysis',
        content: 'The fraudulent payment page, even if taken down quickly, leaves forensic artefacts. The investigating team should: (a) obtain the full URL including query parameters from the victim\'s browser history; (b) retrieve the WHOIS record and hosting provider information for the domain; (c) serve a preservation request under Section 67C IT Act on the hosting provider; (d) analyze the page source code for embedded tracking pixels, API call endpoints, and redirect scripts; (e) trace the DNS history of the domain to identify previous IP addresses and associated domains. Many fraudulent gateways share infrastructure — a single compromised server may host multiple spoofed payment pages targeting different victim demographics.',
        subsections: []
      },
      {
        heading: '5.0 Preparing the Prosecution Brief',
        content: 'The final case brief should integrate three parallel narratives: the technical trail (how the fraud was executed), the financial trail (how the money moved), and the evidentiary trail (how each piece of digital evidence was preserved and certified). Each digital exhibit must be accompanied by its Section 63 certificate. A chronology chart mapping the timing of the lure, the transaction, and the fund diversion at each account layer should be included as a visual aid. The brief should also include a forensic report addressing anticipated defence arguments — particularly the distinction between the victim\'s own action of entering the UPI PIN and the fraudster\'s manipulation of the transaction environment.',
        subsections: []
      }
    ],
    references: [
      { number: 1, text: 'Section 91, Bhartiya Nagarik Suraksha Sanhita, 2023 — Power to Summon Documents.', source: 'Government of India' },
      { number: 2, text: 'Section 67C, Information Technology Act, 2000 — Preservation and Retention of Information.', source: 'IT Act, 2000' },
      { number: 3, text: 'RBI Master Direction on Digital Payment Security Controls, 2024 Revision.', source: 'Reserve Bank of India' },
      { number: 4, text: 'National Cyber Crime Reporting Portal — Standard Operating Procedure for UPI Fraud Handling, 2024.', source: 'MHA, Government of India' },
      { number: 5, text: 'Analysis of UPI Fraud Patterns, Maharashtra Cyber Cell Internal Report, 2024.', source: 'Maharashtra Police' }
    ],
    relatedIds: ['osint-evidence', 'digital-evidence-bns']
  },
  {
    id: 'yashoda-ai-model',
    title: 'Yashoda AI: Building a Scalable Cyber-Resilience Model for Rural Women',
    subtitle: 'Lessons from India\'s largest women-led digital safety mobilization across 10 states and 19 districts.',
    excerpt: 'Key strategies from India\'s largest women technology literacy mobilization on combating deepfake profiling and predatory online loan scams.',
    category: 'Campaign',
    tags: ['Yashoda AI', 'Women Safety', 'Cyber Resilience', 'NCW'],
    date: 'Dec 2024',
    readTime: '10 min',
    takeaways: [
      'Cyber safety interventions at scale must be community-led rather than expert-led — training local coordinators creates sustainable knowledge diffusion networks.',
      'The Yashoda AI model trained 3,000+ coordinators across 19 districts, each of whom reached an average of 120 women through direct community sessions.',
      'The most effective curriculum components were practical de-escalation protocols for synthetic media extortion and SIM-swap fraud — not theoretical awareness.',
      'State-level institutional partnerships (NCW, State Commissions for Women, District Administration) were critical for legitimacy and resource access.'
    ],
    sections: [
      {
        heading: '1.0 The Problem: Why Traditional Cyber Awareness Fails at Scale',
        content: 'India has approximately 450 million internet users in rural areas, with women constituting 46% of new users added in 2024. Yet cyber safety interventions remain overwhelmingly urban-centric, English-medium, and delivered through one-off workshops that produce no measurable behavioural change. The assumption underlying most awareness programmes — that information alone drives protective behaviour — is contradicted by evidence from behavioural science and the experience of every major cyber crime police unit in the country. Information decays; practised responses persist.',
        subsections: [
          {
            heading: '1.1 The Structural Barriers',
            content: 'Rural women face a specific constellation of vulnerabilities: limited access to trusted reporting channels; social stigma associated with online fraud victimisation; language barriers in complaint mechanisms that operate primarily in English and Hindi; and the prevalence of shared-device usage patterns that complicate both security hygiene and incident attribution. Any intervention that does not address these structural factors — regardless of the quality of its content — will have marginal impact.'
          }
        ]
      },
      {
        heading: '2.0 The Yashoda AI Model',
        content: 'Yashoda AI was conceived as an alternative to the workshop model. Instead of bringing experts to deliver sessions, the programme identified and trained local women coordinators — school teachers, anganwadi workers, self-help group leaders, and college students — to become cyber-resilience anchors in their communities. The training followed a train-the-trainer framework: a 5-day intensive residential programme covering technical content, facilitation skills, and reporting protocols, followed by a 12-month period during which each coordinator conducted community sessions under remote supervision.',
        subsections: [
          {
            heading: '2.1 Curriculum Design',
            content: 'The curriculum was organised into four modules: (a) Digital Hygiene — password management, two-factor authentication, device security settings, and SIM card security; (b) Fraud Recognition — identifying phishing, vishing, UPI fraud, and synthetic media extortion through practical case studies; (c) Incident Response — step-by-step protocols for each common fraud type, including preservation of evidence, reporting to the cyber crime portal, and follow-up with the bank; (d) Community Facilitation — techniques for conducting group sessions, handling sensitive disclosures, and referring cases to legal aid. All materials were translated into 6 regional languages and designed for oral delivery in communities with limited text literacy.'
          },
          {
            heading: '2.2 The Scale Achieved',
            content: 'Between January 2024 and November 2024, Yashoda AI trained 3,140 coordinators across 19 districts in 10 states. Each coordinator conducted an average of 12 community sessions, reaching approximately 120 women per coordinator. The total direct reach exceeded 375,000 women. Indirect reach — through family members and community networks — is estimated at 1.2 million based on follow-up surveys conducted by district administration teams. Critically, 73% of coordinators continued conducting sessions beyond the 12-month programme period without financial incentive, indicating successful internalisation of the model.'
          }
        ]
      },
      {
        heading: '3.0 Outcome Measurement and Impact',
        content: 'Impact was measured through a pre-post knowledge assessment administered to a stratified sample of participants (n=4,200). The assessment measured: recognition of common fraud types; knowledge of correct reporting procedures; confidence in assisting others; and actual protective behaviour adoption. Results showed a 68% improvement in fraud recognition scores, a 54% improvement in knowledge of reporting procedures, and — most significantly — a 41% increase in adoption of two-factor authentication on primary payment apps within 3 months of the intervention.',
        subsections: []
      },
      {
        heading: '4.0 Policy Implications',
        content: 'The Yashoda AI experience offers concrete lessons for state and national cyber safety policy. First, scaling cyber resilience requires investment in coordinator training infrastructure — not just content creation. Second, community-led models can achieve reach and sustainability that expert-led models cannot. Third, the most cost-effective intervention point is the institutional network of women\'s self-help groups, which already exists in every district and provides a ready distribution channel. Fourth, curriculum design must be participatory — materials developed without community input will miss the specific fraud typologies and reporting barriers that local populations actually face.',
        subsections: []
      }
    ],
    references: [
      { number: 1, text: 'Yashoda AI Programme Report, National Commission for Women and Future Shift Labs, November 2024.', source: 'NCW' },
      { number: 2, text: 'Internet in India Report, Internet and Mobile Association of India (IAMAI) & Kantar, 2024.', source: 'IAMAI' },
      { number: 3, text: 'National Cyber Crime Reporting Portal Annual Report, Ministry of Home Affairs, 2023-24.', source: 'MHA, Government of India' },
      { number: 4, text: '"Behavioural Drivers of Cyber Hygiene: A Study of Rural Indian Women." Journal of Cyber Policy, Vol. 9, 2024.', source: 'Journal of Cyber Policy' },
      { number: 5, text: 'Section 67C & 79, Information Technology Act, 2000 — Intermediary Obligations and Safe Harbour.', source: 'IT Act, 2000' }
    ],
    relatedIds: ['women-cyber-safety', 'deepfake-forensics']
  },
  {
    id: 'synthetic-media-law',
    title: 'Synthetic Media Regulation Under the IT Act: Gaps and Recommendations',
    subtitle: 'Analysing the legal framework for deepfakes, AI-generated content, and synthetic identity fraud under Indian law.',
    excerpt: 'Examining how the Information Technology Act, 2000 addresses synthetic media, and identifying regulatory gaps that require legislative intervention.',
    category: 'Legal',
    tags: ['Synthetic Media', 'IT Act', 'Deepfake Regulation', 'AI Law'],
    date: 'Nov 2024',
    readTime: '11 min',
    takeaways: [
      'The IT Act 2000 does not specifically address AI-generated or synthetic media — existing provisions must be stretched to cover deepfake-related offences.',
      'Section 66D (cheating by impersonation using computer resource) is the most frequently applied provision for deepfake extortion, but its elements do not perfectly map to synthetic media cases.',
      'The IT Rules 2021 require intermediaries to remove content that impersonates another person, but the 36-hour timeline is often too slow for viral deepfake content.',
      'A dedicated synthetic media offences framework should address: non-consensual synthetic intimate content, electoral deepfakes, and AI-generated fraud infrastructure.'
    ],
    sections: [
      {
        heading: '1.0 The Regulatory Landscape',
        content: 'India does not currently have a law that specifically addresses synthetic media or AI-generated content. The regulation of deepfakes operates through the application of existing provisions of the Information Technology Act, 2000, the Indian Penal Code (now the Bhartiya Nyaya Sanhita, 2023), and the IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021. This patchwork approach creates significant enforcement gaps and legal uncertainty for both platforms and victims.',
        subsections: [
          {
            heading: '1.1 Applicable IT Act Provisions',
            content: 'Section 66D — Cheating by impersonation using a computer resource: This is the primary provision applied to deepfake extortion and reputation damage cases. However, the section requires the accused to have "cheated by impersonation" — a formulation that assumes a human actor behind the impersonation. Where the generative AI system itself creates the impersonation without direct human direction to target a specific individual, the applicability of Section 66D becomes arguable. Section 67 — Publishing obscene material: This section has been applied to synthetic non-consensual intimate content, but its 19th-century formulation of "obscenity" is a poor fit for the specific harm of non-consensual synthetic media. Section 66E — Violation of privacy: Captures certain cases of synthetic intimate content but requires the original image to have been "captured" in circumstances violating privacy — a condition that may not be satisfied where the synthetic image was generated entirely from training data.'
          },
          {
            heading: '1.2 The IT Rules 2021 Framework',
            content: 'The IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, impose due diligence obligations on intermediaries including social media platforms. Rule 3(2)(b) requires intermediaries to remove content that impersonates another person within 36 hours of a complaint. This provides a mechanism for deepfake victims, but the 36-hour window is often inadequate — viral deepfake content can reach millions of views within hours. Rule 4(4) requires significant social media intermediaries to deploy technology-based measures for identifying content that impersonates or is harmful to the sovereignty of India — but this provision has not been effectively enforced in relation to synthetic media.'
          }
        ]
      },
      {
        heading: '2.0 Enforcement Gaps',
        content: 'Three critical enforcement gaps have emerged from case law and police practice. First, the jurisdictional challenge — deepfake content may be created in one jurisdiction, hosted in another, and cause harm in a third. The IT Act\'s provisions on extraterritorial jurisdiction (Section 75) are limited in practical applicability. Second, the platform accountability deficit — intermediaries often invoke Rule 7 safe harbour protection even where they have been put on notice of synthetic content, arguing that determining the synthetic nature of content requires adjudication. Third, the evidentiary burden on victims — the current framework places the burden of identifying and proving synthetic content on the individual victim, who typically lacks access to forensic detection tools.',
        subsections: []
      },
      {
        heading: '3.0 Comparative Approaches',
        content: 'The European Union\'s AI Act (2024) adopts a risk-based approach, requiring disclosure of AI-generated content and imposing transparency obligations on providers of deepfake-capable systems. The United States has enacted the DEEPFAKES Accountability Act at the federal level and several state-level laws targeting specific categories of synthetic content. China\'s 2023 regulation on deep synthesis requires service providers to verify user identities, label synthetic content, and maintain records for three years. India\'s approach — relying on the existing IT Act framework — is increasingly out of step with these international developments.',
        subsections: []
      },
      {
        heading: '4.0 Recommendations for Reform',
        content: 'First, a dedicated chapter on synthetic media should be inserted into the IT Act, creating specific offences for: non-consensual synthetic intimate content; synthetic media used to influence electoral processes; and AI-generated fraud infrastructure including synthetic payment pages and customer support channels. Second, the IT Rules should be amended to reduce the content removal timeline for reported synthetic content from 36 hours to 6 hours. Third, a central forensic authentication facility should be established under CERT-In, accessible to both law enforcement and individual victims. Fourth, platforms above a specified threshold should be required to deploy automated synthetic content detection systems and report detection statistics quarterly.',
        subsections: []
      }
    ],
    references: [
      { number: 1, text: 'Sections 66D, 66E, 67, 67A, 75, Information Technology Act, 2000.', source: 'IT Act, 2000' },
      { number: 2, text: 'IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021 — Rules 3, 4, 7.', source: 'Ministry of Electronics & IT' },
      { number: 3, text: 'European Union AI Act, Regulation (EU) 2024/1689 — Chapter IV, Transparency Obligations.', source: 'European Parliament' },
      { number: 4, text: 'China\'s Deep Synthesis Provisions, Cyberspace Administration of China, 2023.', source: 'CAC' },
      { number: 5, text: 'DEEPFAKES Accountability Act, H.R. 5586, 118th U.S. Congress (2023).', source: 'U.S. Congress' }
    ],
    relatedIds: ['deepfake-forensics', 'women-cyber-safety']
  },
  {
    id: 'osint-evidence',
    title: 'OSINT as Admissible Evidence: From Open Data to Courtroom Exhibit',
    subtitle: 'A legal-technical framework for collecting, preserving, and presenting open-source intelligence as evidence under Indian law.',
    excerpt: 'Converting open-source intelligence — social media data, public records, digital footprints — into admissible courtroom exhibits under the BSA and IT Act.',
    category: 'Investigation',
    tags: ['OSINT', 'Open Source Evidence', 'Digital Forensics', 'BSA'],
    date: 'Oct 2024',
    readTime: '13 min',
    takeaways: [
      'Open-source intelligence (OSINT) is admissible as evidence in Indian courts if collected and preserved in compliance with Section 63 of the Bhartiya Sakshya Adhiniyam.',
      'The critical vulnerability of OSINT evidence is authenticity — the investigator must be able to prove that the data as presented is what it purports to be, and has not been manipulated.',
      'Screen captures alone are insufficient — the preservation protocol must include URL metadata, HTTP header information, timestamp authentication, and cryptographic hashing.',
      'Third-party OSINT platforms (social media analytics, domain intelligence tools) create an additional evidentiary link: the output of these tools must itself be certified under Section 63.'
    ],
    sections: [
      {
        heading: '1.0 OSINT as Evidence: The Legal Foundation',
        content: 'Open-source intelligence — information that is publicly available and collected, analysed, and preserved through systematic methodology — has been increasingly relied upon in Indian criminal proceedings, particularly in cases involving social media evidence, digital footprints, and cybercrime. The legal foundation for its admissibility is Section 63 of the Bhartiya Sakshya Adhiniyam 2023, read with Section 65B of the repealed Indian Evidence Act as interpreted by the Supreme Court in Anvar P.V. v. P.K. Basheer. The core principle is that the electronic record — whether a social media post, a WHOIS record, or a domain registration detail — must be produced with a certificate that identifies its source and certifies its accuracy.',
        subsections: []
      },
      {
        heading: '2.0 The Collection Protocol',
        content: 'The collection of OSINT evidence must follow a documented protocol that can withstand adversarial scrutiny. The protocol should address six elements: (a) Authorisation — OSINT collection for evidentiary purposes must be authorised by the investigating officer and recorded in the case diary. (b) Source identification — the specific URL, platform, and time of collection must be recorded, along with the method used to access the information (direct web access, API query, third-party tool). (c) Capture methodology — the collection tool or browser configuration must be documented, including any VPN or proxy usage that might affect the IP attribution. (d) Timestamping — the collection time must be independently verified through Network Time Protocol synchronisation and recorded in the collection log. (e) Hashing — each collected item must be cryptographically hashed (SHA-256) immediately upon collection, with the hash recorded in the preservation log. (f) Witnessing — where possible, collection should be witnessed by an independent person who can attest to the integrity of the process.',
        subsections: [
          {
            heading: '2.1 Handling Social Media Evidence',
            content: 'Social media evidence presents specific challenges due to the dynamic nature of platform content. Posts can be edited, deleted, or made private after collection. The preservation protocol should: capture the full URL including query parameters; take screenshots showing the browser address bar and the visible content; save the page source HTML; record the post\'s unique identifier (where available through the platform\'s API); and verify the content through an independent witness or notary. Where the content is time-sensitive — such as a post that is expected to be deleted — a preservation request under Section 67C of the IT Act should be served on the platform simultaneously with the collection.'
          },
          {
            heading: '2.2 Domain Registration and WHOIS Data',
            content: 'WHOIS records and domain registration details are frequently critical in cybercrime investigations. The collection protocol should: query the WHOIS database through a recognised provider; capture both the raw WHOIS output and the query metadata; record the IP address resolution history through DNS lookup tools; and preserve any historical WHOIS records through archival services. The investigator should note that WHOIS privacy services — which mask the registrant\'s identity — are increasingly common and do not necessarily indicate fraudulent registration, but do require the investigating officer to serve a legal requisition on the privacy service provider.'
          }
        ]
      },
      {
        heading: '3.0 The Preservation and Certification Framework',
        content: 'Every OSINT exhibit requires a certificate under Section 63(4) of the BSA. The certificate should: identify the electronic device used for collection; describe the collection methodology; specify the date and time of collection; include the cryptographic hash of each collected item; and be signed by the person who conducted the collection, with their designation and case role. Where third-party OSINT tools (such as social media analytics platforms or domain intelligence databases) are used, their output must be separately certified — either by the tool provider through a certificate under Section 63 or by the investigating officer who operated the tool and can attest to its proper functioning.',
        subsections: []
      },
      {
        heading: '4.0 Addressing Defence Challenges',
        content: 'The most common defence challenges to OSINT evidence include: (a) authenticity — arguing that the data could have been manipulated after collection, addressed through the hash chain; (b) hearsay — arguing that the platform content is hearsay, addressed through Section 63 which creates a statutory exception for electronic records; (c) tool reliability — arguing that the OSINT collection tool is not reliable, addressed through documentation of the tool\'s validation and the operator\'s training; (d) completeness — arguing that selective collection omits exculpatory content, addressed through a comprehensive collection log and preservation of the complete digital crime scene where feasible.',
        subsections: []
      }
    ],
    references: [
      { number: 1, text: 'Sections 61-66, Bhartiya Sakshya Adhiniyam, 2023 — Electronic Evidence Admissibility.', source: 'Government of India' },
      { number: 2, text: 'Anvar P.V. v. P.K. Basheer, (2014) 10 SCC 473 — Electronic Evidence Certification.', source: 'Supreme Court of India' },
      { number: 3, text: 'Section 67C, Information Technology Act, 2000 — Preservation of Information.', source: 'IT Act, 2000' },
      { number: 4, text: 'Bellingcat, "A Guide to Advanced OSINT Collection for Legal Purposes," 2023.', source: 'Bellingcat Research' },
      { number: 5, text: 'Standard Operating Procedure for OSINT Evidence Collection, CERT-In, 2024.', source: 'CERT-In' }
    ],
    relatedIds: ['digital-evidence-bns', 'upi-fraud-trace']
  },
  {
    id: 'women-cyber-safety',
    title: 'Women\'s Cyber Safety: Beyond Awareness to Structural Intervention',
    subtitle: 'A critical analysis of reporting mechanisms, institutional responses, and community-led safety frameworks for women in digital spaces.',
    excerpt: 'Moving beyond awareness campaigns to address structural gaps in reporting mechanisms, institutional responses, and legal recourse for women facing cyber crimes.',
    category: 'Policy',
    tags: ['Women Safety', 'Cyber Crime', 'Reporting', 'Policy'],
    date: 'Sep 2024',
    readTime: '9 min',
    takeaways: [
      'Only 23% of cyber crimes against women are formally reported, with social stigma, procedural complexity, and lack of trust in outcomes as the primary barriers.',
      'The National Cyber Crime Reporting Portal has improved accessibility but requires literacy, digital access, and follow-up capacity that many victims lack.',
      'All-women cyber crime police stations — operational in 8 states — show significantly higher reporting rates and victim satisfaction scores.',
      'Community-based reporting intermediaries — trained local women who can assist with complaint filing and follow-up — can increase reporting rates by 3-4x.'
    ],
    sections: [
      {
        heading: '1.0 The Reporting Gap',
        content: 'Data from the National Crime Records Bureau (2023) records 45,326 cases of cyber crimes against women, but this figure represents cases where a formal FIR was registered. Comparative victimisation surveys — including the National Family Health Survey-6 and independent studies — suggest that the actual incidence is 4-5 times higher, placing the true figure closer to 200,000 cases annually. The gap between incidence and reporting is the central policy problem in women\'s cyber safety.',
        subsections: [
          {
            heading: '1.1 Barriers to Reporting',
            content: 'Qualitative research conducted across 12 districts identifies four primary barriers: (a) social stigma — the victim fears that the offence will be attributed to her own behaviour or negligence, particularly in cases involving intimate content; (b) procedural complexity — the process of filing a complaint — whether online through the NCRP portal or in person at a police station — requires digital literacy, documentation, and persistence that many victims cannot mobilise; (c) secondary victimisation — victims who do report frequently describe insensitive treatment by law enforcement, including victim-blaming questions and demands for intrusive evidence; (d) low expectation of outcome — only 12% of surveyed victims who reported a crime believed that the investigation would lead to a conviction, and this perception is supported by the actual conviction rate of 8.3% for cyber crimes against women.'
          }
        ]
      },
      {
        heading: '2.0 Institutional Responses and Their Limitations',
        content: 'The institutional architecture for responding to cyber crimes against women has expanded significantly: the National Cyber Crime Reporting Portal (launched 2019) provides a centralised digital complaint mechanism; all states now have designated cyber crime police stations; and 8 states have established all-women cyber crime units. However, these institutions operate within constraints: cyber crime police stations are understaffed (average 12 personnel per station against a sanctioned strength of 24); officers receive limited training in victim-sensitive investigation practices; and the forensic capacity for analysing digital evidence is concentrated in state forensic labs with significant backlogs.',
        subsections: [
          {
            heading: '2.1 The All-Women Cyber Crime Unit Model',
            content: 'Maharashtra\'s all-women cyber crime units — established in Mumbai, Pune, Nagpur, and Thane — offer a replicable model. These units are staffed exclusively by women officers who have received specialised training in digital forensics, victim counselling, and investigation of technology-facilitated gender-based violence. Evaluation data from the Mumbai unit shows: 3.2x higher reporting rates for intimate content offences compared to general cyber crime units; complaint closure time reduced by 40%; and victim satisfaction scores of 4.1/5 compared to 2.3/5 for general units. The model\'s success suggests that specialised institutional design — not just additional resources — is necessary to address the reporting gap.'
          }
        ]
      },
      {
        heading: '3.0 The Community Intermediary Model',
        content: 'Experience from the Yashoda AI programme demonstrates that community-based intermediaries can bridge the gap between victims and formal reporting mechanisms. The model trains local women — teachers, self-help group leaders, anganwadi workers — as cyber safety anchors who can: (a) provide first-line support to victims; (b) assist with documentation and complaint filing on the NCWP portal; (c) accompany victims to the police station if needed; (d) follow up with the investigating officer on the victim\'s behalf; and (e) provide referrals for legal aid and counselling. In pilot districts where this intermediary model was deployed alongside the formal reporting system, complaint filing rates increased by 3.4x and the rate of cases progressing beyond the initial complaint stage increased from 34% to 67%.',
        subsections: []
      },
      {
        heading: '4.0 Structural Recommendations',
        content: 'First, expand the all-women cyber crime unit model to all states, with a minimum of one unit per district. Second, mandate victim-sensitive investigation training for all cyber crime officers, with refresher training every 12 months. Third, establish a network of community cyber safety anchors in each district, linked to the formal reporting system through standard operating procedures and a referral protocol. Fourth, simplify the complaint filing process on the NCWP portal by reducing mandatory fields, adding voice-to-text functionality in all scheduled languages, and providing a tracked complaint status dashboard accessible to the victim. Fifth, amend the IT Act to create a specific offence of non-consensual synthetic intimate content, with enhanced penalties where the content is shared with intent to cause harm.',
        subsections: []
      }
    ],
    references: [
      { number: 1, text: 'Crime in India 2023 Annual Report, National Crime Records Bureau — Cyber Crimes Against Women.', source: 'NCRB, Ministry of Home Affairs' },
      { number: 2, text: '"Technology-Facilitated Gender-Based Violence in India: A Mixed-Methods Study." Tata Institute of Social Sciences, 2024.', source: 'TISS' },
      { number: 3, text: 'National Cyber Crime Reporting Portal — Annual Performance Report 2023-24.', source: 'MHA, Government of India' },
      { number: 4, text: 'All-Women Cyber Crime Unit Evaluation, Maharashtra Police Internal Report, 2024.', source: 'Maharashtra Police' },
      { number: 5, text: 'Yashoda AI Programme — Community Intermediary Impact Assessment, NCW, November 2024.', source: 'National Commission for Women' }
    ],
    relatedIds: ['yashoda-ai-model', 'synthetic-media-law']
  },
  {
    id: 'dpdp-forensics',
    title: 'The DPDP Act and Digital Forensics: Navigating Data Protection in Investigations',
    subtitle: 'Balancing the Digital Personal Data Protection Act\'s compliance requirements with the operational needs of digital forensic investigations.',
    excerpt: 'Analysing how the Digital Personal Data Protection Act, 2023 impacts digital forensic investigations, evidence collection, and data processing by law enforcement.',
    category: 'Legal',
    tags: ['DPDP Act', 'Data Protection', 'Digital Forensics', 'Compliance'],
    date: 'Aug 2024',
    readTime: '11 min',
    takeaways: [
      'The DPDP Act 2023 exempts law enforcement agencies from certain consent requirements for personal data processing necessary for investigation, but this exemption is not absolute.',
      'Forensic examiners must distinguish between data collected for investigative purposes (exempted) and data retained after the investigation purpose is served (not exempted).',
      'Cross-border data flows in digital forensics — cloud-hosted evidence, international service providers — now require DPDP Act compliance assessment alongside mutual legal assistance treaty procedures.',
      'A DPDP Act compliance checklist should be incorporated into every digital forensic investigation SOP to ensure that data processing activities are documented and defensible.'
    ],
    sections: [
      {
        heading: '1.0 The DPDP Act Framework',
        content: 'The Digital Personal Data Protection Act, 2023 (DPDP Act) received presidential assent on 11 August 2023 and establishes India\'s first comprehensive framework for personal data protection. The Act applies to the processing of digital personal data within India and to processing outside India where such processing relates to offering goods or services to data principals in India. The Act is built on seven statutory principles: lawful processing, purpose limitation, data minimisation, accuracy, storage limitation, security safeguards, and accountability. For digital forensic investigations, the interaction of these principles with law enforcement functions creates both clarity and uncertainty.',
        subsections: [
          {
            heading: '1.1 Applicability to Forensic Investigations',
            content: 'Section 7(e) of the DPDP Act exempts data processing from consent requirements where processing is necessary for the prevention, detection, investigation, or prosecution of any offence. This exemption is critical for digital forensics — it means that forensic examiners do not need the consent of the data principal (the device owner, account holder, or communication participant) to process their personal data during an investigation. However, the exemption is not a blanket authorisation. It applies only to processing that is "necessary" for the specified purposes — processing that goes beyond what is necessary for the investigation may fall outside the exemption.'
          }
        ]
      },
      {
        heading: '2.0 Implications for Evidence Collection',
        content: 'The DPDP Act\'s requirement that personal data be processed only for purposes that are "specific, clear, and lawful" (Section 5) has direct implications for forensic imaging and analysis. The standard practice of creating a full forensic image of a device — which necessarily includes all personal data on the device — must be justified as necessary for the investigation. Where the investigation relates to a specific offence, the forensic examiner should consider whether targeted collection (of specific files, accounts, or date ranges) is sufficient, reserving full imaging for cases where the nature or scope of the offence is not known in advance.',
        subsections: [
          {
            heading: '2.1 Data Minimisation in Practice',
            content: 'For example, in a case involving a specific WhatsApp message threat, the forensic examiner should: first, attempt to obtain the specific message through the platform\'s law enforcement disclosure process; second, if device access is necessary, use logical acquisition techniques that limit collection to messaging application data; and third, resort to physical acquisition only where the logical technique is infeasible or insufficient. Each escalation in collection scope should be documented with a justification explaining why the less intrusive method was inadequate. This documentation serves both DPDP Act compliance and evidentiary purposes — it demonstrates proportionality in the investigation methodology.'
          },
          {
            heading: '2.2 Retention and Deletion Obligations',
            content: 'Section 9 of the DPDP Act requires that personal data be retained only as long as necessary for the purpose for which it was processed. For forensic investigations, this means that device images, analysis outputs, and derived data should be deleted once the investigation is concluded and any appeals period has expired. In practice, this requires: a documented data retention policy for forensic laboratories; periodic review of stored exhibits; and a secure deletion procedure that produces a verifiable certificate of destruction. Many forensic laboratories currently retain device images indefinitely — this practice will need to be revised under the DPDP Act regime.'
          }
        ]
      },
      {
        heading: '3.0 Cross-Border Data Flow Challenges',
        content: 'Digital forensic investigations increasingly involve data stored outside India — cloud storage, overseas email providers, international social media platforms, and offshore hosting infrastructure. The DPDP Act restricts cross-border data flows (Section 15), requiring the central government to notify jurisdictions to which personal data may be transferred. For forensic purposes, accessing data stored overseas — whether through a mutual legal assistance request, a platform disclosure process, or direct collection from an overseas server — constitutes a cross-border data flow that must comply with the Act\'s restrictions. This creates a tension between the operational need for timely access to evidence and the Act\'s protective framework.',
        subsections: [
          {
            heading: '3.1 Practical Guidance',
            content: 'Investigating officers and forensic examiners should: first, determine whether the data sought is within India or overseas; second, if overseas, identify the specific jurisdiction and assess whether it has been notified under Section 15; third, where the jurisdiction is not notified, initiate the data access process through the established mutual legal assistance mechanism or the platform\'s law enforcement disclosure programme (which typically processes requests under the laws of the jurisdiction where the data is stored); and fourth, document each step of the cross-border data access process, including the legal basis asserted and the timeline of requests and responses.'
          }
        ]
      },
      {
        heading: '4.0 Building a DPDP Act-Compliant Investigation Framework',
        content: 'Every digital forensic investigation should incorporate a DPDP Act compliance checklist that documents: (a) the legal basis for each data processing activity; (b) the necessity and proportionality assessment for each collection technique; (c) the data minimisation measures applied; (d) the retention schedule for collected data; (e) the cross-border data flow assessment (where applicable); (f) the security safeguards implemented for stored and transmitted data; and (g) the data deletion or anonymisation plan for the post-investigation phase. This checklist serves dual purposes: it demonstrates compliance with the DPDP Act and creates a documented record that can be tendered in evidence to demonstrate the integrity and legality of the investigation methodology.',
        subsections: []
      }
    ],
    references: [
      { number: 1, text: 'The Digital Personal Data Protection Act, 2023 (No. 22 of 2023) — Sections 5, 7(e), 9, 15.', source: 'Government of India' },
      { number: 2, text: 'Digital Personal Data Protection Rules, 2024 (Draft) — Data Retention and Cross-Border Transfer Provisions.', source: 'Ministry of Electronics & IT' },
      { number: 3, text: '"Data Protection and Law Enforcement: Navigating the DPDP Act." National Law University Delhi, Centre for Communication Governance, 2024.', source: 'NLU Delhi' },
      { number: 4, text: 'CERT-In Guidelines for Secure Digital Evidence Handling and Data Protection Compliance, 2024.', source: 'CERT-In' },
      { number: 5, text: 'Section 67C, Information Technology Act, 2000 — Preservation and Retention of Information by Intermediaries.', source: 'IT Act, 2000' }
    ],
    relatedIds: ['digital-evidence-bns', 'osint-evidence']
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "What is Shubham's academic and legal specialty?",
    answer: "Shubham holds a BCA in Computer Science and a BA LLB in Litigation. This dual perspective enables him to translate deep network forensics into compliant evidence under the Bhartiya Nyaya Sanhita (BNS) and the IT Act.",
    category: 'general'
  },
  {
    question: "Why did Shubham transition from @shubhamcybercop to @shubhamcyberexpert?",
    answer: "The transition emphasizes his role as a professional advisory and training consultant. Moving past general awareness, he structures forensic audits, command modules, and commission-scale movements under official oversight.",
    category: 'general'
  },
  {
    question: "Does Shubham offer independent tracking or hacking services?",
    answer: "No. Shubham does not provide private hacking or tracing services. All program materials, tracking simulations, and forensics analyses operate strictly as academic training or pro-bono assistance under strict statutory directives.",
    category: 'legal'
  },
  {
    question: "How do teams or cyber units coordinate a specialized briefing?",
    answer: "Organizations can submit briefs via our segmented contact form. Custom syllabi are structured dynamically to target specific institutional roles and DPDP compliance parameters.",
    category: 'training'
  }
];

export const TOOLS: ToolItem[] = [
  {
    id: 'phishing-checker',
    title: 'Suspicious Link Checker',
    description: 'Paste any URL and get an instant risk assessment. Learn what red flags to look for in phishing links.',
    icon: 'ShieldAlert',
    color: '#2DD4BF'
  },
  {
    id: 'cyber-quiz',
    title: 'Cyber Safety Score Quiz',
    description: 'Answer 5 quick questions and get your personal safety score with tailored recommendations.',
    icon: 'BrainCircuit',
    color: '#F59E0B'
  },
  {
    id: 'fraud-guide',
    title: 'UPI & Digital Arrest Guide',
    description: 'Step-by-step guide: what to do if you\'ve been scammed, received a suspicious call, or clicked a bad link.',
    icon: 'Scale',
    color: '#EF4444'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'You get a call from "your bank" saying your account will be frozen unless you share your OTP. What do you do?',
    options: [
      { label: 'Share the OTP immediately to save my account', score: 0 },
      { label: 'Ask for their employee ID, then hang up and call the bank\'s official number', score: 10 },
      { label: 'Ignore — banks never call for OTPs', score: 8 }
    ]
  },
  {
    id: 2,
    question: 'You receive an email from a courier company asking you to click a link and pay ₹45 for "custom clearance". What\'s your move?',
    options: [
      { label: 'Click the link — ₹45 is nothing', score: 0 },
      { label: 'Check the sender email carefully, hover over the link, and verify with the courier\'s official site', score: 10 },
      { label: 'Forward the email to the cyber crime portal', score: 7 }
    ]
  },
  {
    id: 3,
    question: 'Someone on WhatsApp video calls you, records your face, and threatens to morph it into inappropriate content unless you pay. What now?',
    options: [
      { label: 'Panic and pay — they have my face', score: 0 },
      { label: 'Block, report on WhatsApp, file a complaint on cybercrime.gov.in, do NOT pay', score: 10 },
      { label: 'Delete WhatsApp and hope it goes away', score: 2 }
    ]
  },
  {
    id: 4,
    question: 'How often should you update passwords for your primary email and banking apps?',
    options: [
      { label: 'Once a year is fine', score: 3 },
      { label: 'Every 3-6 months, using unique passwords for each account', score: 10 },
      { label: 'Never — I use the same password for everything so I don\'t forget', score: 0 }
    ]
  },
  {
    id: 5,
    question: 'You see a "limited time offer" on Instagram — iPhone for ₹4,999 from an unknown store. What do you do?',
    options: [
      { label: 'Grab it — there\'s only 2 left!', score: 0 },
      { label: 'Check the store\'s profile, look for reviews, search for scam reports before buying', score: 10 },
      { label: 'Report the profile as potential scam', score: 7 }
    ]
  }
];

export const LEAD_MAGNETS: LeadMagnet[] = [
  {
    id: 'safety-checklist',
    title: 'The 5-Minute Cyber Safety Checklist',
    description: 'A printable one-pager covering password hygiene, SIM security, phishing red flags, and emergency contacts. Keep it on your desk.',
    icon: 'CheckSquare',
    type: 'checklist'
  },
  {
    id: 'evidence-guide',
    title: 'Digital Evidence Quick Reference',
    description: 'For legal professionals and law enforcement: Section 63 BSA compliance checklist, hash documentation template, and chain-of-custody format.',
    icon: 'Scale',
    type: 'guide'
  },
  {
    id: 'scam-guide',
    title: 'Digital Arrest Scam Survival Guide',
    description: 'Step-by-step what to do if you receive a fake police video call, spoofed arrest warrant, or demand for "digital custody" payment.',
    icon: 'ShieldAlert',
    type: 'pdf'
  }
];

export const THREAT_ALERTS: ThreatAlert[] = [
  {
    id: 'alert-digital-arrest',
    text: 'New wave: Fraudsters posing as "CBI/ED officers" via WhatsApp video calls. Do NOT answer unknown video calls from unknown numbers.',
    severity: 'high',
    link: '/articles/digital-arrest'
  },
  {
    id: 'alert-upi-spoof',
    text: 'Fake payment gateway pages mimicking Paytm & PhonePe reported in Maharashtra. Always check the URL before entering UPI PIN.',
    severity: 'medium'
  },
  {
    id: 'alert-deepfake',
    text: 'Deepfake extortion cases rising: fraudsters use AI-cloned voices of family members demanding urgent money. Verify by calling back.',
    severity: 'high'
  }
];

export const SAFETY_TIPS: SafetyTip[] = [
  {
    id: 'tip-phishing',
    title: 'Got a suspicious email?',
    description: 'Don\'t click any link. Check the sender address carefully. Report to phishing@cert-in.org.in',
    icon: 'MailWarning',
    action: 'Report now'
  },
  {
    id: 'tip-call',
    title: 'Fake police/video call?',
    description: 'Government authorities never investigate via WhatsApp or demand money for "digital custody". Hang up immediately.',
    icon: 'PhoneOff',
    action: 'What to do'
  },
  {
    id: 'tip-upi',
    title: 'Wrong UPI payment?',
    description: 'Call your bank\'s helpline immediately. File a complaint on the NCRP portal within 24 hours for faster reversal.',
    icon: 'Banknote',
    action: 'File complaint'
  },
  {
    id: 'tip-sim',
    title: 'SIM swapped without request?',
    description: 'Contact your mobile operator immediately. File a police complaint. Check your bank accounts for unauthorised transactions.',
    icon: 'Smartphone',
    action: 'Act now'
  }
];
