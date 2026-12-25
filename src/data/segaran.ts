export type BranchId = "dempo" | "bangau";

export interface BranchInfo {
  id: BranchId;
  name: string;
  shortLabel: string;
  address: string;
  waNumber: string;
  waDisplay: string;
  igHandle: string;
  igUrl: string;
  mapsUrl: string;
}

export const BRANCHES: Record<BranchId, BranchInfo> = {
  dempo: {
    id: "dempo",
    name: "Cabang Dempo Dalam",
    shortLabel: "Dempo Dalam",
    address: "Jl. Aiptu K.S. Tubun No. 1006B (Dempo Dalam), Palembang",
    waNumber: "6285609707582",
    waDisplay: "0856-0970-7582",
    igHandle: "@bimbelsegaran_dempo",
    igUrl: "https://www.instagram.com/bimbelsegaran_dempo/",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Bimbel+Segaran+Jl+Aiptu+KS+Tubun+1006B+Palembang",
  },
  bangau: {
    id: "bangau",
    name: "Cabang Bangau",
    shortLabel: "Bangau",
    address: "Jl. Bangau No. 1104, RT 18 / RW 05, Kel. 9 Ilir, Palembang",
    waNumber: "6282183007785",
    waDisplay: "0821-8300-7785",
    igHandle: "@bimbel_segaran",
    igUrl: "https://www.instagram.com/bimbel_segaran/",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Bimbel+Segaran+Jl+Bangau+1104+Palembang",
  },
};

export const ACADEMIC_PILLARS = [
  {
    id: "langkah",
    title: "PR & Tugas Dibahas Langkah Demi Langkah",
    description:
      "Anak tidak sekadar menyalin kunci jawaban, tapi dilatih mengerti polanya supaya mandiri saat mengerjakan ulangan di sekolah.",
  },
  {
    id: "tanya",
    title: "Leluasa Bertanya Saat Materi Terasa Sulit",
    description:
      "Suasana kelas tatap muka membuat anak berani langsung bertanya rumus Matematika, Fisika, atau bacaan yang belum dimengerti.",
  },
  {
    id: "tahap",
    title: "Ritme Mengikuti Tahap Kemampuan Anak",
    description:
      "Mulai dari pelan-pelan melatih lancar membaca dan Calistung hingga membedah latihan soal SMA tanpa membuat anak tertekan.",
  },
];

export interface ProgramTrack {
  id: string;
  label: string;
  shortMeta: string;
  headline: string;
  summary: string;
  focusList: string[];
  targetNote: string;
}

export const PROGRAMS: ProgramTrack[] = [
  {
    id: "tk",
    label: "Batita, TK & Calistung",
    shortMeta: "Usia 2–6 thn · Baca, Tulis, Hitung",
    headline: "Persiapan Membaca, Menulis, & Berhitung Sejak Dini",
    summary:
      "Program khusus anak usia dini (termasuk kelas Batita 2–3 tahun dan TK) untuk melatih fokus, motorik halus, serta kemampuan membaca dan berhitung awal.",
    focusList: [
      "Program Calistung & lancar membaca bertahap",
      "Kelas Batita (2–3 tahun) & pendampingan TK",
      "Belajar sambil bermain agar anak betah dan tidak tertekan",
    ],
    targetNote: "Usia Batita (2–3 thn), TK, & persiapan masuk SD",
  },
  {
    id: "sd",
    label: "SD (Kelas 1–6)",
    shortMeta: "PR Harian & Dasar Pelajaran",
    headline: "Bantu PR Sekolah & Kuatkan Pemahaman Dasar",
    summary:
      "Bantu siswa SD menyelesaikan PR harian sekaligus menguatkan pemahaman konsep dasar tiap pelajaran.",
    focusList: [
      "Pendampingan PR dan tugas harian sekolah",
      "Pemahaman konsep Matematika, Bahasa Indonesia, & IPA",
      "Persiapan ulangan harian dan penilaian semester",
    ],
    targetNote: "Siswa kelas 1 sampai 6 SD",
  },
  {
    id: "smp",
    label: "SMP (Kelas 7–9)",
    shortMeta: "Mapel Harian & Persiapan Ujian",
    headline: "Pelajaran SMP Lebih Terkejar & Siap Ulangan",
    summary:
      "Membantu siswa SMP mengejar materi pelajaran harian yang makin padat serta siap menghadapi ulangan dan ujian sekolah.",
    focusList: [
      "Pendalaman Matematika, IPA, & Bahasa Inggris SMP",
      "Latihan soal rutin untuk ulangan harian dan ujian",
      "Bisa langsung bertanya ke pengajar saat menemui materi sulit",
    ],
    targetNote: "Siswa kelas 7 sampai 9 SMP",
  },
  {
    id: "sma",
    label: "SMA (Matematika & IPA)",
    shortMeta: "Matematika, Fisika, Kimia, Biologi",
    headline: "Fokus Matematika, Fisika, Kimia, & Biologi",
    summary:
      "Bimbingan terarah untuk mata pelajaran IPA SMA yang membutuhkan pemahaman konsep bertahap dan latihan soal terstruktur.",
    focusList: [
      "Matematika (Wajib & Peminatan)",
      "Fisika & Kimia dengan pembahasan langkah demi langkah",
      "Biologi & persiapan ulangan harian hingga ujian semester",
    ],
    targetNote: "Siswa kelas 10 sampai 12 SMA",
  },
  {
    id: "english",
    label: "Kursus Bahasa Inggris",
    shortMeta: "Kelas Kids, Teens, & Umum",
    headline: "Kelas Bahasa Inggris Anak, Remaja, & Umum",
    summary:
      "Belajar Bahasa Inggris lebih percaya diri untuk percakapan dan kebutuhan sekolah, dibagi sesuai kelompok usia.",
    focusList: [
      "Kelas Anak (Kids): kosakata dasar & keberanian bicara",
      "Kelas Remaja (Teens): grammar, reading, & percakapan",
      "Kelas Umum: latihan percakapan praktis sehari-hari",
    ],
    targetNote: "Kelompok Anak, Teens, & Umum",
  },
];

export const CONSULTATION_ASSURANCES = [
  "Cek ketersediaan jam belajar yang pas dengan jadwal pulang sekolah anak",
  "Dapat rincian biaya kelas sesuai jenjang terlebih dahulu",
  "Baru tentukan jadwal masuk kelas kalau memang sudah cocok",
];

export const INQUIRY_GOALS = [
  { id: "calistung", label: "Lancar Baca / Calistung" },
  { id: "pr", label: "Bantu PR Harian" },
  { id: "ujian", label: "Kejar Mapel & Ujian" },
  { id: "english", label: "Bahasa Inggris" },
];

export const FAQS = [
  {
    question: "Apakah harus langsung daftar & bayar kalau baru tanya jadwal?",
    answer:
      "Tidak. Orang tua bebas bertanya terlebih dahulu via WhatsApp mengenai ketersediaan jam kelas, kecocokan jenjang, dan rincian biaya sebelum memutuskan mendaftar.",
  },
  {
    question: "Apakah ada program Calistung atau persiapan masuk SD?",
    answer:
      "Ya, tersedia kelas Batita (2–3 tahun), TK, dan Calistung untuk melatih kemampuan membaca, menulis, serta berhitung dasar secara bertahap.",
  },
  {
    question: "Apakah anak bisa dibantu mengerjakan PR dan tugas sekolah?",
    answer:
      "Ya, pada jenjang SD dan SMP tersedia pendampingan PR dan tugas harian sekolah agar anak benar-benar paham cara mengerjakannya, bukan sekadar menyalin jawaban.",
  },
  {
    question: "Bagaimana jika jadwal sekolah atau ekstrakurikuler anak padat?",
    answer:
      "Sampaikan jam kosong anak saat chat dengan admin Dempo Dalam atau Bangau agar kami bantu carikan slot kelas yang paling sesuai.",
  },
  {
    question: "Untuk jenjang SMA, mata pelajaran apa saja yang dibimbing?",
    answer:
      "Tersedia bimbingan mata pelajaran Matematika, Fisika, Kimia, dan Biologi SMA, serta program Kursus Bahasa Inggris untuk remaja.",
  },
];

export function buildWaUrl(
  branch: BranchInfo,
  programLabel?: string
): string {
  const programText = programLabel
    ? ` untuk kelas ${programLabel}`
    : "";
  const message = `Halo Admin Bimbel Segaran (${branch.shortLabel}), saya ingin menanyakan jadwal kelas dan biaya les${programText}.`;
  return `https://wa.me/${branch.waNumber}?text=${encodeURIComponent(message)}`;
}
