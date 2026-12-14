export interface Project {
  id: string;
  title: {
    id: string;
    en: string;
  };
  category: string;
  shortDescription: {
    id: string;
    en: string;
  };
  image: string;
  overview: {
    id: string;
    en: string;
  };
  keyFeatures: {
    id: string[];
    en: string[];
  };
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
}

export interface Publication {
  id: string;
  title: string;
  journalName: string;
  year: string;
  publisher?: string;
  authors: string;
  abstract: {
    id: string;
    en: string;
  };
  scholarUrl: string;
  doi?: string;
  topics: string[];
}

export const projectsData: Project[] = [
  {
    id: "techacademy",
    title: {
      id: "TechAcademy - Platform Belajar Koding & AI",
      en: "TechAcademy - Coding & AI Learning Platform"
    },
    category: "Web Development",
    shortDescription: {
      id: "Website belajar koding, AI, dan cybersecurity untuk pemula.",
      en: "A website for beginners learning coding, AI, and cybersecurity."
    },
    image: "/techacademy.png",
    overview: {
      id: "Materinya disusun per jalur belajar dan berbasis proyek, supaya pemula tahu harus mulai dari mana.",
      en: "Lessons are arranged into project-based paths so beginners know where to start."
    },
    keyFeatures: {
      id: [
        "Katalog Kursus & Jalur Belajar Interaktif",
        "Kurikulum Berbasis Proyek Nyata",
        "Modul Coding, AI, & Cybersecurity",
        "Desain Responsif & UI/UX Modern"
      ],
      en: [
        "Interactive Course Catalog & Learning Paths",
        "Real-World Project-Based Curriculum",
        "Coding, AI, & Cybersecurity Modules",
        "Responsive Design & Modern UI/UX"
      ]
    },
    technologies: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    demoUrl: "https://tech-academy-ibut-git-main-mr-coding.vercel.app",
    githubUrl: "https://github.com/dafirfirman/tech-academy"
  },
  {
    id: "swimpro",
    title: {
      id: "SwimPro Mobile",
      en: "SwimPro Mobile"
    },
    category: "Mobile Applications",
    shortDescription: {
      id: "Aplikasi untuk mencatat latihan renang.",
      en: "An app for logging swim training."
    },
    image: "/swimpro.png",
    overview: {
      id: "Perenang bisa mencatat latihan harian, gaya, dan waktu tiap putaran dari HP.",
      en: "Swimmers can log daily sessions, strokes, and lap times on their phone."
    },
    keyFeatures: {
      id: [
        "Analisis & Riwayat Latihan",
        "Pelacakan Waktu Split",
        "Sinkronisasi Data Offline-First",
        "UI Gelap yang Bersih"
      ],
      en: [
        "Workout Analytics & Logs",
        "Split Time Tracking",
        "Offline First Data Sync",
        "Clean Dark UI"
      ]
    },
    technologies: ["Flutter", "Dart", "REST APIs", "Provider"],
    githubUrl: "https://github.com/dafirfirman/SwimPro"
  },
  {
    id: "active4c",
    title: {
      id: "Platform Active4C",
      en: "Active4C Platform"
    },
    category: "Mobile Applications",
    shortDescription: {
      id: "Aplikasi mobile untuk mengatur kegiatan komunitas.",
      en: "A mobile app for managing community activities."
    },
    image: "/active4c.png",
    overview: {
      id: "Peserta bisa melihat info terbaru dan jadwal kegiatan mereka sendiri.",
      en: "Participants see the latest updates and their own schedule."
    },
    keyFeatures: {
      id: [
        "Profil Pengguna",
        "Dashboard Aktivitas",
        "Notifikasi Push Waktu Nyata",
        "Grafik Kustom"
      ],
      en: [
        "User Profiles",
        "Activity Dashboard",
        "Real-time Push Notifications",
        "Custom Charts"
      ]
    },
    technologies: ["Flutter", "Dart", "API Integration", "GetX"],
    githubUrl: "https://github.com/dafirfirman/Activie4C"
  },
  {
    id: "barberon",
    title: {
      id: "Aplikasi Layanan BarberOn",
      en: "BarberOn Service App"
    },
    category: "Full-Stack",
    shortDescription: {
      id: "Aplikasi pesan jadwal pangkas, supaya tidak perlu antre lama.",
      en: "A booking app for barbershops, so nobody has to queue for long."
    },
    image: "/barberon.png",
    overview: {
      id: "Pelanggan memilih jam lewat aplikasi Flutter, pemilik barbershop mengelolanya dari dashboard PHP.",
      en: "Customers pick a time in the Flutter app and the shop owner manages it from a PHP dashboard."
    },
    keyFeatures: {
      id: [
        "Sistem Reservasi Slot",
        "Katalog Layanan & Harga",
        "Status Antrean Barber",
        "Dashboard Admin"
      ],
      en: [
        "Slot Reservation System",
        "Service & Price Catalog",
        "Barber Queue Status",
        "Admin Dashboard"
      ]
    },
    technologies: ["Flutter", "PHP", "MySQL", "REST APIs"],
    githubUrl: "https://github.com/dafirfirman/barberon-app"
  },
  {
    id: "classtrack",
    title: { id: "ClassTrack", en: "ClassTrack" },
    category: "Web Development",
    shortDescription: {
      id: "Aplikasi untuk urusan administrasi sekolah: absensi, SPP, data siswa, PPDB, sampai akses orang tua.",
      en: "An app for school admin work: attendance, tuition, student records, admissions, and parent access."
    },
    image: "/classtrack.jpg",
    overview: {
      id: "Saya buat supaya satu aplikasi bisa dipakai banyak sekolah, dengan data yang tetap terpisah. Admin, guru, siswa, dan orang tua punya menu masing-masing.",
      en: "Built so many schools can share one app while their data stays separate. Admins, teachers, students, and parents each get their own menus."
    },
    keyFeatures: {
      id: [
        "Absensi QR dan kode kelas dengan cek lokasi",
        "SPP dan cicilan, bukti transfer, serta kuitansi",
        "Data siswa, guru, kelas, dan wali kelas",
        "Website sekolah dan PPDB online",
        "Portal orang tua",
        "Laporan PDF dan Excel"
      ],
      en: [
        "QR and class-code attendance with location check",
        "Tuition installments, transfer proofs, and receipts",
        "Student, teacher, class, and homeroom records",
        "School website and online admissions",
        "Parent portal",
        "PDF and Excel reports"
      ]
    },
    technologies: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "Alpine.js"],
    demoUrl: "https://classtrack.web.id/demo",
    githubUrl: "https://github.com/dafirfirman/classtrack"
  }
];

export const publicationsData: Publication[] = [
  {
    id: "haircutting-service-paper",
    title: "Design and Development of Hair Cutting Service Search and Call Application Using Android-Based Waterfall Method",
    journalName: "Google Scholar Publication",
    year: "2026",
    authors: "Firman Damai Zebua",
    abstract: {
      id: "Tentang pembuatan aplikasi Android untuk mencari dan memesan jasa pangkas rambut, dikembangkan dengan metode Waterfall.",
      en: "About building an Android app to find and book haircut services, developed with the Waterfall method."
    },
    scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=id&user=Xk9HNcsAAAAJ&citation_for_view=Xk9HNcsAAAAJ:u-x6o8ySG0sC",
    topics: ["Android", "Waterfall Method", "Mobile Application", "Service System"]
  }
];