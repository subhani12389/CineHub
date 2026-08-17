export type UserRoleCategory = 'CREATIVE' | 'CAST' | 'PRODUCTION' | 'ADMIN';

export type AvailabilityStatus = 'AVAILABLE_NOW' | 'AVAILABLE_FROM_DATE' | 'UNAVAILABLE';

export type LookingForOption = 
  | 'PROJECTS'
  | 'COLLABORATORS'
  | 'EMPLOYMENT'
  | 'FREELANCE'
  | 'CASTING'
  | 'CREW'
  | 'OTHER';

export interface UserSkill {
  id: string;
  name: string;
}

export interface UserExperience {
  id: string;
  role: string;
  company: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  description: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  thumbnail?: string;
  year?: number;
  format?: string;
  genre?: string;
  language?: string;
  userRole?: string;
  description?: string;
  videoUrl?: string;
  externalUrl?: string;
  awards?: string[];
  festivals?: string[];
}

export interface CreditItem {
  id: string;
  projectTitle: string;
  projectId?: string;
  role: string;
  year?: number;
  format?: string;
  verified: boolean;
}

export interface UserProfile {
  id: string;
  userId: string;
  fullName: string;
  username: string;
  avatarUrl?: string;
  coverUrl?: string;
  bio?: string;
  primaryRole: string;
  secondaryRoles: string[];
  skills: string[];
  yearsOfExperience: number;
  languages: string[];
  genres: string[];
  industry?: string;
  country: string;
  state: string;
  city: string;
  basedIn: string;
  willingToWorkIn: string[];
  availability: AvailabilityStatus;
  availableFrom?: string;
  lookingFor: LookingForOption[];
  isVerified: boolean;
  verificationBadge?: string;
  followersCount: number;
  followingCount: number;
  connectionsCount: number;
  imdbUrl?: string;
  socialLinks?: Record<string, string>;
  createdAt: string;
}

export interface PostMedia {
  id: string;
  url: string;
  type: 'IMAGE' | 'VIDEO';
  thumbnailUrl?: string;
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorUsername: string;
  authorAvatar?: string;
  authorRole: string;
  authorLocation?: string;
  content: string;
  media: PostMedia[];
  hashtags: string[];
  likesCount: number;
  commentsCount: number;
  isLiked?: boolean;
  isSaved?: boolean;
  createdAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  authorName: string;
  authorUsername: string;
  authorAvatar?: string;
  authorRole: string;
  content: string;
  createdAt: string;
}

export type ApplicationStatus = 'APPLIED' | 'REVIEWING' | 'SHORTLISTED' | 'INTERVIEW' | 'SELECTED' | 'REJECTED';

export interface Opportunity {
  id: string;
  title: string;
  projectId?: string;
  projectTitle?: string;
  ownerId: string;
  ownerName: string;
  ownerAvatar?: string;
  roleRequired: string;
  countRequired: number;
  description: string;
  responsibilities?: string;
  requiredSkills: string[];
  experienceLevel: string;
  genre?: string;
  language?: string;
  location: string;
  willingToWorkLocations: string[];
  startDate?: string;
  endDate?: string;
  budgetMin?: number;
  budgetMax?: number;
  currency: string;
  deadline?: string;
  isOpen: boolean;
  applicationsCount: number;
  createdAt: string;
}

export interface Application {
  id: string;
  opportunityId: string;
  opportunityTitle: string;
  applicantId: string;
  applicantProfile: UserProfile;
  expectedRemuneration?: string;
  coverMessage: string;
  portfolioFiles?: string[];
  status: ApplicationStatus;
  createdAt: string;
}

export type ProjectFormat = 'FEATURE_FILM' | 'SHORT_FILM' | 'WEB_SERIES' | 'DOCUMENTARY' | 'MUSIC_VIDEO' | 'ADVERTISEMENT' | 'OTHER';
export type ProjectPrivacy = 'PUBLIC' | 'UNLISTED' | 'PRIVATE';
export type ProjectStatus = 'PRE_PRODUCTION' | 'CASTING' | 'PRODUCTION' | 'POST_PRODUCTION' | 'COMPLETED';

export interface CastBlueprint {
  id: string;
  characterName: string;
  description: string;
  ageRange: string;
  gender?: string;
  roleType: 'MAIN' | 'SUPPORTING' | 'CAMEO' | 'EXTRA';
  requirements: string[];
  language?: string;
  experienceRequired?: string;
  budget?: number;
  status: 'REQUIRED' | 'SEARCHING' | 'SHORTLISTED' | 'SELECTED' | 'CONFIRMED';
  actorId?: string;
  actorName?: string;
}

export interface CrewBlueprint {
  id: string;
  role: string;
  countRequired: number;
  requiredSkills: string[];
  experienceRequired?: string;
  budget?: number;
  location?: string;
  status: 'REQUIRED' | 'SEARCHING' | 'SHORTLISTED' | 'SELECTED' | 'CONFIRMED';
  crewId?: string;
  crewName?: string;
}

export interface EquipmentPlan {
  id: string;
  name: string;
  category: 'CAMERA' | 'LIGHTING' | 'SOUND' | 'GRIP' | 'DRONE' | 'OTHER';
  quantity: number;
  rentalOrOwned: 'RENT' | 'OWNED';
  estimatedCost: number;
  status: 'NEEDED' | 'RESERVED' | 'ACQUIRED';
  notes?: string;
}

export interface LocationPlan {
  id: string;
  name: string;
  city: string;
  state: string;
  country: string;
  isIndoor: boolean;
  description?: string;
  shootingDays: number;
  permitRequired: boolean;
  rentalEstimate: number;
  travelCost: number;
  accommodationCost: number;
  status: 'SUGGESTED' | 'SCOUTED' | 'PERMITTED' | 'BOOKED';
  notes?: string;
}

export interface BudgetItem {
  id: string;
  category: 'PRE_PRODUCTION' | 'CAST' | 'CREW' | 'EQUIPMENT' | 'LOCATIONS' | 'TRAVEL' | 'FOOD' | 'POST_PRODUCTION' | 'MARKETING' | 'CONTINGENCY' | 'OTHER';
  description: string;
  estimatedCost: number;
  actualCost: number;
  notes?: string;
}

export interface ScheduleTask {
  id: string;
  title: string;
  category: string;
  assigneeName?: string;
  startDate: string;
  endDate: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
  notes?: string;
}

export interface FilmProject {
  id: string;
  ownerId: string;
  title: string;
  logline: string;
  synopsis: string;
  genre: string;
  language: string;
  industry?: string;
  format: ProjectFormat;
  targetAudience?: string;
  productionScale?: string;
  productionCompany?: string;
  status: ProjectStatus;
  privacy: ProjectPrivacy;
  expectedRelease?: string;
  posterUrl?: string;
  completionScore: {
    story: number;
    cast: number;
    crew: number;
    locations: number;
    equipment: number;
    budget: number;
    schedule: number;
    total: number;
  };
  cast: CastBlueprint[];
  crew: CrewBlueprint[];
  equipment: EquipmentPlan[];
  locations: LocationPlan[];
  budget: BudgetItem[];
  schedule: ScheduleTask[];
  createdAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  content: string;
  attachmentUrl?: string;
  readBy: string[];
  createdAt: string;
}

export interface Conversation {
  id: string;
  title?: string;
  isGroup: boolean;
  isProjectChat: boolean;
  projectId?: string;
  members: Array<{
    userId: string;
    fullName: string;
    avatarUrl?: string;
    role: string;
  }>;
  lastMessage?: Message;
  updatedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'LIKE' | 'COMMENT' | 'FOLLOW' | 'CONNECTION' | 'MESSAGE' | 'APPLICATION' | 'PROJECT_INVITE';
  title: string;
  message: string;
  linkUrl?: string;
  isRead: boolean;
  createdAt: string;
}
