export interface HeroContent {
  title: string;
  subtitle: string;
  highlightsTitle: string;
  highlights: string[];
}

export interface Stat {
  value: string;
  label: string;
}

export interface AboutContent {
  title: string;
  description: string;
  features: string[];
  stats: Stat[];
}

export interface MedicalService {
  id: string;
  icon: string;
  name: string;
  description: string;
}

export interface Doctor {
  id: number;
  name: string;
  specialization: string;
  experienceYears: number;
}

export interface WorkingHours {
  days: string;
  time: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
  workingHours: WorkingHours[];
}

export interface HospitalData {
  name: string;
  tagline: string;
  hero: HeroContent;
  about: AboutContent;
  services: MedicalService[];
  doctors: Doctor[];
  contact: ContactInfo;
}
