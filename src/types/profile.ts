export type SocialPlatform =
  | 'github'
  | 'discord'
  | 'facebook'
  | 'instagram'
  | 'tiktok'
  | 'spotify';

export interface SocialItem {
  id: SocialPlatform;
  label: string;
  handle: string;
  url: string;
}

export interface ProjectItem {
  title: string;
  category?: string;
  description: string;
  tech: string[];
  repoUrl?: string;
  demoUrl?: string;
  role?: string;
  period?: string;
  problem?: string;
  solution?: string;
  highlights?: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface TimelineItem {
  title: string;
  period: string;
  type: 'Học vấn' | 'Hoạt động' | 'Vận hành';
  description: string;
}

export interface ProfileData {
  name: string;
  nickname: string;
  tagline: string;
  bio: string;
  avatar: string;
  location: string;
  status: string;
  socials: SocialItem[];
  skillGroups: SkillGroup[];
  timeline: TimelineItem[];
  projects: ProjectItem[];
}
