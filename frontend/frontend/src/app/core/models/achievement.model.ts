export interface Achievement {
  id: number;
  code: string;
  title: string;
  description: string;
  iconUrl?: string;
  tier: AchievementTier;
  points: number;
  isSecret: boolean;
  createdAt: string;
  isUnlocked?: boolean;
  unlockedAt?: string;
}

export enum AchievementTier {
  BRONZE = 'BRONZE',
  SILVER = 'SILVER',
  GOLD = 'GOLD',
  PLATINUM = 'PLATINUM',
  DIAMOND = 'DIAMOND'
}
