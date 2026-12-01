import type { ProfileData } from '../types/profile';
import { GALLERY_SECTIONS } from './galleryData';

function getPhotos(id: string, limit = 4) {
  return GALLERY_SECTIONS.find((s) => s.id === id)?.photos.slice(0, limit) ?? [];
}

export const PROFILE: ProfileData = {
  name: 'Đỗ Minh An',
  nickname: 'Nope0612',
  tagline: 'Sinh viên CNTT (UTC) · Xây dựng ứng dụng Web & công cụ với AI, quay dựng truyền thông và vận hành server.',
  bio:
    'Mình là Đỗ Minh An (Nope0612), sinh viên ngành Công nghệ thông tin tại Trường Đại học Giao thông Vận tải (UTC). ' +
    'Về mặt lập trình và công nghệ, các sản phẩm web và công cụ mình thực hiện đều có sự hỗ trợ toàn phần từ AI (AI-assisted) chứ không phải kỹ năng code thuần của bản thân. ' +
    'Thế mạnh thực tế của mình nằm ở truyền thông (quay phim, chụp ảnh, dựng video) và tìm hiểu, cấu hình, vận hành dịch vụ.',
  avatar: 'assets/avatar.jpg',
  location: 'Việt Nam',
  status: 'Sẵn sàng trao đổi dự án & học hỏi',

  minecraft: {
    username: 'Nopaniaa26M',
    skinUrl: 'assets/mc-skin.png',
    capeUrl: 'assets/mc-cape.png'
  },

  spotify: {
    playlistUrl: 'https://open.spotify.com/playlist/0MD6yrNQFFWtP85FWxtblF?si=5108c0f62fd9443f'
  },

  novaVideos: [
    {
      title: 'NovaChillMC — Khoảnh khắc #1',
      src: 'assets/videos/novachill-1.mp4',
      poster: 'assets/gallery/web/novachill/nova-01.jpg'
    },
    {
      title: 'NovaChillMC — Khoảnh khắc #2',
      src: 'assets/videos/novachill-2.mp4',
      poster: 'assets/gallery/web/novachill/nova-02.jpg'
    }
  ],

  socials: [
    { id: 'github', label: 'GitHub', handle: 'andominh2202', url: 'https://github.com/andominh2202' },
    { id: 'discord', label: 'Discord', handle: 'anwir0612', url: '' },
    { id: 'facebook', label: 'Facebook', handle: 'dominhan0612', url: 'https://www.facebook.com/dominhan0612' },
    { id: 'instagram', label: 'Instagram', handle: '@nope061206', url: 'https://www.instagram.com/nope061206' },
    { id: 'tiktok', label: 'TikTok', handle: '@dominhan0612', url: 'https://www.tiktok.com/@dominhan0612' }
  ],

  skillGroups: [
    {
      title: 'Web & Frontend (Triển khai cùng AI)',
      items: ['React', 'Next.js', 'TypeScript', 'Vite', 'HTML5 / CSS3']
    },
    {
      title: 'Backend & Cơ sở dữ liệu (Triển khai cùng AI)',
      items: [
        'Java (JDK 21+)',
        'C# (.NET / WinForms / ASP.NET Core)',
        'Node.js',
        'Python',
        'SQL Server',
        'PostgreSQL',
        'Prisma',
        'Firebase Firestore'
      ]
    },
    {
      title: 'Hệ thống & Công cụ (Triển khai cùng AI)',
      items: ['Linux (Ubuntu)', 'Docker', 'Git / GitHub', 'Vercel', 'Cấu hình Plugin Minecraft']
    },
    {
      title: 'Truyền thông & Sáng tạo (Kỹ năng cá nhân)',
      items: ['Chụp ảnh & Quay phim (Sony A7 II)', 'Dựng phim (CapCut)']
    }
  ],

  timeline: [
    {
      id: 'utc',
      title: 'Trường Đại học Giao thông Vận tải (UTC)',
      period: 'Cuối 2024 – Hiện tại',
      type: 'Học vấn',
      description:
        'Sinh viên ngành Công nghệ thông tin (CNTT2 - K65). Đang theo học các kiến thức nền tảng về CNTT, phần mềm và cơ sở dữ liệu.',
      photos: getPhotos('utc', 7)
    },
    {
      id: 'media-team',
      title: 'Đội Truyền thông',
      period: 'Đầu 2026 – Hiện tại',
      type: 'Hoạt động',
      description:
        'Phụ trách quay phim, chụp ảnh, hậu kỳ video và lưu giữ những khoảnh khắc cá nhân khi tác nghiệp cùng Đội Truyền thông.',
      photos: getPhotos('media-team', 4)
    },
    {
      id: 'volunteer-club',
      title: 'CLB Sinh viên Tình nguyện UTC',
      period: 'Đầu 2026 – Hiện tại',
      type: 'Hoạt động',
      description:
        'Tham gia các chiến dịch tình nguyện vì cộng đồng, hỗ trợ tổ chức và đồng hành cùng sinh viên UTC.',
      photos: getPhotos('volunteer-club', 4)
    },
    {
      id: 'novachillmc',
      title: 'Quản trị & Vận hành Server Minecraft (NovaChillMC)',
      period: 'Cuối tháng 3 – Tháng 7',
      type: 'Vận hành',
      description:
        'Thuê hosting, tự cài đặt, cấu hình plugin và quản lý vận hành server cho cộng đồng người chơi.',
      photos: getPhotos('novachillmc', 3)
    }
  ],

  gallerySections: GALLERY_SECTIONS,

  projects: [
    {
      title: 'WebScheduleAI',
      description:
        'Web quản lý và sắp xếp thời khóa biểu thông minh, hỗ trợ import Excel, Google Sheets và trích xuất ảnh lịch học bằng OCR/AI.',
      tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Vercel'],
      repoUrl: 'https://github.com/andominh2202/webscheduleai'
    },
    {
      title: 'WebTT-AI — Quản lý Trung tâm (Đang phát triển)',
      description:
        'Ứng dụng web quản lý học viên, lớp học và lịch dạy cho trung tâm gia sư trên Firestore (hiện vẫn đang hoàn thiện thêm tính năng).',
      tech: ['React', 'JavaScript', 'Vite', 'Firebase Firestore'],
      repoUrl: 'https://github.com/andominh2202/WebTT-AI'
    },
    {
      title: 'Bộ Plugin Minecraft Server (Thử nghiệm)',
      description:
        'Tập hợp các plugin đang thử nghiệm và chưa hoàn thiện cho server: AntiLagPro, NovaFarm, NovaInteractions, NovaMine v1.0, NovaWhitelistBridge.',
      tech: ['Java', 'Paper API', 'ModelEngine', 'Maven/Gradle']
    },
    {
      title: 'Photoshop-AI (Tạm ngưng)',
      description:
        'Dự án tạm thời ngưng phát triển — ứng dụng chỉnh sửa ảnh trên nền tảng web viết bằng TypeScript, tích hợp công cụ xử lý ảnh và hỗ trợ AI.',
      tech: ['TypeScript', 'React', 'Web App'],
      repoUrl: 'https://github.com/andominh2202/Photoshop-AI'
    }
  ]
};
