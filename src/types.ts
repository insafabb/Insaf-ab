export interface Lawyer {
  id: string;
  name: string;
  photo: string;
  experience: number; // in years
  languages: string[];
  consultationFee: number; // in INR
  rating: number;
  specialization: string;
  city: string;
  email: string;
  phone: string;
  availability: string[]; // e.g. ["Mon", "Wed", "Fri"]
}

export interface Consultation {
  id: string;
  userId: string;
  lawyerId: string;
  lawyerName: string;
  date: string;
  time: string;
  type: 'video' | 'in-person' | 'phone';
  status: 'scheduled' | 'completed' | 'cancelled';
  notes?: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: string;
}

export interface SavedChat {
  id: string;
  userId: string;
  title: string;
  messages: ChatMessage[];
  timestamp: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface LegalArticle {
  title: string;
  content: string;
  readTime?: string;
}

export interface KeyLaw {
  actName: string;
  section: string;
  description: string;
}

export interface LibraryCategory {
  id: string;
  title: string;
  description: string;
  iconName: string;
  rights: string[];
  faqs: FAQ[];
  tips: string[];
  resources: string[];
  articles?: LegalArticle[];
  laws?: KeyLaw[];
}

export interface DocumentField {
  id: string;
  label: string;
  type: 'text' | 'textarea' | 'date';
  placeholder: string;
  defaultValue?: string;
}

export interface DocumentTemplate {
  id: string;
  name: string;
  description: string;
  fields: DocumentField[];
  generateContent: (answers: Record<string, string>) => string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  number: string;
  description: string;
  actionGuide: string[];
  iconName: string;
}

export interface UserProgress {
  userId: string;
  bookmarkedArticles: string[]; // LibraryCategory IDs
  learningPoints: number;
  completedQuizzes?: string[];
}
