import woman1 from '@/assets/profiles/woman1.jpg';
import man1 from '@/assets/profiles/man1.jpg';
import woman2 from '@/assets/profiles/woman2.jpg';
import man2 from '@/assets/profiles/man2.jpg';
import woman3 from '@/assets/profiles/woman3.jpg';
import man3 from '@/assets/profiles/man3.jpg';
import type { UserProfile } from '@/types';

export const dummyProfiles: UserProfile[] = [
  {
    id: 'p1',
    name: 'Sofia',
    age: 24,
    bio: 'Coffee addict ☕ | Travel lover ✈️ | Dog mom 🐕',
    location: 'New York, NY',
    interests: ['Travel', 'Coffee', 'Photography', 'Yoga'],
    photos: [woman1],
    verified: true,
    verificationStatus: 'verified',
    premium: false,
  },
  {
    id: 'p2',
    name: 'James',
    age: 27,
    bio: 'Software engineer by day, guitarist by night 🎸',
    location: 'San Francisco, CA',
    interests: ['Music', 'Coding', 'Hiking', 'Cooking'],
    photos: [man1],
    verified: true,
    verificationStatus: 'verified',
    premium: true,
  },
  {
    id: 'p3',
    name: 'Luna',
    age: 23,
    bio: 'Artist & free spirit 🎨 Let\'s explore the world together!',
    location: 'Los Angeles, CA',
    interests: ['Art', 'Dancing', 'Surfing', 'Festivals'],
    photos: [woman2],
    verified: false,
    verificationStatus: 'none',
    premium: false,
  },
  {
    id: 'p4',
    name: 'Ethan',
    age: 29,
    bio: 'Foodie who loves cooking Italian 🍝 Looking for my adventure partner',
    location: 'Chicago, IL',
    interests: ['Cooking', 'Wine', 'Running', 'Movies'],
    photos: [man2],
    verified: true,
    verificationStatus: 'verified',
    premium: false,
  },
  {
    id: 'p5',
    name: 'Mia',
    age: 25,
    bio: 'Bookworm 📚 | Cat person 🐱 | Weekend hiker',
    location: 'Seattle, WA',
    interests: ['Reading', 'Cats', 'Hiking', 'Tea'],
    photos: [woman3],
    verified: false,
    verificationStatus: 'none',
    premium: false,
  },
  {
    id: 'p6',
    name: 'Alex',
    age: 26,
    bio: 'Fitness enthusiast 💪 Nature lover 🌿 Always smiling',
    location: 'Austin, TX',
    interests: ['Fitness', 'Nature', 'Photography', 'Travel'],
    photos: [man3],
    verified: false,
    verificationStatus: 'none',
    premium: true,
  },
];
