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
  description: string;
  tech: string[];
  repoUrl?: string;
  demoUrl?: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
}

export interface TimelineItem {
  id: string;
  title: string;
  period: string;
  type: 'Học vấn' | 'Hoạt động' | 'Vận hành';
  description: string;
  photos: GalleryPhoto[];
}

export interface GallerySectionData {
  id: string;
  title: string;
  subtitle: string;
  photos: GalleryPhoto[];
}

export interface VideoClip {
  title: string;
  src: string;
  poster?: string;
}

export interface ProfileData {
  name: string;
  nickname: string;
  tagline: string;
  bio: string;
  avatar: string;
  location: string;
  status: string;
  minecraft: {
    username: string;
    skinUrl: string;
    capeUrl: string;
  };
  spotify: {
    playlistUrl: string;
  };
  novaVideos: VideoClip[];
  socials: SocialItem[];
  skillGroups: SkillGroup[];
  timeline: TimelineItem[];
  gallerySections: GallerySectionData[];
  projects: ProjectItem[];
}
