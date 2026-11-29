import type { ProfileData } from '../types/profile';

export const PROFILE: ProfileData = {
  name: 'Đỗ Minh An',
  nickname: 'Nope0612',
  tagline: 'Gamer · Người nghe nhạc · Thích code dạo',
  bio:
    'Xin chào! Mình là một người thích chơi game, nghe nhạc và mày mò công nghệ. ' +
    'Ban ngày học/làm việc, buổi tối leo rank cùng bạn bè. Cứ thoải mái kết bạn ' +
    'qua các mạng xã hội bên dưới nhé!',
  avatar: 'assets/avatar.svg',
  cover: 'assets/cover.svg',
  location: 'Việt Nam',
  status: 'Thường online buổi tối',

  socials: [
    { id: 'github', label: 'GitHub', handle: 'andominh2202', url: 'https://github.com/andominh2202' },
    { id: 'discord', label: 'Discord', handle: 'anwir0612', url: '' },
    { id: 'facebook', label: 'Facebook', handle: 'dominhan0612', url: 'https://www.facebook.com/dominhan0612' },
    { id: 'instagram', label: 'Instagram', handle: '@nope061206', url: 'https://www.instagram.com/nope061206' },
    { id: 'tiktok', label: 'TikTok', handle: '@dominhan0612', url: 'https://www.tiktok.com/@dominhan0612' }
  ],

  gamerTags: [
    { platform: 'riot', label: 'Riot ID', value: '' },
    { platform: 'minecraft', label: 'Minecraft', value: '' }
  ],

  spotify: {
    playlistUrl: 'https://open.spotify.com/playlist/0MD6yrNQFFWtP85FWxtblF?si=5108c0f62fd9443f'
  },

  games: [
    { title: 'Valorant', genre: 'FPS chiến thuật', image: '', note: 'Main Duelist, đang cày lên Diamond.' },
    { title: 'League of Legends', genre: 'MOBA', image: '', note: 'Đi Mid là chính, thỉnh thoảng gánh team.' },
    { title: 'Teamfight Tactics', genre: 'Auto battler', image: '', note: 'Chơi thư giãn sau mỗi trận rank căng thẳng.' },
    { title: 'Minecraft', genre: 'Sandbox / Sinh tồn', image: '', note: 'Xây nhà, đào hầm cùng hội bạn trên server riêng.' }
  ],

  hobbies: [
    { icon: '🎧', title: 'Nghe nhạc', desc: 'Lo-fi khi học, V-pop và EDM khi chơi game.' },
    { icon: '🎮', title: 'Chơi game', desc: 'FPS, MOBA và những tựa game sinh tồn cùng bạn bè.' },
    { icon: '💻', title: 'Code', desc: 'Mày mò làm web và mấy công cụ nhỏ cho vui.' },
    { icon: '📸', title: 'Chụp ảnh', desc: 'Lưu lại khoảnh khắc đẹp trên mỗi chuyến đi.' }
  ],

  projects: [
    {
      title: 'WebScheduleAI',
      category: 'Web App · AI/OCR',
      description:
        'Web quản lý và sắp xếp thời khóa biểu thông minh, hỗ trợ import Excel, Google Sheets và trích xuất ảnh lịch học bằng OCR/AI có xem trước trước khi lưu.',
      tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Vercel'],
      repoUrl: 'https://github.com/andominh2202/WebScheduleAI'
    },
    {
      title: 'Minecraft Server Manager',
      category: 'Web Panel · Agent',
      description:
        'Hệ thống Web Panel và Agent hoạt động độc lập để quản lý server Minecraft Paper/Purpur, theo dõi CPU/RAM/TPS thời gian thực, console, plugin và backup.',
      tech: ['TypeScript', 'React', 'Node.js', 'Paper/Purpur']
    },
    {
      title: 'NovaInteractions',
      category: 'Minecraft Plugin',
      description:
        'Plugin Java tùy chỉnh cho server Minecraft bổ sung hoạt ảnh tương tác người chơi, tích hợp blueprint ModelEngine và hiệu ứng hạt tối ưu hiệu năng.',
      tech: ['Java 21', 'Paper API', 'Maven/Gradle', 'ModelEngine']
    },
    {
      title: 'WebTT — Quản lý Trung tâm Gia sư',
      category: 'Web App · Firestore',
      description:
        'Ứng dụng web quản lý học viên, lớp học và lịch dạy cho trung tâm gia sư, xử lý mượt dữ liệu quy mô hàng nghìn bản ghi trên Firestore.',
      tech: ['React', 'Vite', 'Firebase Firestore', 'Node.js']
    }
  ]
};
