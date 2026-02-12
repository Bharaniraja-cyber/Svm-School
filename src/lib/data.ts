export type Course = {
  id: string;
  title: string;
  department: string;
  code: string;
  description: string;
  instructor: string;
  schedule: string;
  credits: number;
};

export type Staff = {
  id: string;
  name: string;
  title: string;
  department: string;
  email: string;
  phone: string;
  avatar: string;
};

export type NewsArticle = {
  id: string;
  title: string;
  date: string;
  summary: string;
  imageUrl: string;
  content: string;
};

export type Event = {
  id: string;
  title: string;
  date: string;
  description: string;
  type: 'event' | 'deadline' | 'holiday';
};

export type Forum = {
    id: string;
    title: string;
    description: string;
    threadCount: number;
    postCount: number;
};

export type Thread = {
    id: string;
    title: string;
    author: string;
    replies: number;
    lastPost: string;
};

export type Grade = {
    courseId: string;
    courseName: string;
    instructor: string;
    grade: string;
    credits: number;
};

export const courses: Course[] = [
  {
    id: 'cs101',
    title: 'Introduction to Computer Science',
    department: 'Computer Science',
    code: 'CS 101',
    description: 'A foundational course covering the principles of programming and computational thinking.',
    instructor: 'Dr. Evelyn Reed',
    schedule: 'Mon, Wed, Fri 10:00 AM - 11:00 AM',
    credits: 3,
  },
  {
    id: 'ma201',
    title: 'Calculus II',
    department: 'Mathematics',
    code: 'MA 201',
    description: 'Advanced topics in differential and integral calculus.',
    instructor: 'Dr. Samuel Chen',
    schedule: 'Tue, Thu 1:00 PM - 2:30 PM',
    credits: 4,
  },
  {
    id: 'ph150',
    title: 'Modern Physics',
    department: 'Physics',
    code: 'PH 150',
    description: 'An introduction to quantum mechanics and relativity.',
    instructor: 'Dr. Maria Garcia',
    schedule: 'Mon, Wed 2:00 PM - 3:30 PM',
    credits: 3,
  },
    {
    id: 'en220',
    title: 'Shakespearean Literature',
    department: 'English',
    code: 'EN 220',
    description: 'A deep dive into the major works of William Shakespeare.',
    instructor: 'Dr. Ben Carter',
    schedule: 'Tue, Thu 11:00 AM - 12:30 PM',
    credits: 3,
  },
];

export const staff: Staff[] = [
  {
    id: 's1',
    name: 'Dr. Evelyn Reed',
    title: 'Professor',
    department: 'Computer Science',
    email: 'e.reed@university.edu',
    phone: '123-456-7890',
    avatar: 'staff-1',
  },
  {
    id: 's2',
    name: 'Dr. Samuel Chen',
    title: 'Associate Professor',
    department: 'Mathematics',
    email: 's.chen@university.edu',
    phone: '123-456-7891',
    avatar: 'staff-2',
  },
  {
    id: 's3',
    name: 'Dr. Maria Garcia',
    title: 'Department Head',
    department: 'Physics',
    email: 'm.garcia@university.edu',
    phone: '123-456-7892',
    avatar: 'staff-3',
  },
  {
    id: 's4',
    name: 'Mr. David Lee',
    title: 'Admissions Officer',
    department: 'Admissions',
    email: 'd.lee@university.edu',
    phone: '123-456-7893',
    avatar: 'staff-4',
  },
  {
    id: 's5',
    name: 'Ms. Aisha Khan',
    title: 'Academic Advisor',
    department: 'Student Affairs',
    email: 'a.khan@university.edu',
    phone: '123-456-7894',
    avatar: 'staff-5',
  },
    {
    id: 's6',
    name: 'Dr. Ben Carter',
    title: 'Professor',
    department: 'English',
    email: 'b.carter@university.edu',
    phone: '123-456-7895',
    avatar: 'staff-6',
  },
];

export const news: NewsArticle[] = [
  {
    id: 'n1',
    title: 'New Science and Engineering Building Breaks Ground',
    date: '2024-10-26',
    summary: 'Construction has officially begun on the state-of-the-art Science and Engineering complex, expected to open in Fall 2026.',
    imageUrl: 'news-1',
    content: 'Full article content about the new building goes here.',
  },
  {
    id: 'n2',
    title: 'University Research Team Published in Nature Journal',
    date: '2024-10-22',
    summary: 'A team led by Dr. Maria Garcia has published a groundbreaking paper on quantum entanglement, bringing international recognition to our physics department.',
    imageUrl: 'news-2',
    content: 'Full article content about the research goes here.',
  },
  {
    id: 'n3',
    title: 'Annual Student Art Exhibition Opens to Public',
    date: '2024-10-20',
    summary: 'The annual student art exhibition is now open in the main gallery, showcasing incredible talent from across all disciplines.',
    imageUrl: 'news-3',
    content: 'Full article content about the art exhibition goes here.',
  },
];

const today = new Date();
export const events: Event[] = [
  {
    id: 'e1',
    title: 'Mid-term Exams Begin',
    date: new Date(today.getFullYear(), today.getMonth(), 15).toISOString(),
    description: 'The official start of the mid-term examination period.',
    type: 'deadline',
  },
  {
    id: 'e2',
    title: 'Fall Career Fair',
    date: new Date(today.getFullYear(), today.getMonth(), 20).toISOString(),
    description: 'Connect with top employers from various industries.',
    type: 'event',
  },
  {
    id: 'e3',
    title: 'Spring Registration Deadline',
    date: new Date(today.getFullYear(), today.getMonth() + 1, 5).toISOString(),
    description: 'Final day to register for Spring semester classes.',
    type: 'deadline',
  },
  {
    id: 'e4',
    title: 'Thanksgiving Break',
    date: new Date(today.getFullYear(), 10, 28).toISOString(),
    description: 'University closed for Thanksgiving break.',
    type: 'holiday',
  },
  {
    id: 'e5',
    title: 'Guest Lecture: AI in Modern Society',
    date: new Date(today.getFullYear(), today.getMonth(), 8).toISOString(),
    description: 'A special lecture by a leading AI researcher.',
    type: 'event',
  },
];


export const forums: Forum[] = [
    { id: 'f1', title: 'General Discussion', description: 'Talk about anything campus-related.', threadCount: 152, postCount: 1234 },
    { id: 'f2', title: 'Computer Science', description: 'Discussions on CS courses, projects, and careers.', threadCount: 88, postCount: 976 },
    { id: 'f3', title: 'Student Life', description: 'Housing, dining, clubs, and events.', threadCount: 210, postCount: 2453 },
    { id: 'f4', title: 'Marketplace', description: 'Buy, sell, and trade textbooks and other items.', threadCount: 56, postCount: 234 },
];

export const threads: Thread[] = [
    { id: 't1', title: 'Best study spots in the library?', author: 'Alice', replies: 12, lastPost: '2 hours ago' },
    { id: 't2', title: 'CS101 Midterm Study Group', author: 'Bob', replies: 8, lastPost: '5 hours ago' },
    { id: 't3', title: 'Anyone else confused by the latest Physics homework?', author: 'Charlie', replies: 25, lastPost: '22 minutes ago' },
    { id: 't4', title: 'Looking for a roommate for next semester', author: 'Diana', replies: 4, lastPost: '1 day ago' },
];

export const grades: Grade[] = [
    { courseId: 'cs101', courseName: 'Intro to Computer Science', instructor: 'Dr. Evelyn Reed', grade: 'A', credits: 3 },
    { courseId: 'ma201', courseName: 'Calculus II', instructor: 'Dr. Samuel Chen', grade: 'B+', credits: 4 },
    { courseId: 'ph150', courseName: 'Modern Physics', instructor: 'Dr. Maria Garcia', grade: 'A-', credits: 3 },
    { courseId: 'en220', courseName: 'Shakespearean Literature', instructor: 'Dr. Ben Carter', grade: 'B', credits: 3 },
];
