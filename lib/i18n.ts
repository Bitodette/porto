import type { Lang } from "./content";

export const ui = {
  en: {
    nav: {
      home: "Home",
      courses: "Courses",
      research: "Research",
      publications: "Publications",
      activities: "Activities",
    },
    hero: {
      email: "Email",
      cv: "CV",
    },
    home: {
      recent: "Recent activities",
      explore: "Explore",
      sections: "Sections",
      profile: "Profile",
      history: "Academic history",
      employment: "Current employment",
      education: "Education",
      viewAll: "View all",
      cards: {
        courses: "Courses and materials",
        research: "Research projects",
        publications: "Publications",
        activities: "Talks and workshops",
      },
    },
    courses: {
      title: "Courses",
      count: (count: number) => `${count} course${count === 1 ? "" : "s"}`,
      chapter: "Chapter",
      chapters: (count: number) => `${count} chapter${count === 1 ? "" : "s"}`,
      noChapters: "Materials for this course will be added soon.",
      back: "Back to courses",
      empty: "No courses have been added yet.",
    },
    research: {
      title: "Research",
      count: (count: number) => `${count} research${count === 1 ? "" : "s"}`,
      details: "Read more",
      link: "Visit link",
      empty: "No research projects have been added yet.",
    },
    publications: {
      title: "Publications",
      count: (count: number) => `${count} publication${count === 1 ? "" : "s"}`,
      abstract: "Abstract",
      link: "Open publication",
      empty: "No publications have been added yet.",
    },
    activities: {
      title: "Activities",
      count: (count: number) => `${count} activit${count === 1 ? "y" : "ies"}`,
      details: "Read more",
      empty: "No activities have been added yet.",
    },
    footer: {
      rights: "All rights reserved.",
    },
    notFound: {
      title: "Page not found",
      text: "The page you are looking for does not exist.",
      back: "Back to home",
    },
  },
  id: {
    nav: {
      home: "Beranda",
      courses: "Mata Kuliah",
      research: "Riset",
      publications: "Publikasi",
      activities: "Aktivitas",
    },
    hero: {
      email: "Email",
      cv: "Unduh CV",
    },
    home: {
      recent: "Aktivitas terbaru",
      explore: "Jelajahi",
      sections: "Bagian",
      profile: "Profil",
      history: "Riwayat akademik",
      employment: "Pekerjaan saat ini",
      education: "Pendidikan",
      viewAll: "Lihat semua",
      cards: {
        courses: "Mata kuliah dan materi",
        research: "Proyek riset",
        publications: "Publikasi",
        activities: "Kuliah tamu dan lokakarya",
      },
    },
    courses: {
      title: "Mata Kuliah",
      intro: "Mata kuliah yang saya ampu, beserta bab dan materi pilihan.",
      count: (count: number) => `${count} mata kuliah`,
      chapter: "Bab",
      chapters: (count: number) => `${count} bab`,
      noChapters: "Materi untuk mata kuliah ini akan segera ditambahkan.",
      back: "Kembali ke mata kuliah",
      empty: "Belum ada mata kuliah yang ditambahkan.",
    },
    research: {
      title: "Riset",
      intro: "Proyek riset terkini dan sebelumnya.",
      count: (count: number) => `${count} proyek`,
      details: "Selengkapnya",
      link: "Buka tautan",
      empty: "Belum ada proyek riset yang ditambahkan.",
    },
    publications: {
      title: "Publikasi",
      intro: "Publikasi dan makalah konferensi pilihan.",
      count: (count: number) => `${count} publikasi`,
      abstract: "Abstrak",
      link: "Buka publikasi",
      empty: "Belum ada publikasi yang ditambahkan.",
    },
    activities: {
      title: "Aktivitas",
      intro: "Lokakarya, kuliah tamu, dan kegiatan akademik.",
      count: (count: number) => `${count} aktivitas`,
      details: "Selengkapnya",
      empty: "Belum ada aktivitas yang ditambahkan.",
    },
    footer: {
      rights: "Hak cipta dilindungi.",
    },
    notFound: {
      title: "Halaman tidak ditemukan",
      text: "Halaman yang Anda cari tidak tersedia.",
      back: "Kembali ke beranda",
    },
  },
} as const;

export type UI = (typeof ui)[Lang];
