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
      title: 'Trường Đại học Giao thông Vận tải (UTC)',
      period: 'Cuối 2024 – Hiện tại',
      type: 'Học vấn',
      description:
        'Sinh viên ngành Công nghệ thông tin (CNTT2 - K65). Đang theo học các kiến thức nền tảng về CNTT, phần mềm và cơ sở dữ liệu.'
    },
    {
      title: 'Đội Truyền thông — CLB Sinh viên Tình nguyện UTC',
      period: 'Đầu 2026 – Hiện tại',
      type: 'Hoạt động',
      description:
        'Phụ trách và hướng dẫn kỹ thuật quay chụp, hậu kỳ video và điều phối quy trình truyền thông cho các chiến dịch tình nguyện.'
    },
    {
      title: 'Quản trị & Vận hành Server Minecraft (NovaChillMC)',
      period: 'Cuối tháng 3 – Tháng 7',
      type: 'Vận hành',
      description:
        'Thuê hosting, tự cài đặt, cấu hình plugin và quản lý vận hành server cho cộng đồng người chơi.'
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
    },
    {
      title: 'Auto-ScanForm',
      description:
        'Công cụ JavaScript hỗ trợ quét và điền biểu mẫu tự động, giảm thao tác nhập liệu lặp lại.',
      tech: ['JavaScript', 'Automation'],
      repoUrl: 'https://github.com/andominh2202/Auto-ScanForm'
    },
    {
      title: 'BTL_Block_Blast',
      description:
        'Bài tập lớn game xếp khối Block Blast viết bằng Java, rèn luyện tư duy hướng đối tượng và xử lý logic bảng.',
      tech: ['Java', 'OOP'],
      repoUrl: 'https://github.com/andominh2202/BTL_Block_Blast'
    }
  ]
};
