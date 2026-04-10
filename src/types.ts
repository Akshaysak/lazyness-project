/**
 * Represents the physical location where a task can be performed.
 */
export type Location = 'home' | 'library' | 'campus' | 'any';

/**
 * A smaller unit of work within a larger Task.
 */
export interface SubTask {
  id: string;
  title: string;
  completed: boolean;
}

/**
 * The primary data structure for a task in LazyFlow.
 */
export interface Task {
  id: string;
  title: string;
  /** Optional ISO date string for the task deadline. */
  deadline?: string;
  /** Difficulty rating from 1 (easy) to 5 (hard). */
  difficulty: number;
  /** Energy requirement from 1 (low) to 5 (high). */
  energyRequired: number;
  location: Location;
  completed: boolean;
  subTasks: SubTask[];
  /** AI-generated tip for completing the task with minimum energy. */
  lazyStrategy?: string;
  /** Timestamp of when the task was created. */
  createdAt: number;
}

/**
 * Available visual themes for the application.
 */
export type Theme = 'sage' | 'midnight' | 'sunset' | 'ocean' | 'lavender';

/**
 * User-specific settings and progress tracking.
 */
export interface UserProfile {
  /** Array of 24 values (0-100) representing energy levels throughout the day. */
  energyLevels: number[];
  /** Keywords or categories the user tends to avoid. */
  procrastinationTags: string[];
  /** Number of consecutive days with at least one completed task. */
  streak: number;
  /** The last date (toDateString) a task was completed to track streaks. */
  lastCompletedDate?: string;
  /** Selected visual theme. */
  theme?: Theme;
  /** Intensity of background glow effects (0-1). */
  glowIntensity?: number;
}
