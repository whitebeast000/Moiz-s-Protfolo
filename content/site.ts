// Edit this file to update the site. A value starting with "TODO" is
// highlighted in `npm run dev` and hidden in production.
export const profile = {
  name: 'Abdul Moiz',
  title: 'Web and app developer',
  headline: 'I build apps and websites, then put them in people’s hands.',
  intro: 'Computer science student at the University of Chakwal working in React Native and React. Two Android apps on Google Play and a pet care site with its own API.',
  location: 'Chakwal, Punjab, Pakistan',
  availability: 'Open to paid internships and junior roles, including remote',
  email: 'abdulmoizcs20@gmail.com',
  github: 'https://github.com/whitebeast000',
  linkedin: 'https://www.linkedin.com/in/abdulm-384ba936a',
};

export type Project = {
  slug: string; name: string; kind: string; status: string; url: string; linkText: string;
  image: string; repo?: string; problem: string; role: string; built: string;
  decisions: string[]; stack: string[]; outcome: string;
};

export const projects: Project[] = [
  {
    slug: 'flexgo', name: 'FlexGo', kind: 'Home workout app', status: 'Live on Google Play',
    url: 'https://play.google.com/store/apps/details?id=com.zeenix.flexgo', linkText: 'Get FlexGo on Google Play',
    repo: 'https://github.com/whitebeast000/FlexGo', image: '/projects/flexgo.jpeg',
    problem: 'Guide and track a home workout with no account, no ads and no internet.',
    role: 'solo',
    built: '43 bodyweight exercises with animated guides, set and rest timers, workout history, goals and calorie estimates.',
    decisions: [
      'Profile and history stay on the phone with AsyncStorage, so it works offline and collects no data.',
      'Exercise guides are stick figures drawn with react-native-svg and driven by pose data, not video files.',
    ],
    stack: ['React Native CLI', 'TypeScript', 'React Navigation', 'AsyncStorage', 'react-native-svg', 'Formik'],
    outcome: 'Published on Google Play under the Zeenix developer name.',
  },
  {
    slug: 'vanishchat', name: 'VanishChat', kind: 'Vanishing text chat app', status: 'Live on Google Play',
    url: 'https://play.google.com/store/apps/details?id=com.zeenix.vanishclassnetwork', linkText: 'Get VanishChat on Google Play',
    image: '/projects/vanishchat.png',
    problem: 'Give a class one shared chatroom where conversations stay temporary.',
    role: 'solo ',
    built: 'Real-time messaging in a room joined by class access code. Messages disappear 30 seconds after delivery.',
    decisions: ['TODO: backend used and why', 'TODO: how the 30-second expiry is enforced (server or device?)'],
    stack: ['Android', 'React Native', 'NodeJs'],
    outcome: 'Published on Google Play under the Zeenix developer name.',
  },
  {
    slug: 'pawfect', name: 'Pawfect', kind: 'Pet care website', status: 'Live on the web',
    url: 'https://pawfect-seven.vercel.app', linkText: 'Visit Pawfect',
    repo: 'https://github.com/whitebeast000/Pawfect', image: '/projects/pawfect.png',
    problem: 'Keep each pet’s appointments, daily care, reminders and health records in one place.',
    role: 'team',
    built: 'A web front end and a PHP REST API with sign-up, email one-time codes, password reset and admin routes.',
    decisions: [
      'PHP 8.3 API on PostgreSQL (Supabase), packaged with Docker for Render.',
      'Signed (HS256) login tokens. One-time codes are stored hashed, expire, and count failed attempts.',
      'Login gives the same error for a wrong email or password, so accounts can’t be guessed from it.',
    ],
    stack: ['JavaScript', 'HTML', 'CSS', 'PHP 8.3', 'PostgreSQL', 'Supabase', 'Docker'],
    outcome: 'Front end deployed on Vercel.',
  },
];

export const experience = [
  { role: 'Frontend developer', org: 'Neusoftix (SMC-PVT) Ltd., Islamabad', period: 'July to September 2026',
    points: ['Developed responsive web pages with HTML, CSS and JavaScript.', 'Built user-friendly interfaces and implemented new features and improvements.'] },
];

export const education = [
  { title: 'BS Computer Science', org: 'University of Chakwal', period: '2024 to 2028 (expected)' },
  { title: 'HSSC, Pre-Medical', org: 'KIPS Education System', period: '2022 to 2024' },
];

export const skills: Record<string, string[]> = {
  Mobile: ['React Native', 'TypeScript', 'React Navigation', 'AsyncStorage'],
  Web: ['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
  'Backend and tools': ['REST APIs', 'PHP', 'PostgreSQL', 'Docker', 'Git', 'GitHub'],
};

export const certifications = ['Web Development Internship Certificate', 'Learn Tailwind CSS', 'Introduction to Cybersecurity Fundamentals'];

export const more = [
  { name: 'SignLingo', note: 'React Native app for deaf people, using camera and text-to-speech libraries', url: 'https://github.com/whitebeast000/SignLingo_App' },
  { name: 'Flower species detector', note: 'Jupyter notebook project', url: 'https://github.com/whitebeast000/Flower-Specie-Detector' },
];
