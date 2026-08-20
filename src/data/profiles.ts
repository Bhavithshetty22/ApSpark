import { Profile, Conversation, FilterOptions } from '../types';

export const DEPARTMENTS = [
  'All Departments',
  'Computer Science (CS)',
  'Information Technology (IT)',
  'AI & Data Science (AI & DS)',
  'Electronics & Telecom (EXTC)',
  'Mechanical Engineering',
];

export const ACADEMIC_YEARS = [
  'All Years',
  '1st Year (FE)',
  '2nd Year (SE)',
  '3rd Year (TE)',
  '4th Year (BE)',
];

export const PROFILES: Profile[] = [
  {
    id: '1',
    name: 'Helen',
    age: 21,
    department: 'Information Technology (IT)',
    academicYear: '3rd Year (TE)',
    campus: 'AP Shah Campus • Canteen',
    isVerified: true,
    isLive: true,
    distance: 'On Campus',
    occupation: 'IT Student & UI Designer',
    location: 'AP Shah Institute',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
    ],
    prompts: [
      {
        question: 'My favorite spot on campus',
        answer: 'The IT Lab balcony during sunset or grabbing coffee at the campus canteen.',
      },
      {
        question: 'I get along best with people who...',
        answer: 'Can help me debug code or study for semester exams without stressing.',
      },
      {
        question: 'Current semester goal',
        answer: 'Ace the web dev project and find someone to hang out with after lectures.',
      },
    ],
    tags: ['IT Dept', 'Web Dev', 'Campus Coffee', 'Hackathons', 'Coding'],
    bio: '3rd Year IT student at AP Shah. Tech enthusiast by day, vinyl music collector by night. Looking for study buddies & coffee dates.',
    height: "5'7\"",
    drinking: 'Socially',
    smoking: 'Never'
  },
  {
    id: '2',
    name: 'Elizabeth',
    age: 20,
    department: 'Computer Science (CS)',
    academicYear: '2nd Year (SE)',
    campus: 'AP Shah Library',
    isVerified: true,
    isLive: false,
    distance: 'Library Wing B',
    occupation: 'CS Student & Artist',
    location: 'AP Shah Institute',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1000&q=80',
    ],
    quote: "IT'S YOU THAT I ADORE, AS WE DRIFT INTO THE NIGHT",
    audioTrack: {
      artist: 'Cigarettes After Sex',
      title: 'Sunsetz',
      avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80'
    },
    prompts: [
      {
        question: 'Best way to win me over',
        answer: 'Bring me iced coffee during exam prep in the library.',
      },
      {
        question: 'My Spotify top playlist',
        answer: 'Indie Rock & Lofi beats for late night coding sessions.',
      },
    ],
    tags: ['CS Dept', 'Indie Rock', 'Library', 'Design', 'Sunset Walks'],
    bio: '2nd Year CS Student. Always in the library or sketching in my notebook. Let us trade indie playlists!',
    height: "5'6\"",
    drinking: 'Socially',
    smoking: 'Never'
  },
  {
    id: '3',
    name: 'Viktoria Kr',
    age: 22,
    department: 'AI & Data Science (AI & DS)',
    academicYear: '4th Year (BE)',
    campus: 'Main Auditorium',
    isVerified: true,
    isLive: true,
    distance: 'On Campus',
    occupation: 'AI Lead & Model',
    location: 'AP Shah Institute',
    image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1000&q=80',
    ],
    prompts: [
      {
        question: 'College fest memory',
        answer: 'Hosting the annual cultural fest fashion show!',
      },
    ],
    tags: ['AI & DS', 'Final Year BE', 'Fest Lead', 'Fashion', 'Cocktails'],
    bio: '4th Year AI & Data Science student. Fest organizer, fashion lover, and tech enthusiast.',
    height: "5'9\"",
    drinking: 'Socially',
    smoking: 'Occasional'
  },
  {
    id: '4',
    name: 'Angel Williams',
    age: 19,
    department: 'Electronics & Telecom (EXTC)',
    academicYear: '1st Year (FE)',
    campus: 'Sports Ground',
    isVerified: true,
    isLive: false,
    distance: '0.5 miles away',
    occupation: 'EXTC Fresher & Athlete',
    location: 'AP Shah Hostel',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1000&q=80',
    ],
    prompts: [
      {
        question: 'As a fresher at AP Shah, I want to',
        answer: 'Make great friends across departments and explore campus sports.',
      },
    ],
    tags: ['EXTC Dept', 'Fresher FE', 'Sports', 'Nature', 'Surfing'],
    bio: '1st Year EXTC Fresher. Loving campus life, sports, and sunset vibes.',
    height: "5'8\"",
    drinking: 'Never',
    smoking: 'Never'
  }
];

export const EXPLORE_FILTERS = [
  { id: '1', label: 'CS Dept', active: false },
  { id: '2', label: 'IT Dept', active: false },
  { id: '3', label: 'AI & DS', active: false },
  { id: '4', label: '3rd Year TE', active: false },
  { id: '5', label: '4th Year BE', active: false },
  { id: '6', label: 'Verified', active: false },
];

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: 'c1',
    profile: PROFILES[0],
    lastMessage: 'Hey! Are you studying at the canteen table today?',
    lastMessageTime: '10:42 AM',
    unreadCount: 2,
    messages: [
      { id: 'm1', senderId: '1', text: 'Hey there! Saw you are in IT too.', timestamp: '10:30 AM', isUser: false },
      { id: 'm2', senderId: 'user', text: 'Yes! 3rd Year TE IT. Are you preparing for web dev lab?', timestamp: '10:35 AM', isUser: true },
      { id: 'm3', senderId: '1', text: 'Hey! Are you studying at the canteen table today?', timestamp: '10:42 AM', isUser: false },
    ]
  },
  {
    id: 'c2',
    profile: PROFILES[1],
    lastMessage: 'Let us meet in the library during lunch break 🎵',
    lastMessageTime: 'Yesterday',
    unreadCount: 0,
    messages: [
      { id: 'm4', senderId: '2', text: 'Loved your playlist recommendation!', timestamp: 'Yesterday', isUser: false },
      { id: 'm5', senderId: 'user', text: 'Sunsetz is the best study track.', timestamp: 'Yesterday', isUser: true },
      { id: 'm6', senderId: '2', text: 'Let us meet in the library during lunch break 🎵', timestamp: 'Yesterday', isUser: false },
    ]
  }
];

export const INITIAL_FILTERS: FilterOptions = {
  ageMin: 18,
  ageMax: 25,
  maxDistance: 25,
  verifiedOnly: false,
  liveOnly: false,
  lookingFor: 'Dating',
  department: 'All Departments',
  academicYear: 'All Years',
};
