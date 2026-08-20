export interface AudioTrack {
  artist: string;
  title: string;
  avatar: string;
}

export interface Prompt {
  question: string;
  answer: string;
}

export interface Profile {
  id: string;
  name: string;
  age: number;
  isVerified?: boolean;
  isLive?: boolean;
  department: string;
  academicYear: string;
  campus?: string;
  distance?: string;
  occupation?: string;
  location?: string;
  image: string;
  secondaryImage?: string;
  galleryImages: string[];
  prompts?: Prompt[];
  quote?: string;
  audioTrack?: AudioTrack;
  tags?: string[];
  bio?: string;
  height?: string;
  drinking?: string;
  smoking?: string;
}

export interface MessageReaction {
  emoji: string;
  count: number;
}

export interface Message {
  id: string;
  senderId: string;
  text?: string;
  imageUrl?: string;
  audioUrl?: string;
  timestamp: string;
  isUser: boolean;
  reaction?: string;
}

export interface Conversation {
  id: string;
  profile: Profile;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: Message[];
}

export interface FilterOptions {
  ageMin: number;
  ageMax: number;
  maxDistance: number;
  verifiedOnly: boolean;
  liveOnly: boolean;
  lookingFor: string;
  department: string;
  academicYear: string;
}

export interface UserProfile {
  name: string;
  age: number;
  department: string;
  academicYear: string;
  bio: string;
  image: string;
  occupation: string;
  location: string;
  isGold: boolean;
  completionPercentage: number;
}

export type TabType = 'home' | 'explore' | 'likes' | 'chat' | 'profile';
