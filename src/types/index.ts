export type CourseCategory = 'sql' | 'python' | 'excel' | 'powerbi';

export interface Course {
  id: string;
  title: string;
  description: string;
  category: CourseCategory;
  icon: string;
  levelCount: number;
  difficulty: string;
  duration: string;
  studentCount: number;
  badge?: string;
}

export interface Lesson {
  id: string;
  courseId: string;
  level: number; // 1 to 5
  title: string;
  description: string;
  order: number;
  duration: string;
}

export interface Challenge {
  id: string;
  courseId: string;
  level: number; // 1 to 5
  title: string;
  description: string;
  instructions: string;
  question: string;
  difficulty: 'easy' | 'medium' | 'hard';
  initialSchema: {
    tableName: string;
    columns: { name: string; type: string; description: string }[];
    rows: Record<string, any>[];
  };
  expectedSchema: {
    columns: string[];
    rows: Record<string, any>[];
  };
  points: number;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}
