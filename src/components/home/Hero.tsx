"use client";

import { useMemo } from "react";
import { motion } from "motion/react";
import NumberTicker from "@/components/common/NumberTicker";
import Image from "next/image";
import Link from "next/link";
import { useArticles } from "@/context/ArticleContext";
import { INITIAL_HERO_SETTINGS } from "@/lib/mock-data";

// Cadangan bila blok Profil Singkat belum termuat dari basis data:
// bunyi persis teks Profil Singkat Katib Ma'had Aly (1 Des 2026).
const KEKHASAN_CADANGAN: string[] = [
  "Beasiswa full",
  "Perkuliahan double degree dengan Kulliyah al-Ulum al-Islamiyyah al-Azhar University Cairo, Mesir",
  "Mu'adalah M1 dengan S1 Kulliyah al-Ulum al-Islamiyyah al-Azhar University Cairo Mesir",
  "Pengantar Kuliah Bahasa Arab",
  "Semester Akhir di Cairo di bawah bimbingan Majelis al-Ilmi dari Masyayikh al-Azhar untuk tahqiq risalah ilmiahnya (penelitian sekrepsi)",
  "Risalah ilmiahnya (Sekrepsi) berbahasa Arab dan munaqasyah berbahasa Arab oleh 2 munaqisy dakhiliy (internal) dan satu kharijiy (eksternal) dari mancanegara secara virtual (iftiradiy)",
  "Akreditasi unggul (Mumtaz) dari Majelis Masyayikh, tahun 1447 H/2026 M"
];

const IDENTITAS_CADANGAN: string[] = [
  "Nama: Pendidikan Tinggi Kader Ulama Ma'had Aly Pontren DDI Mangkoso",
  "Terbentuk: Senin, 17 Rajab 1434 H/27 Mei 2013 M",
  "Takhassus: Fiqh Ushul-Fiqh",
  "Syu'bah: Fiqh al-Nawazil"
];

export default function Hero() {
  const { heroSettings, settings } = useArticles();

  const logoSrc = heroSettings?.logoUrl || "/image_067524.png";
  const metrics = heroSettings?.metrics || INITIAL_HERO_SETTINGS.metrics;

  // Kekhasan dibaca dari blok "Profil Singkat" pada data Profil
  // (site_settings.customProfileSections) supaya satu sumber bunyi:
  // perubahan di blok itu ikut tampil di hero beranda.
  const blokProfil = useMemo(() => {
    const sections = settings?.customProfileSections || [];
    for (const s of sections) {
      const b = (s.blocks || []).find(
        (x) => (x.title || "").trim().toLowerCase() === "profil singkat"
      );
      if (b) return b;
    }
    return null;
  }, [settings]);

  const kekhasan: string[] =
    blokProfil?.items && blokProfil.items.length > 0
      ? blokProfil.items
      : KEKHASAN_CADANGAN;

  const identitas: string[] = blokProfil?.content
    ? blokProfil.content
        .split(/\n+/)
        .map((t) => t.trim())
        .filter(Boolean)
    : IDENTITAS_CADANGAN;

  const basmalah =
    heroSettings?.arabicBismillah || "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ";
  const cta1Text = heroSettings?.cta1Text || "Kenali Ma'had";
  const cta1Url = heroSettings?.cta1Url || "/tentang";
  const cta2Text = heroSettings?.cta2Text || "Baca Mimbar Kajian";
  const cta2Url = heroSettings?.cta2Url || "/artikel";

  return (
    <section className="relative pt-40 pb-20 md:pt-56 md:pb-28 bg-mahad-green-dark text-white overflow-hidden select-none">
      {/* Lapisan latar: pola Islami diam + cahaya ambient (tanpa animasi berat) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-islamic-pattern opacity-60"></div>
      </div>
      <div className="absolute top-1/4 -right-20 w-96 h-96 pointer-events-none" style={{ background: "radial-gradient(closest-side, rgba(5,150,105,0.20), transparent)" }}></div>
      <div className="absolute -bottom-20 -left-20 w-96 h-96 pointer-events-none" style={{ background: "radial-gradient(closest-side, rgba(212,175,55,0.15), transparent)" }}></div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 w-full">
        {/* Logo Ma'had Aly DDI Mangkoso (Clean Original View) */}
        <div className="inline-block relative mb-6">
          <div className="w-28 h-28 sm:w-36 sm:h-36 mx-auto relative drop-shadow-2xl">
            <Image
              src={logoSrc}
              alt="Logo Ma'had Aly DDI Mangkoso"
              width={144}
              height={144}
              className="w-full h-full object-contain"
              priority
            />
          </div>
        </div>

        {/* Nama lembaga sebagai judul utama halaman (H1) */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="font-serif font-semibold text-mahad-gold text-xl sm:text-2xl lg:text-3xl tracking-wide mb-4"
        >
          Ma'had Aly DDI Mangkoso
        </motion.h1>

        {/* Kaligrafi Basmalah / Motto */}
        {basmalah && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: "easeOut" }}
            className="font-serif text-mahad-gold text-2xl sm:text-3xl mb-5 tracking-wide"
            dir="rtl"
          >
            {basmalah}
          </motion.div>
        )}

        {/* Judul Kekhasan */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="text-mahad-gold font-bold tracking-[0.3em] text-xs sm:text-sm uppercase mb-3"
        >
          Profil Singkat
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="font-serif font-bold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight max-w-4xl mx-auto"
        >
          Kekhasan Ma'had Aly
        </motion.h2>

        {/* Baris identitas lembaga dari Profil Singkat */}
        {identitas.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
            className="mt-6 flex flex-wrap justify-center gap-x-7 gap-y-2 text-sm sm:text-base text-emerald-100/90"
          >
            {identitas.map((line, i) => {
              const idx = line.indexOf(":");
              const label = idx > 0 ? line.slice(0, idx) : "";
              const value = idx > 0 ? line.slice(idx + 1).trim() : line;
              return (
                <span key={i} className="inline-flex items-baseline gap-1.5">
                  {label && (
                    <span className="text-mahad-gold font-semibold">{label}:</span>
                  )}
                  <span>{value}</span>
                </span>
              );
            })}
          </motion.div>
        )}

        {/* Kisi Kekhasan */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 text-left max-w-5xl mx-auto">
          {kekhasan.map((item, i) => {
            const terakhir = i === kekhasan.length - 1;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.3 + i * 0.07, ease: "easeOut" }}
                className={`rounded-2xl border p-5 flex items-start gap-3 ${
                  terakhir
                    ? "sm:col-span-2 lg:col-span-3 border-mahad-gold/50 bg-mahad-gold/10"
                    : "border-emerald-800/80 bg-white/5"
                }`}
              >
                <span className="shrink-0 mt-0.5 inline-flex items-center justify-center w-7 h-7 rounded-full bg-mahad-gold/15 text-mahad-gold">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="text-emerald-50/95 leading-relaxed text-sm sm:text-base">
                  {item}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6, ease: "easeOut" }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          {cta1Text && (
            <Link
              href={cta1Url || "/artikel"}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-mahad-gold hover:bg-yellow-400 text-mahad-green-dark font-bold px-8 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <span>{cta1Text}</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          )}
          {cta2Text && (
            <Link
              href={cta2Url || "/skripsi"}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-mahad-gold text-mahad-gold hover:bg-mahad-gold hover:text-mahad-green-dark font-bold px-8 py-3.5 rounded-full transition-all duration-200"
            >
              <span>{cta2Text}</span>
            </Link>
          )}
        </motion.div>

        {/* Dynamic Metrics Grid */}
        {metrics && metrics.length > 0 && (
          <div className="mt-14 pt-8 border-t border-emerald-800/80 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {metrics.map((m) => (
              <div key={m.id} className="p-3">
                <div className="font-serif font-bold text-2xl sm:text-3xl text-mahad-gold">
                  <NumberTicker value={m.value} />
                </div>
                <div className="text-xs text-emerald-200/80 mt-1 uppercase tracking-wider font-medium">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
