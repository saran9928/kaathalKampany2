export type CategoryType = 'All' | 'Weddings' | 'Corporate' | 'Celebrations' | 'Pre-Weddings' | 'Events';

export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  category: CategoryType;
  location: string;
  date: string;
  shortDescription: string;
  fullStory: string;
  coverImage: string;
  aspectRatio?: 'portrait' | 'landscape' | 'square' | 'tall';
  featured?: boolean;
  featuredStory?: boolean;
  servicesProvided: string[];
  galleryImages: {
    url: string;
    caption: string;
    aspectRatio?: 'portrait' | 'landscape' | 'square' | 'tall';
  }[];
  videoUrl?: string;
  droneFootageUrl?: string;
  vrExperienceUrl?: string;
  hasVR?: boolean;
  hasDrone?: boolean;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subheading: string;
  description: string;
  details: string[];
  image: string;
  isActive: boolean;
}

export interface AdditionalService {
  name: string;
  category: string;
  description: string;
  isActive: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  eventType: string;
  location: string;
  image?: string;
  isActive: boolean;
}

export interface BusinessContactInfo {
  companyName: string;
  descriptor: string;
  tagline: string;
  phone?: string;
  whatsappNumber?: string;
  email?: string;
  instagramUrl?: string;
  facebookUrl?: string;
  youtubeUrl?: string;
  coverageAreas: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  estimatedGuestCount?: string;
  servicesRequired: string[];
  message: string;
}
