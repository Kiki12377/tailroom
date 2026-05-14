// 用户角色
export type UserRole = 'user' | 'admin';

// 用户档案类型（对应 profiles 表）
export interface Profile {
  id: string;
  email?: string;
  phone?: string;
  username?: string;
  display_name?: string;
  avatar_url?: string;
  bio?: string;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

// 用户类型（旧版兼容）
export interface User {
  id: string;
  email: string;
  username: string;
  avatar_url?: string;
  phone?: string;
  real_name?: string;
  created_at: string;
  updated_at: string;
}

// 义工申请类型
export interface VolunteerApplication {
  id: string;
  applicant_id: string;
  rescue_id: string;
  name: string;
  phone: string;
  availability?: string;
  experience?: string;
  motivation?: string;
  status: 'pending' | 'approved' | 'rejected';
  reviewer_id?: string;
  reviewed_at?: string;
  review_note?: string;
  created_at: string;
  applicant?: Profile;
}

// 义工申请表单类型
export interface VolunteerApplicationForm {
  name: string;
  phone: string;
  availability?: string;
  experience?: string;
  motivation?: string;
}

// 宠物档案类型
export interface PetProfile {
  id: string;
  owner_id: string;
  name: string;
  species: 'cat' | 'dog';
  breed?: string;
  gender?: 'male' | 'female' | 'unknown';
  birth_date?: string;
  weight?: number;
  color?: string;
  photo_url?: string;
  microchip_id?: string;
  vaccination_records: VaccinationRecord[];
  medical_history: MedicalRecord[];
  is_abandoned: boolean;
  created_at: string;
  updated_at: string;
  owner?: User;
}

// 疫苗记录类型
export interface VaccinationRecord {
  id: string;
  vaccine_name: string;
  vaccination_date: string;
  next_due_date?: string;
  veterinarian: string;
  notes?: string;
}

// 医疗记录类型
export interface MedicalRecord {
  id: string;
  date: string;
  diagnosis: string;
  treatment: string;
  veterinarian: string;
  notes?: string;
}

// 社区帖子类型
export interface CommunityPost {
  id: string;
  author_id: string;
  pet_id?: string;
  title: string;
  content: string;
  images: string[];
  category: string;
  likes_count: number;
  comments_count: number;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
  author?: User;
  pet?: PetProfile;
}

// 帖子评论类型
export interface PostComment {
  id: string;
  post_id: string;
  author_id: string;
  content: string;
  parent_id?: string;
  created_at: string;
  author?: User;
  replies?: PostComment[];
}

// 流浪猫救助类型
export interface StrayCatRescue {
  id: string;
  reporter_id: string;
  title: string;
  description: string;
  location: string;
  latitude?: number;
  longitude?: number;
  photos: string[];
  cat_count: number;
  health_status?: string;
  urgency_level: 'low' | 'medium' | 'high' | 'urgent';
  contact_phone: string;
  status: 'pending' | 'in_progress' | 'rescued' | 'closed';
  rescue_organization?: string;
  created_at: string;
  updated_at: string;
  reporter?: User;
}

// 表单类型
export interface PetProfileForm {
  name: string;
  species: 'cat' | 'dog';
  breed?: string;
  gender?: 'male' | 'female' | 'unknown';
  birth_date?: string;
  weight?: number;
  color?: string;
  photo_url?: string;
  microchip_id?: string;
}

export interface CommunityPostForm {
  pet_id?: string;
  title: string;
  content: string;
  category: string;
  images?: string[];
}

export interface StrayCatRescueForm {
  title: string;
  description: string;
  location: string;
  latitude?: number;
  longitude?: number;
  photos?: string[];
  cat_count: number;
  health_status?: string;
  urgency_level: 'low' | 'medium' | 'high' | 'urgent';
  contact_phone: string;
}