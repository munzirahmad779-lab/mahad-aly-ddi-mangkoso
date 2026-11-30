// Kolom halaman artikel (4 kolom sejajar): fiqh = Kajian Fiqh Mu'asarah,
// kitab = Kajian Kitab dan Pengajian, tematik = Kajian Tematik,
// esai = Esai dan Refleksi (termasuk kategori bertipe opini),
// berita = Berita (warta kegiatan dan liputan resmi kampus).
export type KolomArtikel = "fiqh" | "kitab" | "tematik" | "esai" | "berita";

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorRole: string;
  authorBio?: string;
  category: string;
  categoryLabel: string;
  date: string;
  hijriDate: string;
  readTime: string;
  views?: number;
  isSpecial?: boolean;
  tags?: string[];
  arabicSnippet?: string;
  type?: "artikel" | "opini"; // "artikel" untuk Kajian Fikih Ilmiah, "opini" untuk Opini/Refleksi
  kolom?: KolomArtikel; // kolom halaman artikel, diturunkan dari slug kategori
  imageUrl?: string;
  featuredImage?: string;
  source?: "admin" | "submission"; // 🟢 "Admin" | 🔵 "Kiriman"
  submission_id?: string;
  status?: "draft" | "published";
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    ogImage?: string;
  };
}

export interface CategoryInfo {
  id: string;
  slug: string;
  name: string;
  description: string;
  iconName: string;
  type?: "artikel" | "opini"; // "artikel" (Fiqh) atau "opini" (Opini/Refleksi)
  kolom?: KolomArtikel; // kolom halaman artikel, diturunkan dari slug kategori
}

export interface Thesis {
  id: string;
  slug: string;
  title: string;
  author: string;
  nim: string;
  angkatan: string;
  year: string;
  advisor1: string;
  advisor2: string;
  abstractId: string;
  abstractAr: string;
  keywords: string[];
  category: string;
  categoryLabel: string;
  downloadUrl: string; // Google Drive or external link
  fileSize: string; // e.g. "3.2 MB"
}

export interface SubmissionTimelineEvent {
  status: "submitted" | "review" | "under_review" | "revision" | "accepted" | "rejected" | "published";
  label?: string;
  timestamp?: string;
  notes?: string;
  date?: string;
  note?: string;
}

export interface SubmissionSection {
  id: string;
  title: string;
  content: string;
}

export interface SubmissionFullPaper {
  sections: SubmissionSection[];
  footnotes?: string;
  wordAttachmentUrl?: string;
  lastSaved?: string;
  submittedAt?: string;
}

export interface Submission {
  id: string;
  trackingCode?: string; // MAD-YYYY-XXXXXX (kode lama 4 digit tetap berlaku)
  accessCode?: string; // MAD2-YYYY-XXXX untuk Tahap 2
  nama: string;
  email: string;
  hp?: string;
  afiliasi: string;
  tipeNaskah?: "Artikel Ilmiah" | "Opini/Refleksi" | string;
  kategori: string;
  kategoriId?: string;
  kategoriUsulan?: string; // nama kategori usulan pengirim dari pilihan "Lain-lain"
  judul: string;
  abstrak: string;
  keywords?: string;
  keyword?: string[] | string;
  fileName?: string;
  fileSize?: string;
  fileLink?: string;
  tanggal: string;
  status: "submitted" | "review" | "under_review" | "revisi" | "revision" | "publish" | "published" | "rejected" | "accepted";
  reviewNote?: string;
  feedback?: string;
  nim?: string;
  angkatan?: string;
  year?: string;
  advisor1?: string;
  advisor2?: string;
  driveUrl?: string;
  timeline?: SubmissionTimelineEvent[];
  adminEmailSent?: boolean;
  adminEmailError?: string;
  authorEmailSent?: boolean;
  authorEmailError?: string;
  fullPaper?: SubmissionFullPaper;
}

export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  category: "Berita" | "Pengumuman" | "Agenda";
  author: string;
  imageUrl?: string;
  attachmentUrl?: string;
  attachmentName?: string;
  attachmentSize?: string;
}

export type AdminUserRole = "super_admin" | "admin" | "penulis" | "Super Admin" | "Admin" | "Editor" | "Penulis";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminUserRole;
  status: "Aktif" | "Nonaktif";
  lastLogin: string;
  permissions?: {
    canManageDonations?: boolean;
    canPublishDirect?: boolean;
  };
}

export interface ActivityLog {
  id: string;
  user: string;
  action: string;
  target: string;
  timestamp: string;
}

export interface MediaItem {
  id: string;
  name: string;
  url: string;
  size: string;
  type: "image" | "pdf" | "document";
  uploadedAt: string;
}

export interface Lecturer {
  id: string;
  name: string;
  title: string;
  role: string;
  photoUrl: string;
  expertise: string;
  education: string[];
  publications: string[];
  order: number;
  isActive: boolean;
  // URL asli (mis. Google Drive) sebelum dikonversi ke CDN — untuk pelacakan admin
  rawPhotoUrl?: string;
  source?: "manual" | "spreadsheet";
}

export interface Facility {
  id: string;
  name: string;
  category: "Masjid" | "Asrama" | "Perpustakaan" | "Laboratorium" | "Aula" | "Lainnya" | string;
  photoUrl: string;
  description: string;
  capacity?: string;
  specs?: string;
  order?: number;
  rawPhotoUrl?: string;
  source?: "manual" | "spreadsheet";
}

export interface Accreditation {
  id: string;
  name: string;
  issuer: string;
  validDate: string;
  pdfUrl: string;
  fileSize?: string;
  status: "Terakreditasi Baik Sekali" | "A" | "Unggul" | "Resmi Kemenag";
}

export interface Course {
  id: string;
  name: string;
  semester: number;
  credits: number;
  mainBook: string;
  supportBook: string;
  lecturer: string;
  description: string;
  // Kolom opsional hasil sinkronisasi spreadsheet
  code?: string;
  type?: "Wajib" | "Pilihan" | string;
  order?: number;
  source?: "manual" | "spreadsheet";
}

export interface CalendarEvent {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  category: "kuliah" | "ujian" | "libur" | "kegiatan";
  description: string;
}

export interface BahtsulMasailQA {
  id: string;
  title: string;
  question: string;
  answer: string;
  theme: string;
  author: string;
  date: string;
  status: "draft" | "published";
  arabicReferences?: string;
  imageUrl?: string;
  attachmentUrl?: string;
  attachmentName?: string;
}

export interface PMBWave {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  quota: string;
  scholarshipInfo: string;
  requirements: string[];
  procedure: string[];
  imageUrl?: string;
  registrationLink?: string;
  brochureUrl?: string;
}

export interface PMBFAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface PMBScheduleItem {
  id: string;
  stageName: string;
  date: string;
  description?: string;
}

export interface PMBContactItem {
  id: string;
  name: string;
  phone: string;
  role?: string;
}

export interface PMBCustomSection {
  id: string;
  title: string;
  subtitle?: string;
  badge?: string;
  icon?: string;
  content: string;
  items?: string[];
  order: number;
  isActive: boolean;
}

export interface PMBDocumentationImage {
  id: string;
  url: string;
  caption?: string;
}

export interface PMBSettings {
  title: string;
  subtitle: string;
  headerArabicText?: string;
  heroDescription?: string;
  academicYear: string;
  programTakhassus: string;
  scholarshipBadge: string;
  accreditationBadge: string;
  quotaTotal: string;
  quotaScholarship: string;
  quotaMandiri: string;
  cardStudyProgramTitle?: string;
  cardStudyProgramSubtitle?: string;
  registrationPeriod: string;
  registrationLink: string;
  brochurePdfUrl?: string;
  brochureImageUrl?: string;
  qrCodeUrl?: string;
  examSubjects: string[];
  requirements: string[];
  schedules: PMBScheduleItem[];
  contacts: PMBContactItem[];
  address?: string;
  notes?: string;
  documentationImages?: PMBDocumentationImage[];
  customSections?: PMBCustomSection[];
}

export interface EmailSubscriber {
  id: string;
  email: string;
  name?: string;
  phone?: string;
  pageTarget: string;
  subscribedAt: string;
}

export interface EmailLog {
  id: string;
  to: string;
  subject: string;
  status: "Terkirim" | "Gagal";
  timestamp: string;
  errorReason?: string;
  htmlContent?: string;
  resendId?: string;
  submissionId?: string;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  caption: string;
}

export interface GalleryAlbum {
  id: string;
  title: string;
  category: string;
  date: string;
  coverUrl: string;
  photos: GalleryPhoto[];
}

export interface ComingSoonPageSetting {
  id: string;
  slug: string;
  title: string;
  isEnabled: boolean;
  releaseDate: string;
  description: string;
  subscriberCount: number;
}

export interface PageSeoItem {
  pageKey: "home" | "profil" | "akademik" | "kajian" | "publikasi" | "pmb" | "kontak";
  pageName: string;
  title: string;
  description: string;
  keywords: string;
  ogImage: string;
}

export interface SocialMediaSettings {
  facebook: string;
  instagram: string;
  youtube: string;
  whatsapp: string;
  emailOfficial: string;
  fullAddress: string;
}

export interface FooterNavLink {
  id: string;
  label: string;
  url: string;
  position: number;
  isActive: boolean;
}

export interface FooterFocusItem {
  id: string;
  name: string;
  icon?: string;
  position: number;
  isActive: boolean;
}

export interface FooterSettings {
  logoUrl: string;
  orgName: string;
  orgSubname: string;
  description: string;
  address: string;
  kanalDescription: string;
  email: string;
  whatsapp: string;
  facebookUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  telegramUrl?: string;
  tiktokUrl?: string;
  copyrightText: string;
  tagline: string;
  showAdminLink: boolean;
  adminLinkLabel: string;
  adminLinkUrl: string;
  footerBgColor: string;
  footerTextColor: string;
  columnLayout: number; // 2, 3, or 4
}

export interface HeroSectionData {
  badge: string;
  title: string;
  subtitle: string;
  arabicMotto: string;
  ctaPrimaryText: string;
  ctaPrimaryLink: string;
  ctaSecondaryText: string;
  ctaSecondaryLink: string;
}

export interface QuoteSectionData {
  arabicQuote: string;
  source: string;
  translation: string;
  context: string;
  imageUrl?: string;
  showImage?: boolean;
}

export interface SeoSettings {
  siteTitle: string;
  metaDescription: string;
  keywords: string;
  ogImage: string;
  googleAnalyticsId: string;
  searchConsoleCode: string;
  enableSitemap: boolean;
}

export interface SiteSettings {
  institutionName: string;
  takhassus: string;
  focusField: string;
  mudirName: string;
  establishedDate: string;
  location: string;
  address: string;
  phone: string;
  emailSubmission: string;
  targetSubmissionEmails?: string[];
  googleAnalyticsId?: string;
  visi: string;
  misi: string[];
  historyContent?: string;
  historyArabic?: string;
  organizationChartUrl?: string;
  gradingSystemRules?: string;
  academicGuideBookUrl?: string;
  academicGuideBookSize?: string;
  academicGuideBookYear?: string;
  hero?: HeroSectionData;
  quote?: QuoteSectionData;
  seo?: SeoSettings;
  socialMedia?: SocialMediaSettings;
  footer?: FooterSettings;
  maintenanceMode?: boolean;
  maintenanceConfig?: MaintenanceConfig;
  customProfileSections?: CustomProfileSection[];
  organizationStructure?: OrganizationMember[];
}

export interface MaintenancePillar {
  value: string;
  label: string;
}

export interface MaintenanceConfig {
  badge: string;
  title: string;
  subtitle: string;
  arabicHeading?: string;
  noticeTitle: string;
  noticeGreeting: string;
  noticeContent: string;
  noticeNote?: string;
  whatsappNumber: string;
  whatsappLabel?: string;
  email: string;
  address: string;
  pillars: MaintenancePillar[];
}

export interface NavbarLink {
  id: string;
  label: string;
  url: string;
  order: number;
  isActive: boolean;
  children?: NavbarLink[];
}

export interface NavbarTopBarSettings {
  isActive?: boolean;
  hijriDateText?: string;
  phone?: string;
  email?: string;
  announcementText?: string;
  quickLinkText?: string;
  quickLinkUrl?: string;
}

export interface NavbarTickerSettings {
  isActive?: boolean;
  badgeLabel?: string;
  tickerItems?: { id: string; label: string; url: string }[];
  showSearch?: boolean;
}

export interface NavbarSettings {
  logoUrl: string;
  brandTitle: string;
  brandSubtitle: string;
  bgColor: string;
  textColor: string;
  isSticky: boolean;
  isTransparent: boolean;
  ctaButton: {
    text?: string;
    label?: string;
    url: string;
    isActive?: boolean;
    isVisible?: boolean;
  };
  navLinks: NavbarLink[];
  topBar?: NavbarTopBarSettings;
  tickerBar?: NavbarTickerSettings;
}

export interface HeroMetricItem {
  id: string;
  value: string;
  label: string;
}

export interface HeroSlideItem {
  id: string;
  badge?: string;
  title: string;
  titleHighlight?: string;
  subtitle: string;
  arabicBismillah?: string;
  cta1Text?: string;
  cta1Url?: string;
  cta2Text?: string;
  cta2Url?: string;
  bgImageUrl?: string;
  order?: number;
  isActive?: boolean;
}

export interface HeroSectionSettings {
  logoUrl: string;
  badge?: string;
  arabicBismillah: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  cta1Text: string;
  cta1Url: string;
  cta2Text: string;
  cta2Url: string;
  metrics: HeroMetricItem[];
  bgType?: "color" | "image";
  bgImageUrl?: string;
  bgColor?: string;
  slides?: HeroSlideItem[];
  autoPlayInterval?: number;
}

export interface HomePriorities {
  articles: string[];
  news: string[];
  theses: string[];
}

export interface HomeSectionConfigItem {
  id: string;
  name: string;
  label: string;
  isActive: boolean;
  order: number;
  title?: string;
  subtitle?: string;
  badge?: string;
  maxItems?: number;
  imageUrl?: string;
  ctaText?: string;
  ctaUrl?: string;
  content?: string;
  bgColor?: string;
}

export interface EmailTemplateItem {
  id: "submission_admin" | "confirmation_author" | "revision_author" | "accepted_author" | "rejected_author" | "published_author" | string;
  name: string;
  recipientRole: "admin" | "author";
  subject: string;
  body: string; // supports {nama}, {judul}, {kode}, {catatan}, {link}
}

export interface HistoryTimelineEntry {
  year: string; // label tahun opsional, mis. "2013 M" — kosong = tanpa lencana
  text: string; // isi teks satu titik linimasa sejarah
}

export interface AboutPageContent {
  title: string;
  subtitle: string;
  badge: string;
  historyTitle: string;
  historyNarrative: string;
  historyArabic?: string;
  visi: string;
  misi: string[];
  halaqahTitle: string;
  halaqahDesc: string;
  beasiswaTitle: string;
  beasiswaDesc: string;
  kurikulumTitle: string;
  kurikulumDesc: string;
  educationCards?: Array<{
    id?: string;
    title: string;
    description?: string;
    desc?: string;
    badge?: string;
  }>;
}

export interface PageTextsSettings {
  // 1. Halaman Publikasi Artikel / Fiqh
  artikelBadge: string;
  artikelTitle: string;
  artikelDesc: string;
  artikelFiqhTabLabel?: string;
  artikelOpiniTabLabel?: string;

  // 2. Halaman Opini & Refleksi Santri
  opiniBadge: string;
  opiniTitle: string;
  opiniDesc: string;

  // 3. Halaman Profil Lembaga
  profilBadge: string;
  profilTitle: string;
  profilDesc: string;
  profilMasyaikhTitle?: string;
  profilMasyaikhDesc?: string;
  profilSejarahTitle?: string;
  profilSejarahDesc?: string;
  profilVisiTitle?: string;
  profilSaranaTitle?: string;
  profilAkreditasiTitle?: string;

  // 4. Halaman Akademik
  akademikBadge: string;
  akademikTitle: string;
  akademikDesc: string;
  akademikTakhassusBadge?: string;
  akademikTakhassusTitle?: string;
  akademikTakhassusDesc?: string;
  akademikFokusBadge?: string;
  akademikFokusTitle?: string;
  akademikFokusDesc?: string;
  akademikKurikulumTitle?: string;
  akademikKurikulumDesc?: string;
  akademikKalenderTitle?: string;
  akademikPedomanTitle?: string;
  akademikPedomanDesc?: string;
  akademikPenilaianTitle?: string;
  akademikPenilaianDesc?: string;

  // 5. Halaman Skripsi
  skripsiBadge: string;
  skripsiTitle: string;
  skripsiDesc: string;
  skripsiSubmitTitle?: string;
  skripsiSubmitDesc?: string;

  // 6. Halaman Berita & Warta
  beritaBadge: string;
  beritaTitle: string;
  beritaDesc: string;

  // 7. Halaman Kirim Tulisan
  kirimBadge: string;
  kirimTitle: string;
  kirimDesc: string;
  kirimPanduanTitle?: string;
  kirimPanduanDesc?: string;

  // 8. Halaman Kontak
  kontakBadge: string;
  kontakTitle: string;
  kontakDesc: string;
  kontakSekretariatTitle?: string;
  kontakSekretariatDesc?: string;

  // 9. Elemen / Kartu Kustom Tambahan per Halaman
  customElements?: CustomPageElement[];
}

export interface CustomPageElement {
  id: string;
  page: "akademik" | "profil" | "skripsi" | "artikel" | "kirim" | "kontak" | string;
  title: string;
  desc: string;
  badge?: string;
  icon?: string;
  link?: string;
  order?: number;
}

// ══════════════════════════════════════════════════════════════
// 10. PROGRAM DONASI, WAKAF & INFAQ
// ══════════════════════════════════════════════════════════════
export interface BankAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  branch?: string;
  qrisUrl?: string;
}

export type DonationCategoryKey =
  | "short_course_mesir"
  | "web_dev"
  | "orang_tua_asuh"
  | "operasional_umum"
  | "lainnya";

export interface DonationProgram {
  id: string;
  slug: string;
  title: string;
  category: DonationCategoryKey;
  categoryLabel: string;
  shortDesc: string;
  story: string;
  targetAmount?: number; // Target dana dalam Rupiah (0 jika tanpa target nominal)
  collectedAmount?: number; // Realisasi donasi terkumpul
  donorCount?: number;
  deadline?: string; // Batas tanggal atau "Terbuka Berkelanjutan"
  imageUrl?: string;
  proposalUrl?: string; // Tautan unduh proposal / dokumen PDF
  proposalName?: string;
  proposalSize?: string;
  bankAccounts: BankAccount[];
  contactPerson?: {
    name: string;
    phone: string; // WhatsApp untuk konfirmasi
  };
  isActive: boolean;
  isFeatured?: boolean;
  createdAt: string;
}

// ══════════════════════════════════════════════════════════════
// 11. SISTEM PERTAHANAN KEAMANAN & LOG DETEKSI ANCAMAN
// ══════════════════════════════════════════════════════════════
export type ThreatType =
  | "brute_force"
  | "honeypot_trap"
  | "sqli_attempt"
  | "xss_attempt"
  | "unauthorized_admin_access"
  | "suspicious_scanner";

export interface SecurityThreatLog {
  id: string;
  timestamp: string;
  createdAt?: string;
  ip: string;
  threatType: ThreatType;
  severity: "critical" | "high" | "medium" | "low";
  endpoint: string;
  details: string;
  userAgent?: string;
  status: "blocked" | "flagged" | "mitigated";
  alertSent: boolean;
}

// ══════════════════════════════════════════════════════════════
// 12. STRUKTUR DEWAN MAHASANTRI (DEMA) & DIVISI KEPENGURUSAN
// ══════════════════════════════════════════════════════════════
export interface DemaMember {
  id: string;
  name: string;
  role: string; // misal: "Ketua Divisi", "Sekretaris Divisi", "Anggota"
  divisionId: string; // id divisi terkait (atau 'bph' untuk pimpinan inti)
  photoUrl?: string;
  nim?: string;
  marhalah?: string; // misal: "Marhalah Ula (M.1) Semester VI"
  bio?: string;
  quote?: string;
  order: number;
  isActive: boolean;
  isHighlighted?: boolean; // Tampilan kartu hijau mewah (dapat diaktifkan/dinonaktifkan per pengurus)
  instagram?: string;
  phone?: string;
  rawPhotoUrl?: string;
}

export interface DemaDivision {
  id: string;
  name: string; // misal: "Divisi Keagamaan & Bahtsul Masail"
  code: string; // misal: "keagamaan"
  description: string;
  responsibilities: string[]; // tugas-tugas divisi
  order: number;
  isActive: boolean;
  icon?: string;
}

export interface DemaSettings {
  periodTitle: string; // misal: "Kabinet Khidmah & Intelektual 1447–1448 H / 2026–2027 M"
  tagline: string;
  leadQuote: string;
  leadQuoteArabic?: string;
  divisions: DemaDivision[];
  members: DemaMember[];
}

// ══════════════════════════════════════════════════════════════
// 13. PAYLOAD SINKRONISASI SPREADSHEET (GOOGLE SHEETS / CSV)
// ══════════════════════════════════════════════════════════════
export type SheetSyncModuleId = "masyayikh" | "kurikulum" | "sarana" | "dema";

export interface SheetSyncMeta {
  module: SheetSyncModuleId;
  /** ISO timestamp kapan data ditarik */
  syncedAt: string;
  /** Nama sheet / file sumber */
  source: string;
  /** Jumlah baris valid yang disimpan */
  count: number;
  /** Email admin yang menjalankan sinkronisasi */
  syncedBy?: string;
}

export interface SheetSyncPayload<T> {
  items: T[];
  meta: SheetSyncMeta;
}
export type GayaDaftarProfil = "kotak" | "garis" | "langkah" | "sorotan" | "angka" | "cek" | "panah";

export interface CustomProfileBlock {
  title: string;
  content?: string;
  items?: string[];
  itemsTitle?: string;
  itemsStyle?: GayaDaftarProfil;
}

export interface CustomProfileSection {
  id: string;
  slug: string;
  title: string;
  kicker?: string;
  subtitle?: string;
  content?: string;
  items?: string[];
  itemsTitle?: string;
  itemsStyle?: GayaDaftarProfil;
  blocks?: CustomProfileBlock[];
  imageUrl?: string;
  updatedAt?: string;
}

export interface OrganizationMember {
  id: string;
  role: string;
  name: string;
  description?: string;
  category?: string;
  photoUrl?: string;
  order?: number;
}
