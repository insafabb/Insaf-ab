import { Lawyer } from '../types';

export const LAWYERS: Lawyer[] = [
  {
    id: 'l1',
    name: 'Advocate Rajesh Kumar',
    photo: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=150&h=150&fit=crop&crop=face',
    experience: 15,
    languages: ['Hindi', 'English', 'Punjabi'],
    consultationFee: 400,
    rating: 4.8,
    specialization: 'Consumer Rights',
    city: 'Delhi',
    email: 'rajesh.kumar@insafab.in',
    phone: '+91 98765 43210',
    availability: ['Mon', 'Wed', 'Fri']
  },
  {
    id: 'l2',
    name: 'Advocate Sneha Deshmukh',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face',
    experience: 10,
    languages: ['Marathi', 'English', 'Hindi'],
    consultationFee: 400,
    rating: 4.9,
    specialization: 'Cyber Crime & IP',
    city: 'Mumbai',
    email: 'sneha.deshmukh@insafab.in',
    phone: '+91 98123 45678',
    availability: ['Mon', 'Tue', 'Thu']
  },
  {
    id: 'l3',
    name: 'Advocate Vikram Reddy',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face',
    experience: 12,
    languages: ['Telugu', 'English', 'Hindi'],
    consultationFee: 400,
    rating: 4.7,
    specialization: 'Property Law',
    city: 'Bengaluru',
    email: 'vikram.reddy@insafab.in',
    phone: '+91 99887 76655',
    availability: ['Tue', 'Thu', 'Sat']
  }
];

export const SPECIALIZATIONS = [
  'All Specializations',
  'Consumer Rights',
  'Cyber Crime & IP',
  'Property Law'
];

export const CITIES = [
  'All Cities',
  'Delhi',
  'Mumbai',
  'Bengaluru'
];
