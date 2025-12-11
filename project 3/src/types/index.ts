export interface Academy {
  id: string;
  name: string;
  description: string;
  logo?: string;
  coverImage: string;
  location: {
    address: string;
    district: string;
    city: string;
    coordinates: {
      lat: number;
      lng: number;
    }
  };
  contact: {
    phone: string;
    email: string;
    website: string;
  };
  specializations: string[];
  targetSchools: string[];
  programs: string[];
  testPrep: string[];
  faculty: Faculty[];
  facilities: string[];
  successMetrics: {
    avgSATScore?: number;
    avgACTScore?: number;
    topUniversityPlacements: UniversityPlacement[];
  };
  tuition: {
    range: {
      min: number;
      max: number;
    };
    currency: string;
  };
  rating: number;
  reviewCount: number;
  verified: boolean;
  featured: boolean;
  achievements?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Faculty {
  id: string;
  name: string;
  title: string;
  image: string;
  education: string[];
  specialization: string[];
  experience: string;
  bio: string;
}

export interface UniversityPlacement {
  year: number;
  university: string;
  count: number;
}

export interface Review {
  id: string;
  academyId: string;
  userId: string;
  userName: string;
  rating: number;
  content: string;
  pros: string[];
  cons: string[];
  teachingQuality: number;
  facilities: number;
  curriculum: number;
  communication: number;
  verified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: string;
  academyId: string;
  userId: string;
  userName: string;
  content: string;
  parentId?: string; // For replies
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'parent' | 'academy' | 'admin';
  profile?: {
    phone?: string;
    children?: {
      grade: string;
      interests: string[];
    }[];
  };
  preferences?: {
    savedAcademies: string[];
    searchHistory: string[];
  };
  createdAt: string;
  updatedAt: string;
}

export interface SearchFilters {
  query?: string;
  location?: {
    city?: string;
    district?: string;
  };
  specializations?: string[];
  targetSchools?: string[];
  gradeLevel?: string[];
  testPrep?: string[];
  tuitionRange?: {
    min?: number;
    max?: number;
  };
  rating?: number;
  sortBy?: 'relevance' | 'rating' | 'reviewCount' | 'createdAt';
}

export interface FilterOptions {
  searchTerm?: string;
  categories?: string[];
  cities?: string[];
  ratings?: number[];
  grades?: string[];
}

export interface Academy {
  id: string;
  name: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  imageUrl: string;
  founded: number;
  rating: number;
  categories: string[];
  features: string[];
  facilities?: string[];
  operatingHours?: string;
  closedDays?: string;
  classInfo?: {
    maxStudents: number;
    timeSlots: string[];
    individualGuidance: boolean;
  };
  tuitionInfo?: {
    basic: { price: number; sessions: string; duration: string };
    intermediate: { price: number; sessions: string; duration: string };
    advanced: { price: number; sessions: string; duration: string };
  };
  galleryImages?: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
  ownerId?: string; // ID of the user who created this academy
  summaryInfo?: {
    studentCapacity?: string;
    ageGroup?: string;
    courseDuration?: string;
    subjects?: string;
    purpose?: string;
  };
}

export interface Department {
  id: string;
  academyId: string;
  name: string;
  description: string;
  imageUrl: string;
}

export interface Program {
  id: string;
  departmentId: string;
  name: string;
  description: string;
  duration: string;
  cost: number;
  startDates: string[];
  prerequisites: string[];
  imageUrl: string;
}

export interface Instructor {
  id: string;
  academyId: string;
  name: string;
  title: string;
  bio: string;
  imageUrl: string;
  specializations: string[];
  education: string[];
}

export interface Testimonial {
  id: string;
  academyId: string;
  studentName: string;
  programName: string;
  graduationYear: number;
  text: string;
  rating: number;
  imageUrl: string;
}