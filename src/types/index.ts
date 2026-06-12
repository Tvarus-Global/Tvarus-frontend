// ============================================
// TVARUS - Core Type Definitions
// ============================================

export type UserRole = "doctor" | "hospital" | "patient" | "tvarus" | null;

export type Currency = "USD" | "INR";

// --- User & Auth ---
export interface User {
  id: string;
  email: string;
  role: UserRole;
  name: string;
  avatar?: string;
  token?: string;
  roles?: string[];
  permissions?: string[];
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// --- Review ---
export interface Review {
  id: string;
  userName: string;
  userLocation: string;
  rating: number;
  comment: string;
  date: string;
  treatment?: string;
}

// --- Hospital ---
export interface Hospital {
  id: string;
  name: string;
  location: string;
  image: string;
  otherImages?: string[];
  accreditations: string[];
  specialties: string[];
  rating: number;
  reviews?: Review[];
  established: number;
  description?: string;
  infrastructure?: string[];
  website?: string;
  phone?: string;
}

// --- Doctor ---
export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  hospital: string;
  hospitalId?: string;
  experience: number;
  rating?: number;
  reviews?: Review[];
  image: string;
  qualifications: string;
  languages: string[];
  bio?: string;
  successRate?: string;
  patientsTreated?: number;
  availability?: string;
  imageObjectPosition?: string;
}

// --- Treatment ---
export interface FAQ {
  question: string;
  answer: string;
}

export interface MedicalPackage {
  id: string;
  treatmentId: string;
  hospitalId: string;
  name: string;
  duration: string;
  inclusions: string[];
  doctorIds: string[];
  price: number;
  addOns?: string[];
}

export interface TreatmentCategory {
  id: string;
  name: string;
  description: string;
  status: "ACTIVE" | "INACTIVE";
  createdBy: string;
  createdAt: string;
}

export interface TreatmentSubCategory {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  recoveryTime: string;
  status: "ACTIVE" | "INACTIVE";
  createdBy: string;
  createdAt: string;
}

export interface TreatmentPackage {
  id: string;
  subCategoryId: string;
  hospitalId: string;
  name: string;
  stayDuration: string;
  inclusions: string[];
  leadSurgeonName: string;
  leadSurgeonSpecialty: string;
  leadSurgeonExperience: string;
  leadSurgeonPhoto: string;
  price: number;
  status: "ACTIVE" | "INACTIVE";
  createdBy: string;
  createdAt: string;
}

export interface Treatment {
  id: string;
  name: string;
  category: string;
  description: string;
  longDescription?: string;
  recoveryTime: string;
  inpatientDuration?: string;
  successRate?: string;
  faqs?: FAQ[];
  relatedSpecialties?: string[];
}

// --- Blog ---
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  image: string;
  category?: "Guide" | "Story" | "News";
}

// --- Testimonial ---
export interface Testimonial {
  id: string;
  name: string;
  origin: string;
  treatment: string;
  quote: string;
  image: string;
  rating: number;
}

// --- API Response ---
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// --- Navigation ---
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
  icon?: string;
  requiresAuth?: boolean;
  roles?: UserRole[];
}
