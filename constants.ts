import { Student, Challenge, UserRole } from './types';

export const MOCK_CHALLENGES: Challenge[] = [
  {
    id: 'c1',
    title: 'Weekly LeetCode Sprint',
    description: 'Solve 5 medium difficulty problems on LeetCode focused on Dynamic Programming.',
    deadline: '2023-11-15',
    points: 50,
    type: 'Coding',
    participants: 45
  },
  {
    id: 'c2',
    title: 'System Design Quiz',
    description: 'A 20-question quiz on scalable system architectures.',
    deadline: '2023-11-12',
    points: 20,
    type: 'Quiz',
    participants: 112
  },
  {
    id: 'c3',
    title: 'Open Source Hackathon',
    description: 'Contribute a PR to any verified open source repository.',
    deadline: '2023-11-30',
    points: 100,
    type: 'Project',
    participants: 23
  }
];

export const MOCK_STUDENTS: Student[] = [
  {
    id: 's1',
    name: 'Alex Johnson',
    year: 3,
    email: 'alex.j@college.edu',
    section: 'A',
    cgpa: 8.9,
    attendance: 92,
    leetcodeScore: 1450,
    hackerRankScore: 600,
    placementStatus: 'Not Placed',
    internships: [
      { id: 'i1', company: 'TechCorp', role: 'Frontend Intern', duration: '3 Months', status: 'Approved' }
    ],
    achievements: [
      { id: 'a1', title: 'Hackathon Winner', date: '2023-09-10', type: 'Hackathon', status: 'Verified' },
      { id: 'a2', title: 'Paper Presentation', date: '2023-08-15', type: 'Technical', status: 'Pending' }
    ],
    indicatorScores: {
      academic: 90,
      attendance: 95,
      coding: 75,
      softSkills: 80,
      projects: 85,
      participation: 60
    }
  },
  {
    id: 's2',
    name: 'Priya Sharma',
    year: 4,
    email: 'priya.s@college.edu',
    section: 'B',
    cgpa: 9.2,
    attendance: 96,
    leetcodeScore: 1800,
    hackerRankScore: 900,
    placementStatus: 'Placed',
    internships: [
      { id: 'i2', company: 'InnovateAI', role: 'ML Intern', duration: '6 Months', status: 'Approved' }
    ],
    achievements: [
      { id: 'a3', title: 'Best Coder Award', date: '2023-10-01', type: 'Technical', status: 'Verified' }
    ],
    indicatorScores: {
      academic: 95,
      attendance: 98,
      coding: 92,
      softSkills: 85,
      projects: 90,
      participation: 88
    }
  },
  {
    id: 's3',
    name: 'Rahul Verma',
    year: 2,
    email: 'rahul.v@college.edu',
    section: 'A',
    cgpa: 7.5,
    attendance: 78,
    leetcodeScore: 800,
    hackerRankScore: 300,
    placementStatus: 'Not Placed',
    internships: [],
    achievements: [],
    indicatorScores: {
      academic: 70,
      attendance: 75,
      coding: 50,
      softSkills: 60,
      projects: 55,
      participation: 40
    }
  }
];

export const MOCK_USER_ROLES = [
  { role: UserRole.STUDENT, label: 'Student View (Alex - 3rd Yr)' },
  { role: UserRole.STAFF, label: 'Staff View (Prof. Smith)' },
  { role: UserRole.HOD, label: 'HOD View (Dr. Williams)' }
];
