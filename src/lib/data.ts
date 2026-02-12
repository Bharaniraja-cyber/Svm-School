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
    id: 'phy101',
    title: 'General Physics I',
    department: 'Science',
    code: 'PHY 101',
    description: 'An introduction to classical mechanics, heat, and sound.',
    instructor: 'Dr. Arul Kumar',
    schedule: 'Mon, Wed, Fri 9:00 AM - 10:00 AM',
    credits: 4,
  },
  {
    id: 'che101',
    title: 'General Chemistry I',
    department: 'Science',
    code: 'CHE 101',
    description: 'Fundamental principles of chemistry, including atomic structure and bonding.',
    instructor: 'Dr. Priya Sharma',
    schedule: 'Tue, Thu 10:00 AM - 11:30 AM',
    credits: 4,
  },
  {
    id: 'bio101',
    title: 'Introduction to Biology',
    department: 'Science',
    code: 'BIO 101',
    description: 'Exploring the fundamental concepts of cell biology, genetics, and evolution.',
    instructor: 'Dr. Suresh Gupta',
    schedule: 'Mon, Wed 1:00 PM - 2:30 PM',
    credits: 4,
  },
    {
    id: 'eng101',
    title: 'English Composition',
    department: 'Humanities',
    code: 'ENG 101',
    description: 'Developing skills in critical reading, writing, and argumentation.',
    instructor: 'Prof. Meena Iyer',
    schedule: 'Tue, Thu 2:00 PM - 3:30 PM',
    credits: 3,
  },
   {
    id: 'mat101',
    title: 'Calculus I',
    department: 'Mathematics',
    code: 'MAT 101',
    description: 'An introduction to differential calculus.',
    instructor: 'Dr. Rajesh Singh',
    schedule: 'Mon, Wed, Fri 11:00 AM - 12:00 PM',
    credits: 4,
  },
];

export const staff: Staff[] = [
  {
    id: 's1',
    name: 'Dr. Anjali Verma',
    title: 'Principal',
    department: 'Administration',
    email: 'principal@vetrivikaas.org',
    phone: '123-456-7890',
    avatar: 'staff-1',
  },
  {
    id: 's2',
    name: 'Mr. Ravi Prasad',
    title: 'Vice Principal',
    department: 'Administration',
    email: 'vp@vetrivikaas.org',
    phone: '123-456-7891',
    avatar: 'staff-2',
  },
  {
    id: 's3',
    name: 'Dr. Priya Sharma',
    title: 'Head of Science',
    department: 'Science',
    email: 'p.sharma@vetrivikaas.org',
    phone: '123-456-7892',
    avatar: 'staff-3',
  },
  {
    id: 's4',
    name: 'Mr. Sanjay Kumar',
    title: 'Admissions Head',
    department: 'Admissions',
    email: 'admissions@vetrivikaas.org',
    phone: '123-456-7893',
    avatar: 'staff-4',
  },
  {
    id: 's5',
    name: 'Ms. Deepa Mehta',
    title: 'Student Counselor',
    department: 'Student Affairs',
    email: 'd.mehta@vetrivikaas.org',
    phone: '123-456-7894',
    avatar: 'staff-5',
  },
    {
    id: 's6',
    name: 'Prof. Meena Iyer',
    title: 'Head of Humanities',
    department: 'Humanities',
    email: 'm.iyer@vetrivikaas.org',
    phone: '123-456-7895',
    avatar: 'staff-6',
  },
];

export const news: NewsArticle[] = [
  {
    id: 'n1',
    title: 'Vetri Vikaas Wins National Science Olympiad',
    date: '2024-10-26',
    summary: 'Our students have once again brought laurels to the school by securing top positions in the National Science Olympiad.',
    imageUrl: 'news-1',
    content: 'Full article content about the science olympiad victory goes here.',
  },
  {
    id: 'n2',
    title: 'Annual Sports Day a Grand Success',
    date: '2024-10-22',
    summary: 'The Annual Sports Day was celebrated with great enthusiasm, showcasing the athletic talents of our students.',
    imageUrl: 'news-2',
    content: 'Full article content about the sports day goes here.',
  },
  {
    id: 'n3',
    title: 'Inter-School Debate Competition Champions',
    date: '2024-10-20',
    summary: 'Our debate team has won the inter-school debate competition, demonstrating their exceptional oratory skills.',
    imageUrl: 'news-3',
    content: 'Full article content about the debate competition goes here.',
  },
];

const today = new Date();
export const events: Event[] = [
  {
    id: 'e1',
    title: 'Term 1 Examinations',
    date: new Date(today.getFullYear(), today.getMonth(), 15).toISOString(),
    description: 'The official start of the Term 1 examination period.',
    type: 'deadline',
  },
  {
    id: 'e2',
    title: 'Annual Science Exhibition',
    date: new Date(today.getFullYear(), today.getMonth(), 20).toISOString(),
    description: 'Showcasing innovative projects by our students.',
    type: 'event',
  },
  {
    id: 'e3',
    title: 'Winter Break Admissions Deadline',
    date: new Date(today.getFullYear(), today.getMonth() + 1, 5).toISOString(),
    description: 'Final day to register for new admissions.',
    type: 'deadline',
  },
  {
    id: 'e4',
    title: 'Diwali Break',
    date: new Date(today.getFullYear(), 10, 1).toISOString(),
    description: 'School closed for Diwali break.',
    type: 'holiday',
  },
  {
    id: 'e5',
    title: 'Parent-Teacher Meeting',
    date: new Date(today.getFullYear(), today.getMonth(), 8).toISOString(),
    description: 'A meeting to discuss student progress.',
    type: 'event',
  },
];


export const forums: Forum[] = [
    { id: 'f1', title: 'General Discussion', description: 'Talk about anything campus-related.', threadCount: 152, postCount: 1234 },
    { id: 'f2', title: 'Science Club', description: 'Discussions on science projects and ideas.', threadCount: 88, postCount: 976 },
    { id: 'f3', title: 'Student Life', description: 'Housing, dining, clubs, and events.', threadCount: 210, postCount: 2453 },
    { id: 'f4', title: 'Book Exchange', description: 'Buy, sell, and trade textbooks.', threadCount: 56, postCount: 234 },
];

export const threads: Thread[] = [
    { id: 't1', title: 'Best way to prepare for Physics exam?', author: 'Rohan', replies: 12, lastPost: '2 hours ago' },
    { id: 't2', title: 'Chemistry study group', author: 'Sita', replies: 8, lastPost: '5 hours ago' },
    { id: 't3', title: 'Need help with Calculus homework', author: 'Amit', replies: 25, lastPost: '22 minutes ago' },
    { id: 't4', title: 'Looking for old biology textbooks', author: 'Geeta', replies: 4, lastPost: '1 day ago' },
];

export const grades: Grade[] = [
    { courseId: 'phy101', courseName: 'General Physics I', instructor: 'Dr. Arul Kumar', grade: 'A', credits: 4 },
    { courseId: 'che101', courseName: 'General Chemistry I', instructor: 'Dr. Priya Sharma', grade: 'A-', credits: 4 },
    { courseId: 'bio101', courseName: 'Introduction to Biology', instructor: 'Dr. Suresh Gupta', grade: 'B+', credits: 4 },
    { courseId: 'eng101', courseName: 'English Composition', instructor: 'Prof. Meena Iyer', grade: 'A', credits: 3 },
    { courseId: 'mat101', courseName: 'Calculus I', instructor: 'Dr. Rajesh Singh', grade: 'B', credits: 4 },
];
