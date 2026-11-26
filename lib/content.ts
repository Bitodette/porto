import fs from "node:fs";
import path from "node:path";
import { load } from "js-yaml";

export type Lang = "en" | "id";

export type Link = { label: string; url: string };

export type HistoryItem = {
  judul: string;
  institusi?: string;
  periode?: string;
  keterangan?: string;
};

export type Settings = {
  nama: string;
  nama_navbar?: string;
  nama_sorot?: string;
  gelar?: string;
  jabatan?: string;
  institusi?: string;
  bio?: string;
  email?: string;
  foto?: string;
  cv?: string;
  tautan?: Link[];
  pekerjaan?: HistoryItem[];
  pendidikan?: HistoryItem[];
  aktifkan_id?: boolean;
};

type BaseEntry = { slug: string; body: string };

export type Course = BaseEntry & {
  judul: string;
  deskripsi?: string;
  topik?: string[];
  urutan?: number;
};

export type Chapter = BaseEntry & {
  judul: string;
  mata_kuliah: string;
  ringkasan?: string;
  urutan?: number;
};

export type Research = BaseEntry & {
  judul: string;
  tahun?: number;
  ringkasan?: string;
  tautan?: string;
};

export type Publication = BaseEntry & {
  judul: string;
  penulis?: string;
  tahun?: number;
  wadah?: string;
  tautan?: string;
};

export type Activity = BaseEntry & {
  judul: string;
  tanggal?: string | Date;
  ringkasan?: string;
};

const contentRoot = path.join(process.cwd(), "content");

const readCollection = <T extends BaseEntry>(lang: Lang, name: string): T[] => {
  const dir = path.join(contentRoot, lang, name);

  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
      const data = (match ? load(match[1]) : {}) as Record<string, unknown>;

      return {
        ...data,
        slug: file.replace(/\.md$/, ""),
        body: match?.[2]?.trim() ?? "",
      } as T;
    });
};

const dateValue = (value: unknown) => {
  if (value instanceof Date) return value.getTime();
  const time = new Date(String(value ?? "")).getTime();

  return Number.isNaN(time) ? 0 : time;
};

export const getSettings = (lang: Lang): Settings => {
  const file = path.join(contentRoot, lang, "pengaturan.yml");

  if (!fs.existsSync(file)) return { nama: "" };

  return (load(fs.readFileSync(file, "utf8")) as Settings) ?? { nama: "" };
};

export const getCourses = (lang: Lang): Course[] =>
  readCollection<Course>(lang, "mata-kuliah").sort(
    (a, b) => (a.urutan ?? 0) - (b.urutan ?? 0) || a.judul.localeCompare(b.judul),
  );

export const getChapters = (lang: Lang): Chapter[] =>
  readCollection<Chapter>(lang, "bab").sort(
    (a, b) => (a.urutan ?? 0) - (b.urutan ?? 0) || a.judul.localeCompare(b.judul),
  );

export const getChaptersForCourse = (lang: Lang, slug: string): Chapter[] =>
  getChapters(lang).filter((chapter) => chapter.mata_kuliah === slug);

export const getResearch = (lang: Lang): Research[] =>
  readCollection<Research>(lang, "riset").sort(
    (a, b) => (b.tahun ?? 0) - (a.tahun ?? 0) || a.judul.localeCompare(b.judul),
  );

export const getPublications = (lang: Lang): Publication[] =>
  readCollection<Publication>(lang, "publikasi").sort(
    (a, b) => (b.tahun ?? 0) - (a.tahun ?? 0) || a.judul.localeCompare(b.judul),
  );

export const getActivities = (lang: Lang): Activity[] =>
  readCollection<Activity>(lang, "aktivitas").sort(
    (a, b) => dateValue(b.tanggal) - dateValue(a.tanggal) || a.judul.localeCompare(b.judul),
  );

export const formatDate = (value: unknown, lang: Lang) => {
  const date = value instanceof Date ? value : new Date(String(value ?? ""));

  if (Number.isNaN(date.getTime())) return "";

  return new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(date);
};
