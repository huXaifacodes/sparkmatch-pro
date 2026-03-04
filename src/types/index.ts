export interface UserProfile {
  id: string;
  name: string;
  age: number;
  bio: string;
  location: string;
  interests: string[];
  photos: string[];
  verified: boolean;
  verificationStatus: 'none' | 'pending' | 'verified';
  premium: boolean;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: number;
}

export interface Match {
  profileId: string;
  timestamp: number;
}
