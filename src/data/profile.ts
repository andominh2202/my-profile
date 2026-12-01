import type { ProfileData } from '../types/profile';

export const PROFILE: ProfileData = {
  name: 'Đỗ Minh An',
  nickname: 'Nope0612',
  tagline: 'Sinh viên CNTT (UTC) · Xây dựng ứng dụng Web & công cụ với AI, quay dựng truyền thông và vận hành server.',
  bio:
    'Mình là Đỗ Minh An (Nope0612), sinh viên ngành Công nghệ thông tin tại Trường Đại học Giao thông Vận tải (UTC). ' +
    'Về mặt lập trình và công nghệ, các sản phẩm web và công cụ mình thực hiện đều có sự hỗ trợ toàn phần từ AI (AI-assisted) chứ không phải kỹ năng code thuần của bản thân. ' +
    'Thế mạnh thực tế của mình nằm ở truyền thông (quay phim, chụp ảnh, dựng video) và tìm hiểu, cấu hình, vận hành dịch vụ.',
  avatar: 'assets/avatar.svg',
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
      items: ['Chụp ảnh & Quay phim (Sony A7 II)', 'Dựng phim (DaVinci Resolve, CapCut)']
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
      photos: [
        { src: 'assets/gallery/utc-flag.jpg', alt: 'Cờ Tổ quốc tung bay trên nóc tòa nhà biểu tượng UTC', caption: 'Biểu tượng UTC & Cờ Tổ quốc' },
        { src: 'assets/gallery/utc-a2.jpg', alt: 'Tòa nhà A2 Đại học Giao thông Vận tải', caption: 'Tòa nhà A2 UTC' },
        { src: 'assets/gallery/utc-a1.jpg', alt: 'Tòa nhà A1 Đại học Giao thông Vận tải', caption: 'Tòa nhà A1 UTC' },
        { src: 'assets/gallery/utc-sign.jpg', alt: 'Biểu tượng chữ UTC giữa sân trường', caption: 'Sân trường & Chữ UTC' },
        { src: 'assets/gallery/utc-monument.jpg', alt: 'Bức phù điêu truyền thống trước tòa A4 UTC', caption: 'Phù điêu truyền thống UTC' },
        { src: 'assets/gallery/utc-hall.jpg', alt: 'Hội trường lớn Đại học Giao thông Vận tải', caption: 'Hội trường lớn UTC' },
        { src: 'assets/gallery/utc-clock.jpg', alt: 'Tháp đồng hồ trong khuôn viên UTC', caption: 'Tháp đồng hồ UTC' }
      ]
    },
    {
      id: 'media-team',
      title: 'Đội Truyền thông',
      period: 'Đầu 2026 – Hiện tại',
      type: 'Hoạt động',
      description:
        'Phụ trách quay phim, chụp ảnh, hậu kỳ video và lưu giữ những khoảnh khắc cá nhân khi tác nghiệp cùng Đội Truyền thông.',
      photos: [
        { src: 'assets/gallery/media-1.svg', alt: 'Ảnh cá nhân khi quay chụp cùng Đội Truyền thông', caption: 'Tác nghiệp quay chụp' },
        { src: 'assets/gallery/media-2.svg', alt: 'Ảnh bản thân trong Đội Truyền thông', caption: 'Khoảnh khắc trong đội' },
        { src: 'assets/gallery/media-3.svg', alt: 'Hậu kỳ video cùng Đội Truyền thông', caption: 'Hậu kỳ & Dựng phim' },
        { src: 'assets/gallery/media-4.svg', alt: 'Kỷ niệm cá nhân tại Đội Truyền thông', caption: 'Kỷ niệm Đội Truyền thông' }
      ]
    },
    {
      id: 'volunteer-club',
      title: 'CLB Sinh viên Tình nguyện UTC',
      period: 'Đầu 2026 – Hiện tại',
      type: 'Hoạt động',
      description:
        'Tham gia các chiến dịch tình nguyện vì cộng đồng, hỗ trợ tổ chức và đồng hành cùng sinh viên UTC.',
      photos: [
        { src: 'assets/gallery/volunteer-1.svg', alt: 'Chiến dịch CLB Sinh viên Tình nguyện UTC', caption: 'Chiến dịch tình nguyện' },
        { src: 'assets/gallery/volunteer-2.svg', alt: 'Hoạt động tiếp sức tại UTC', caption: 'Hoạt động tiếp sức' },
        { src: 'assets/gallery/volunteer-3.svg', alt: 'Hoạt động cộng đồng CLB SVTN UTC', caption: 'Hoạt động cộng đồng' },
        { src: 'assets/gallery/volunteer-4.svg', alt: 'Kỷ niệm cùng CLB Sinh viên Tình nguyện UTC', caption: 'Kỷ niệm CLB SVTN UTC' }
      ]
    },
    {
      id: 'novachillmc',
      title: 'Quản trị & Vận hành Server Minecraft (NovaChillMC)',
      period: 'Cuối tháng 3 – Tháng 7',
      type: 'Vận hành',
      description:
        'Thuê hosting, tự cài đặt, cấu hình plugin và quản lý vận hành server cho cộng đồng người chơi.',
      photos: [
        { src: 'assets/gallery/novachill-1.svg', alt: 'Khu vực Spawn Server NovaChillMC', caption: 'Spawn & Hệ thống server' },
        { src: 'assets/gallery/novachill-2.svg', alt: 'Cộng đồng người chơi NovaChillMC', caption: 'Hoạt động cộng đồng' },
        { src: 'assets/gallery/novachill-3.svg', alt: 'Sự kiện trong server NovaChillMC', caption: 'Sự kiện cộng đồng' },
        { src: 'assets/gallery/novachill-4.svg', alt: 'Cấu hình plugin NovaChillMC', caption: 'Cấu hình & Plugin' }
      ]
    }
  ],

  gallerySections: [
    {
      id: 'personal',
      title: 'Ảnh bản thân',
      subtitle: 'Một vài khoảnh khắc cá nhân và đời thường của Đỗ Minh An (Nope0612).',
      photos: [
        { src: 'assets/gallery/self-1.svg', alt: 'Ảnh chân dung Đỗ Minh An', caption: 'Chân dung cá nhân' },
        { src: 'assets/gallery/self-2.svg', alt: 'Khoảnh khắc đời thường Đỗ Minh An', caption: 'Đời thường' },
        { src: 'assets/gallery/self-3.svg', alt: 'Đỗ Minh An cùng máy ảnh', caption: 'Góc quay chụp' },
        { src: 'assets/gallery/self-4.svg', alt: 'Ảnh kỷ niệm cá nhân', caption: 'Kỷ niệm cá nhân' }
      ]
    },
    {
      id: 'study-corner',
      title: 'Góc học tập',
      subtitle: 'Không gian học tập, làm việc và dựng video hàng ngày.',
      photos: [
        { src: 'assets/gallery/study-1.svg', alt: 'Setup góc học tập và làm việc', caption: 'Setup bàn học tập' },
        { src: 'assets/gallery/study-2.svg', alt: 'Laptop và màn hình làm việc', caption: 'Laptop & Màn hình' },
        { src: 'assets/gallery/study-3.svg', alt: 'Góc học tập buổi tối', caption: 'Góc học tập buổi tối' },
        { src: 'assets/gallery/study-4.svg', alt: 'Thiết bị và phụ kiện học tập', caption: 'Thiết bị & Phụ kiện' }
      ]
    },
    {
      id: 'utc',
      title: 'Trường Đại học Giao thông Vận tải (UTC)',
      subtitle: 'Khoảnh khắc học tập và khuôn viên trường từ cuối 2024 – hiện tại.',
      photos: [
        { src: 'assets/gallery/utc-flag.jpg', alt: 'Cờ Tổ quốc tung bay trên nóc tòa nhà biểu tượng UTC', caption: 'Biểu tượng UTC & Cờ Tổ quốc' },
        { src: 'assets/gallery/utc-a2.jpg', alt: 'Tòa nhà A2 Đại học Giao thông Vận tải', caption: 'Tòa nhà A2 UTC' },
        { src: 'assets/gallery/utc-a1.jpg', alt: 'Tòa nhà A1 Đại học Giao thông Vận tải', caption: 'Tòa nhà A1 UTC' },
        { src: 'assets/gallery/utc-sign.jpg', alt: 'Biểu tượng chữ UTC giữa sân trường', caption: 'Sân trường & Chữ UTC' },
        { src: 'assets/gallery/utc-monument.jpg', alt: 'Bức phù điêu truyền thống trước tòa A4 UTC', caption: 'Phù điêu truyền thống UTC' },
        { src: 'assets/gallery/utc-hall.jpg', alt: 'Hội trường lớn Đại học Giao thông Vận tải', caption: 'Hội trường lớn UTC' },
        { src: 'assets/gallery/utc-clock.jpg', alt: 'Tháp đồng hồ trong khuôn viên UTC', caption: 'Tháp đồng hồ UTC' }
      ]
    },
    {
      id: 'media-team',
      title: 'Đội Truyền thông',
      subtitle: 'Khoảnh khắc của bản thân khi quay phim, chụp ảnh và hoạt động cùng Đội Truyền thông.',
      photos: [
        { src: 'assets/gallery/media-1.svg', alt: 'Ảnh cá nhân khi quay chụp cùng Đội Truyền thông', caption: 'Tác nghiệp quay chụp' },
        { src: 'assets/gallery/media-2.svg', alt: 'Ảnh bản thân trong Đội Truyền thông', caption: 'Khoảnh khắc trong đội' },
        { src: 'assets/gallery/media-3.svg', alt: 'Hậu kỳ video cùng Đội Truyền thông', caption: 'Hậu kỳ & Dựng phim' },
        { src: 'assets/gallery/media-4.svg', alt: 'Kỷ niệm cá nhân tại Đội Truyền thông', caption: 'Kỷ niệm Đội Truyền thông' }
      ]
    },
    {
      id: 'volunteer-club',
      title: 'CLB Sinh viên Tình nguyện UTC',
      subtitle: 'Khoảnh khắc đồng hành và các chiến dịch tình nguyện cùng CLB từ đầu 2026.',
      photos: [
        { src: 'assets/gallery/volunteer-1.svg', alt: 'Chiến dịch CLB Sinh viên Tình nguyện UTC', caption: 'Chiến dịch tình nguyện' },
        { src: 'assets/gallery/volunteer-2.svg', alt: 'Hoạt động tiếp sức tại UTC', caption: 'Hoạt động tiếp sức' },
        { src: 'assets/gallery/volunteer-3.svg', alt: 'Hoạt động cộng đồng CLB SVTN UTC', caption: 'Hoạt động cộng đồng' },
        { src: 'assets/gallery/volunteer-4.svg', alt: 'Kỷ niệm cùng CLB Sinh viên Tình nguyện UTC', caption: 'Kỷ niệm CLB SVTN UTC' }
      ]
    },
    {
      id: 'novachillmc',
      title: 'Quản trị & Vận hành Server Minecraft (NovaChillMC)',
      subtitle: 'Ảnh lưu niệm quá trình vận hành, cấu hình plugin và cộng đồng NovaChillMC.',
      photos: [
        { src: 'assets/gallery/novachill-1.svg', alt: 'Khu vực Spawn Server NovaChillMC', caption: 'Spawn & Hệ thống server' },
        { src: 'assets/gallery/novachill-2.svg', alt: 'Cộng đồng người chơi NovaChillMC', caption: 'Hoạt động cộng đồng' },
        { src: 'assets/gallery/novachill-3.svg', alt: 'Sự kiện trong server NovaChillMC', caption: 'Sự kiện cộng đồng' },
        { src: 'assets/gallery/novachill-4.svg', alt: 'Cấu hình plugin NovaChillMC', caption: 'Cấu hình & Plugin' }
      ]
    }
  ],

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
      title: 'Photoshop-AI',
      description:
        'Ứng dụng chỉnh sửa ảnh trên nền tảng web viết bằng TypeScript, tích hợp các công cụ xử lý ảnh và hỗ trợ AI.',
      tech: ['TypeScript', 'React', 'Web App'],
      repoUrl: 'https://github.com/andominh2202/Photoshop-AI'
    }
  ]
};
