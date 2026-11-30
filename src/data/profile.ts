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
      category: 'Web App · AI/OCR',
      role: 'Full-stack Developer',
      description:
        'Web quản lý và sắp xếp thời khóa biểu thông minh, hỗ trợ import Excel, Google Sheets và trích xuất ảnh lịch học bằng OCR/AI có xem trước trước khi lưu.',
      problem:
        'Nhập tay lịch học từ nhiều định dạng (ảnh chụp, bảng Excel, Google Sheets) tốn thời gian và dễ sai sót.',
      solution:
        'Xây dựng luồng nhập liệu đa nguồn kết hợp OCR/AI tự nhận diện tiết học, cho phép rà soát và chỉnh sửa trên bảng xem trước trước khi lưu vào PostgreSQL.',
      highlights: [
        'Hỗ trợ import trực tiếp từ Excel, Google Sheets và ảnh chụp lịch học.',
        'Bước xem trước và xác nhận dữ liệu giúp hạn chế lỗi nhận diện OCR.',
        'Lưu trữ đồng bộ với PostgreSQL + Prisma và triển khai trên Vercel.'
      ],
      tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Vercel'],
      repoUrl: 'https://github.com/andominh2202/WebScheduleAI'
    },
    {
      title: 'Minecraft Server Manager',
      category: 'Web Panel · Agent',
      role: 'Full-stack & Systems Developer',
      description:
        'Hệ thống Web Panel và Agent hoạt động độc lập để quản lý server Minecraft Paper/Purpur, theo dõi CPU/RAM/TPS thời gian thực, console, plugin và backup.',
      problem:
        'Quản trị server Minecraft qua SSH thủ công khó theo dõi tài nguyên trực quan và bất tiện khi cần quản lý plugin hoặc sao lưu nhanh.',
      solution:
        'Tách riêng Agent chạy cùng server và giao diện Web Panel bằng React + TypeScript để điều khiển console, giám sát tài nguyên và thao tác backup tập trung.',
      highlights: [
        'Theo dõi CPU, RAM và TPS theo thời gian thực.',
        'Tích hợp console điều khiển trực tiếp, quản lý plugin và lịch sao lưu.',
        'Kiến trúc Panel + Agent tách biệt, phù hợp vận hành Paper/Purpur.'
      ],
      tech: ['TypeScript', 'React', 'Node.js', 'Paper/Purpur']
    },
    {
      title: 'NovaInteractions',
      category: 'Minecraft Plugin',
      role: 'Plugin Developer',
      description:
        'Plugin Java tùy chỉnh cho server Minecraft bổ sung hoạt ảnh tương tác người chơi, tích hợp blueprint ModelEngine và hiệu ứng hạt tối ưu hiệu năng.',
      problem:
        'Các tương tác mặc định trong Minecraft còn đơn điệu, trong khi hiệu ứng tùy chỉnh dễ gây tụt TPS nếu không kiểm soát tốt.',
      solution:
        'Phát triển plugin trên Java 21 & Paper API tích hợp trực tiếp blueprint ModelEngine và tối ưu chu kỳ cập nhật hiệu ứng hạt.',
      highlights: [
        'Bổ sung hoạt ảnh tương tác giữa người chơi ngay trong game.',
        'Tích hợp mượt với blueprint từ ModelEngine.',
        'Tối ưu hiệu năng hiệu ứng hạt để giữ ổn định TPS server.'
      ],
      tech: ['Java 21', 'Paper API', 'Maven/Gradle', 'ModelEngine']
    },
    {
      title: 'WebTT — Quản lý Trung tâm Gia sư',
      category: 'Web App · Firestore',
      role: 'Frontend & Backend Developer',
      description:
        'Ứng dụng web quản lý học viên, lớp học và lịch dạy cho trung tâm gia sư, xử lý mượt dữ liệu quy mô hàng nghìn bản ghi trên Firestore.',
      problem:
        'Quản lý danh sách học viên, lớp học và lịch dạy quy mô lớn bằng bảng tính rời rạc dễ trùng lịch và chậm khi tra cứu.',
      solution:
        'Xây dựng giao diện React + Vite kết nối Firebase Firestore và Node.js để tra cứu, lọc và cập nhật dữ liệu tập trung.',
      highlights: [
        'Quản lý tập trung học viên, lớp học và phân công lịch dạy.',
        'Xử lý mượt dữ liệu quy mô hàng nghìn bản ghi trên Firebase Firestore.',
        'Giao diện gọn nhẹ, phản hồi nhanh với React + Vite.'
      ],
      tech: ['React', 'Vite', 'Firebase Firestore', 'Node.js']
    }
  ]
};
