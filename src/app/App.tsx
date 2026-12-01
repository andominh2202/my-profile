import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PROFILE } from '../data/profile';
import { copyToClipboard } from '../utils/clipboard';
import { Navbar, type NavItem } from '../components/navigation/Navbar';
import { HeroSection } from '../components/hero/HeroSection';
import { AboutSection } from '../components/profile/AboutSection';
import { SkillsSection } from '../components/profile/SkillsSection';
import { ProjectsSection } from '../components/projects/ProjectsSection';
import { TimelineSection } from '../components/profile/TimelineSection';
import { NovaVideoSection } from '../components/video/NovaVideoSection';
import { MusicSection } from '../components/music/MusicSection';
import { ConnectSection } from '../components/contact/ConnectSection';
import { GalleryPage } from '../components/gallery/GalleryPage';
import { MinecraftGreeter } from '../components/minecraft/MinecraftGreeter';
import { Footer } from '../components/common/Footer';
import { Toast } from '../components/common/Toast';

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return 'MA';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[parts.length - 2].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'Giới thiệu' },
  { id: 'projects', label: 'Dự án' },
  { id: 'gallery', label: 'Hình ảnh' },
  { id: 'connect', label: 'Liên hệ' }
];

export function App() {
  const [view, setView] = useState<'home' | 'gallery'>('home');
  const [galleryFilter, setGalleryFilter] = useState<string>('all');
  const [activeId, setActiveId] = useState('about');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState('');
  const toastTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const validProjects = useMemo(
    () => PROFILE.projects.filter((p) => p.title.trim().length > 0),
    []
  );

  const githubUrl = useMemo(
    () => PROFILE.socials.find((s) => s.id === 'github')?.url || 'https://github.com/andominh2202',
    []
  );

  const handleCopy = useCallback(async (key: string, value: string) => {
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopiedKey(key);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedKey(null), 1800);
    }
    setToastMsg(ok ? `Đã copy: ${value}` : `Không copy được, hãy copy thủ công: ${value}`);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(''), 2200);
  }, []);

  const openGallery = useCallback((categoryId = 'all') => {
    setGalleryFilter(categoryId);
    setView('gallery');
    setActiveId('gallery');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const scrollToSection = useCallback((id: string) => {
    if (id === 'gallery') {
      openGallery('all');
      return;
    }

    const doScroll = () => {
      const target = document.getElementById(id);
      if (!target) return;
      setActiveId(id);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    };

    if (view !== 'home') {
      setView('home');
      window.setTimeout(doScroll, 40);
    } else {
      doScroll();
    }
  }, [view, openGallery]);

  useEffect(() => {
    if (view !== 'home' || !('IntersectionObserver' in window)) return;
    const sections = ['about', 'projects', 'connect']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );
    sections.forEach((sec) => io.observe(sec));
    return () => io.disconnect();
  }, [view]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Bỏ qua tới nội dung chính</a>

      <Navbar
        name={PROFILE.name}
        nickname={PROFILE.nickname}
        initials={getInitials(PROFILE.name)}
        githubUrl={githubUrl}
        items={NAV_ITEMS}
        activeId={activeId}
        onNavigate={scrollToSection}
      />

      <main id="main" className="container main-content" tabIndex={-1}>
        {view === 'gallery' ? (
          <GalleryPage
            key={galleryFilter}
            sections={PROFILE.gallerySections}
            initialFilter={galleryFilter}
            onBack={() => scrollToSection('top')}
          />
        ) : (
          <>
            <HeroSection
              profile={PROFILE}
              copiedKey={copiedKey}
              onCopy={handleCopy}
              onNavigate={scrollToSection}
            />

            <AboutSection profile={PROFILE} />
            <SkillsSection groups={PROFILE.skillGroups} />
            <ProjectsSection projects={validProjects} />
            <TimelineSection items={PROFILE.timeline} onOpenGallery={openGallery} />
            <NovaVideoSection videos={PROFILE.novaVideos} />
            <MusicSection playlistUrl={PROFILE.spotify.playlistUrl} />
            <ConnectSection
              profile={PROFILE}
              copiedKey={copiedKey}
              onCopy={handleCopy}
            />
          </>
        )}
      </main>

      <Footer
        name={PROFILE.name}
        nickname={PROFILE.nickname}
        onBackToTop={() => scrollToSection('top')}
      />

      <MinecraftGreeter
        username={PROFILE.minecraft.username}
        skinUrl={PROFILE.minecraft.skinUrl}
        capeUrl={PROFILE.minecraft.capeUrl}
      />

      <Toast message={toastMsg} />
    </>
  );
}
