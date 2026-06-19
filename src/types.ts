export interface Milestone {
  year: string;
  title: string;
  description: string;
  category: 'origin' | 'training' | 'forensics' | 'campaign' | 'national';
  details?: string[];
  location?: string;
  image?: string;
}

export interface Service {
  id: string;
  title: string;
  category: 'training' | 'governance' | 'advisory' | 'forensics';
  shortDesc: string;
  longDesc: string;
  audience: string;
  duration: string;
  outcomes: string[];
  relevance: string;
  iconName: string;
}

export interface Recognition {
  id: string;
  title: string;
  org: string;
  year: string;
  citationNo?: string;
  category: 'ips' | 'acp' | 'national' | 'educational';
  context: string;
  hasCertificate: boolean;
  relatedWork?: string;
  image: string;
  featured: boolean;
}

export interface Campaign {
  id: string;
  title: string;
  tagline: string;
  description: string;
  scope: string;
  reach: string;
  keyOutcomes: string[];
  audience: string;
  fullOverview: string;
  featured: boolean;
  image: string;
}

export interface MediaArticle {
  id: string;
  title: string;
  source: string;
  date: string;
  link: string;
  category: 'press' | 'editorial' | 'opinion';
  summary: string;
}

export interface PodcastEpisode {
  id: string;
  title: string;
  showName: string;
  episodeNo: string;
  duration: string;
  guestOf: string;
  summary: string;
  highlights: string[];
  youtubeId?: string;
  spotifyUrl?: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  designation: string;
  affiliation: string;
  quote: string;
  category: 'police' | 'academic' | 'corporate' | 'ncw';
}

export interface BlogSection {
  heading: string;
  content: string;
  subsections?: { heading: string; content: string }[];
}

export interface BlogReference {
  number: number;
  text: string;
  source?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  subtitle?: string;
  excerpt: string;
  category: string;
  tags: string[];
  date: string;
  readTime: string;
  takeaways: string[];
  sections: BlogSection[];
  references: BlogReference[];
  relatedIds?: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'legal' | 'training' | 'agency' | 'general';
}

export interface InquiryFormData {
  type: 'govt' | 'corporate' | 'academic' | 'media' | 'podcast' | 'general';
  name: string;
  email: string;
  designationOrTitle?: string;
  orgName?: string;
  stateOrRegion?: string;
  topicOfInterest?: string;
  timeline?: string;
  message: string;
  dpdpConsent: boolean;
}

export interface ToolItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: { label: string; score: number }[];
}

export interface LeadMagnet {
  id: string;
  title: string;
  description: string;
  icon: string;
  type: 'pdf' | 'checklist' | 'guide';
}

export interface ThreatAlert {
  id: string;
  text: string;
  severity: 'high' | 'medium' | 'info';
  link?: string;
}

export interface SafetyTip {
  id: string;
  title: string;
  description: string;
  icon: string;
  action: string;
  link?: string;
}

export interface PoliceInquiry {
  unitName: string;
  officerName: string;
  designation: string;
  state: string;
  officerCount: string;
  topics: string[];
  timeline: string;
  message: string;
  consent: boolean;
}

export interface LegalInquiry {
  name: string;
  email: string;
  organization: string;
  caseType: string;
  evidenceType: string;
  courtForum: string;
  description: string;
  timeline: string;
  consent: boolean;
}

export interface CorporateInquiry {
  companyName: string;
  industry: string;
  companySize: string;
  contactName: string;
  designation: string;
  email: string;
  scope: string[];
  concerns: string;
  timeline: string;
  consent: boolean;
}

export interface MediaInquiry {
  outlet: string;
  journalistName: string;
  email: string;
  topic: string;
  inquiryType: string;
  deadline: string;
  message: string;
  consent: boolean;
}

export interface Workshop {
  id: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  audience: string;
  audienceType: 'police' | 'legal' | 'corporate' | 'public';
  duration: string;
  format: 'In-Person' | 'Virtual' | 'Hybrid';
  heroImage: string;
  galleryImages: string[];
  keyOutcomes: string[];
  learningOutcomes: string[];
  stats: { label: string; value: string }[];
  featured: boolean;
}

export interface HelplineInquiry {
  name: string;
  email: string;
  issueType: string;
  urgency: string;
  description: string;
  consent: boolean;
}
