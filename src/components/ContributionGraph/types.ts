export interface ContributionDay {
  date: Date;
  count: number;
  level: 0 | 1 | 2 | 3 | 4; // 0 = no contributions, 4 = highest level
}

export interface ContributionData {
  [dateString: string]: ContributionDay;
}

export interface TooltipProps {
  day: ContributionDay | null;
  position: { x: number; y: number } | null;
}

export interface ContributionGraphProps {
  data?: ContributionData;
  year?: number;
  showTooltip?: boolean;
}