import { ContributionData, ContributionDay } from './types';

/**
 * Generates the start date for the contribution graph
 * GitHub's graph starts from the first Sunday that comes at least 52 weeks before today
 */
export const getStartDate = (year: number): Date => {
  const firstDayOfYear = new Date(year, 0, 1);
  const dayOfWeek = firstDayOfYear.getDay();
  
  // Calculate days to go back to get to the previous Sunday
  // If it's already Sunday (0), don't go back
  const daysToGoBack = dayOfWeek === 0 ? 0 : dayOfWeek;
  
  // Get the first Sunday of the year or the last Sunday of the previous year
  const startDate = new Date(year, 0, 1 - daysToGoBack);
  
  return startDate;
};

/**
 * Generates the end date for the contribution graph
 * Ends on the last Saturday of the year or the last day of the year
 */
export const getEndDate = (year: number): Date => {
  const lastDayOfYear = new Date(year, 11, 31);
  const dayOfWeek = lastDayOfYear.getDay();
  
  // Calculate days to go forward to get to the next Saturday
  // If it's already Saturday (6), don't go forward
  const daysToGoForward = dayOfWeek === 6 ? 0 : 6 - dayOfWeek;
  
  // Get the last Saturday of the year or the first Saturday of the next year
  const endDate = new Date(year, 11, 31 + daysToGoForward);
  
  return endDate;
};

/**
 * Formats a date to YYYY-MM-DD string
 */
export const formatDateToString = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

/**
 * Gets the contribution level based on the count
 */
export const getContributionLevel = (count: number): 0 | 1 | 2 | 3 | 4 => {
  if (count === 0) return 0;
  if (count <= 3) return 1;
  if (count <= 6) return 2;
  if (count <= 9) return 3;
  return 4;
};

/**
 * Generates random contribution data for a year
 */
export const generateRandomContributionData = (year: number): ContributionData => {
  const startDate = getStartDate(year);
  const endDate = getEndDate(year);
  const data: ContributionData = {};
  
  const currentDate = new Date(startDate);
  
  while (currentDate <= endDate) {
    const dateString = formatDateToString(currentDate);
    const count = Math.floor(Math.random() * 15); // Random count between 0 and 14
    const level = getContributionLevel(count);
    
    data[dateString] = {
      date: new Date(currentDate),
      count,
      level
    };
    
    // Move to the next day
    currentDate.setDate(currentDate.getDate() + 1);
  }
  
  return data;
};

/**
 * Generates more realistic contribution data with patterns
 */
export const generatePatternedContributionData = (year: number): ContributionData => {
  const startDate = getStartDate(year);
  const endDate = getEndDate(year);
  const data: ContributionData = {};
  
  const currentDate = new Date(startDate);
  
  // Define activity patterns for different days of the week
  const weekdayPatterns = [
    0.2,  // Sunday (less active)
    0.8,  // Monday (very active)
    0.7,  // Tuesday (active)
    0.8,  // Wednesday (very active)
    0.7,  // Thursday (active)
    0.5,  // Friday (moderately active)
    0.1   // Saturday (least active)
  ];
  
  // Add some "vacation" periods with less activity
  const vacationPeriods = [
    { start: new Date(year, 11, 23), end: new Date(year, 0, 2) },  // Christmas/New Year
    { start: new Date(year, 6, 15), end: new Date(year, 7, 15) }   // Summer vacation
  ];
  
  // Add some "sprint" periods with high activity
  const sprintPeriods = [
    { start: new Date(year, 2, 1), end: new Date(year, 2, 14) },   // March sprint
    { start: new Date(year, 5, 1), end: new Date(year, 5, 14) },   // June sprint
    { start: new Date(year, 9, 1), end: new Date(year, 9, 14) }    // October sprint
  ];
  
  while (currentDate <= endDate) {
    const dateString = formatDateToString(currentDate);
    const dayOfWeek = currentDate.getDay();
    
    // Base probability based on day of week
    let activityProbability = weekdayPatterns[dayOfWeek];
    
    // Check if current date is in a vacation period
    for (const period of vacationPeriods) {
      if (currentDate >= period.start && currentDate <= period.end) {
        activityProbability *= 0.3; // Reduce activity during vacation
        break;
      }
    }
    
    // Check if current date is in a sprint period
    for (const period of sprintPeriods) {
      if (currentDate >= period.start && currentDate <= period.end) {
        activityProbability *= 1.5; // Increase activity during sprints
        break;
      }
    }
    
    // Generate count based on probability
    let count = 0;
    if (Math.random() < activityProbability) {
      // If we're active this day, generate a count based on the activity level
      const maxCount = Math.ceil(activityProbability * 15);
      count = Math.floor(Math.random() * maxCount) + 1;
    }
    
    const level = getContributionLevel(count);
    
    data[dateString] = {
      date: new Date(currentDate),
      count,
      level
    };
    
    // Move to the next day
    currentDate.setDate(currentDate.getDate() + 1);
  }
  
  return data;
};

/**
 * Formats the date for the tooltip display
 */
export const formatTooltipDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

/**
 * Get month labels for the contribution graph
 */
export const getMonthLabels = (year: number): { month: string; index: number }[] => {
  const startDate = getStartDate(year);
  const endDate = getEndDate(year);
  const labels: { month: string; index: number }[] = [];
  
  const currentDate = new Date(startDate);
  let currentMonth = currentDate.getMonth();
  let weekIndex = 0;
  
  while (currentDate <= endDate) {
    // If we've moved to a new month, add a label
    if (currentDate.getMonth() !== currentMonth) {
      currentMonth = currentDate.getMonth();
      
      // Only add a month if it's in the requested year
      if (currentDate.getFullYear() === year) {
        const monthName = currentDate.toLocaleDateString('en-US', { month: 'short' });
        labels.push({ month: monthName, index: weekIndex });
      }
    }
    
    // Move to the next week
    currentDate.setDate(currentDate.getDate() + 7);
    weekIndex++;
  }
  
  return labels;
};

/**
 * Get week data for the contribution graph
 */
export const getWeeksData = (data: ContributionData, year: number): ContributionDay[][] => {
  const startDate = getStartDate(year);
  const endDate = getEndDate(year);
  const weeks: ContributionDay[][] = [];
  
  const currentDate = new Date(startDate);
  let currentWeek: ContributionDay[] = [];
  
  while (currentDate <= endDate) {
    const dateString = formatDateToString(currentDate);
    
    // Add the day to the current week with a default value if no data exists
    currentWeek.push(data[dateString] ?? {
      date: new Date(currentDate),
      count: 0,
      level: 0
    });
    
    // If we've reached the end of a week (Saturday), start a new week
    if (currentDate.getDay() === 6) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
    
    // Move to the next day
    currentDate.setDate(currentDate.getDate() + 1);
  }
  
  // Add the last week if there are any days left
  if (currentWeek.length > 0) {
    weeks.push(currentWeek);
  }
  
  return weeks;
};