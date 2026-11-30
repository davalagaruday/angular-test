import { HospitalData } from '../app/core/models/hospital.model';

export const MOCK_HOSPITAL_DATA: HospitalData = {
  name: 'Arvind ENT Hospitals',
  tagline: 'Ear · Nose · Throat',
  hero: {
    title: 'Specialized ENT Care You Can Trust',
    subtitle: 'Quality ENT treatment.',
    highlightsTitle: 'Why Choose Us',
    highlights: ['10+ years of trusted ENT care', 'Board-certified ENT specialists'],
  },
  about: {
    title: 'Caring for Your Ears, Nose & Throat',
    description: 'A dedicated ENT centre.',
    features: ['Expert ENT specialists', 'Modern facilities'],
    stats: [
      { value: '10+', label: 'Years of Experience' },
      { value: '15+', label: 'Expert ENT Specialists' },
    ],
  },
  services: [
    { id: 'ear', icon: '👂', name: 'Ear Treatment', description: 'Ear care.' },
    { id: 'nose', icon: '👃', name: 'Nose Treatment', description: 'Nose care.' },
    { id: 'throat', icon: '🗣️', name: 'Throat Treatment', description: 'Throat care.' },
  ],
  doctors: [
    { id: 1, name: 'Dr. Arvind Kumar', specialization: 'Senior ENT Surgeon', experienceYears: 18 },
    { id: 2, name: 'Dr. Priya Sharma', specialization: 'Otologist & Audiology', experienceYears: 12 },
    { id: 3, name: 'Dr. Rahul Mehta', specialization: 'Rhinology & Allergy', experienceYears: 10 },
  ],
  contact: {
    address: '123 Health Avenue, Hyderabad',
    phone: '+91 98765 43210',
    email: 'info@arvindenthospitals.com',
    workingHours: [
      { days: 'Mon – Sat', time: '9:00 AM – 8:00 PM' },
      { days: 'Sunday', time: '10:00 AM – 2:00 PM' },
    ],
  },
};
