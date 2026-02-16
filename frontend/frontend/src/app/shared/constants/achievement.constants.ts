import { AchievementTier } from '../../core/models/achievement.model';

export const TIER_COLORS: Record<AchievementTier | string, string> = {
  'BRONZE': '#CD7F32',
  'SILVER': '#C0C0C0',
  'GOLD': '#FFD700',
  'PLATINUM': '#E5E4E2',
  'DIAMOND': '#B9F2FF'
};

export const TIER_EMOJIS: Record<AchievementTier | string, string> = {
  'BRONZE': '🥉',
  'SILVER': '🥈',
  'GOLD': '🥇',
  'PLATINUM': '💎',
  'DIAMOND': '👑'
};

export function getTierColor(tier: AchievementTier | string): string {
  return TIER_COLORS[tier] || '#999';
}

export function getTierEmoji(tier: AchievementTier | string): string {
  return TIER_EMOJIS[tier] || '🏅';
}
