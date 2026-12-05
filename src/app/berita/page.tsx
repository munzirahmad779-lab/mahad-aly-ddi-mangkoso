"use client";

import Link from "next/link";
import { useArticles } from "@/context/ArticleContext";
import { CardViewCount } from "@/components/common/ViewCount";
import FotoUtuh from "@/components/common/FotoUtuh";
import {
  KARTU_GABUNGAN_HARI_GURU,
  adalahTulisanHariGuru,
  tautanItemBerita
} from "@/lib/hari-guru";

export default function BeritaPage() {
  const { news, pageTexts, isCatalogReady } = useArticles();
  const safeNews = Array.isArray(news) ? news : [];

  // Perintah user 26 Nov 2026: tiga tulisan Hari Guru TIDAK tampil
  // satu-satu di daftar ini; yang tampil hanya satu kartu gabungan
  // tertaut ke laman /hari-guru tempat pembaca memilih tulisannya.
  // Baris beritanya tetap di basis data sebagai sumber isi laman itu.
  const daftarBiasa = safeNews.filter((item) => !adalahTulisanHariGuru(item));
  const daftarTampil = safeNews.some(adalahTulisanHariGuru)
    ? [KARTU_GABUNGAN_HARI_GURU, ...daftarBiasa]
    : daftarBiasa;

  return (
    <main className="pt-32 md:pt-40 lg:pt-60 pb-20 bg-slate-50 min-h-screen">
      <section className="bg-mahad-green-dark text-white py-14 bg-islamic-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-mahad-gold bg-white/10 px-3.5 py-1 rounded-full">
            {pageTexts?.beritaBadge || "Kabar Pesantren & Halaqah"}
          </span>
          <h1 className="font-serif font-bold text-3xl sm:text-5xl text-white mt-3">
            {pageTexts?.beritaTitle || "Berita, Pengumuman & Agenda"}
          </h1>
          <p className="text-emerald-100 text-sm sm:text-base max-w-2xl mx-auto mt-2">
            {pageTexts?.beritaDesc ||
              "Informasi terkini kegiatan akademik, simposium ilmiah, dan agenda resmi Ma'had Aly DDI Mangkoso."}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {daftarTampil.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-emerald-700 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Gambar Sampul (Opsional) */}
                {item.imageUrl ? (
                  <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
                    <FotoUtuh
                      src={item.imageUrl}
                      alt={item.title}
                      className="relative w-full h-full"
                      kelasGambar="group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className="bg-emerald-900/90 text-white backdrop-blur-xs font-bold text-[11px] px-2.5 py-0.5 rounded-full shadow-xs">
                        {item.category}
                      </span>
                      {item.attachmentUrl && (
                        <span className="bg-amber-500/90 text-white font-bold text-[11px] px-2 py-0.5 rounded-full shadow-xs flex items-center gap-1">
                          <span>Lampiran</span>
                        </span>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="p-6 pb-0 flex items-center justify-between text-xs mb-3">
                    <div className="flex gap-2">
                      <span className="bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full">
                        {item.category}
                      </span>
                      {item.attachmentUrl && (
                        <span className="bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                          <span>Lampiran</span>
                        </span>
                      )}
                    </div>
                    <span className="text-slate-500">{item.date}</span>
                  </div>
                )}

                <div className="p-6 pt-4">
                  {item.imageUrl && (
                    <div className="flex items-center justify-between text-xs mb-2 text-slate-500">
                      <span>{item.date}</span>
                    </div>
                  )}
                  <h3 className="font-serif font-bold text-xl text-slate-900 leading-snug mb-3 group-hover:text-emerald-800 transition">
                    <Link href={tautanItemBerita(item)}>{item.title}</Link>
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
                    {item.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 mt-2">
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <div>
                    <span>Oleh: <strong>{item.author}</strong></span>
                    <CardViewCount
                      slug={item.slug}
                      basePath={item.id === KARTU_GABUNGAN_HARI_GURU.id ? "" : "/berita"}
                    />
                  </div>
                  <Link
                    href={tautanItemBerita(item)}
                    className="font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                  >
                    <span>Baca Selengkapnya</span>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {daftarTampil.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-slate-600 font-medium">
              {!isCatalogReady
                ? "Memuat daftar berita, mohon tunggu sebentar."
                : "Belum ada berita yang diterbitkan."}
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
