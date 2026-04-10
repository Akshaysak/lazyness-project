import { Task, UserProfile } from '../types';

/**
 * Lazy Recommendation Engine
 * 
 * Logic for determining which task requires the least energy relative to the user's
 * current energy levels.
 */

/**
 * Returns the task that is most suitable for the user's current energy state.
 */
export function getRecommendedTask(tasks: Task[], profile: UserProfile): Task | null {
  const pendingTasks = tasks.filter(t => !t.completed);
  if (pendingTasks.length === 0) return null;

  const currentHour = new Date().getHours();
  const currentEnergy = profile.energyLevels[currentHour];

  // Sort by "Lazy Score"
  // Lower score = easier/better to do now
  return [...pendingTasks].sort((a, b) => {
    const scoreA = calculateLazyScore(a, currentEnergy);
    const scoreB = calculateLazyScore(b, currentEnergy);
    return scoreA - scoreB;
  })[0];
}

/**
 * Calculates a score for a task based on energy mismatch, difficulty, and deadlines.
 * A lower score indicates a more "lazy-friendly" task for the current moment.
 */
function calculateLazyScore(task: Task, currentEnergy: number): number {
  // Penalty for tasks that require more energy than the user currently has
  // energyRequired is 1-5, so we multiply by 20 to compare with 0-100 energy levels
  const energyMismatch = Math.max(0, (task.energyRequired * 20) - currentEnergy);
  
  // Difficulty is a direct penalty (1-5 scaled to 10-50)
  const difficultyPenalty = task.difficulty * 10;
  
  // Deadline urgency bonus (decreases score to prioritize)
  let deadlineBonus = 0;
  if (task.deadline) {
    const hoursLeft = (new Date(task.deadline).getTime() - Date.now()) / (1000 * 60 * 60);
    if (hoursLeft < 24) deadlineBonus = -50; // High priority if due within 24h
  }

  return energyMismatch + difficultyPenalty + deadlineBonus;
}

/**
 * Utility to group tasks by their physical location.
 */
export function groupTasksByLocation(tasks: Task[]): Record<string, Task[]> {
  return tasks.reduce((acc, task) => {
    const loc = task.location;
    if (!acc[loc]) acc[loc] = [];
    acc[loc].push(task);
    return acc;
  }, {} as Record<string, Task[]>);
}
