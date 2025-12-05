export enum UserRole {
  STUDENT = 'STUDENT',
  STAFF = 'STAFF',
  HOD = 'HOD'
}

export interface Student {
  id: string;
  name: string;
  year: 1 | 2 | 3 | 4;
  cgpa: number;
  attendance: number;
  email: string;
  leetcodeScore: number;
  hackerRankScore: number;
  internships: Internship[];
  achievements: Achievement[];
  indicatorScores: IndicatorScores;
  placementStatus?: 'Not Placed' | 'Placed' | 'In Progress';
  section: string;
}

export interface Internship {
  id: string;
  company: string;
  role: string;
  duration: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

export interface Achievement {
  id: string;
  title: string;
  date: string;
  type: 'Technical' | 'Cultural' | 'Sports' | 'Hackathon';
  status: 'Pending' | 'Verified';
}

export interface IndicatorScores {
  academic: number;
  attendance: number;
  coding: number;
  softSkills: number;
  projects: number;
  participation: number;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  deadline: string;
  points: number;
  type: 'Coding' | 'Quiz' | 'Project';
  participants: number;
}

export interface Staff {
  id: string;
  name: string;
  department: string;
}

export interface HOD {
  id: string;
  name: string;
  department: string;
}
