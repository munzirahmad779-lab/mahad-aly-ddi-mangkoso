"use client";

import { useEffect, useRef, useState } from "react";
import GambarAman from "./GambarAman";

interface FotoUtuhProps {
  src: string;
  alt: string;
  // Kelas posisi pembungkus, mengikuti tempat elemen img sebelumnya
  // (mis. "absolute inset-0" pada foto utama dan kartu artikel, atau
  // "w-full h-full" pada kartu berita).
  className?: string;
  // Kelas tambahan yang diteruskan ke kedua lapisan gambar, mis.
  // efek perbesaran saat kursor berada di atas kartu berita.
  kelasGambar?: string;
  loading?: "lazy" | "eager";
}

// Tampilan foto sampul yang sadar orientasi, untuk bingkai 16:9.
// Foto yang lebih tinggi daripada bingkai (perbandingan tinggi
// terhadap lebarnya melebihi 9 berbanding 16, misalnya foto-48 yang
// 877x702 dan foto-84 yang 1122x1402) tidak mungkin ditampilkan
// dengan object-cover dari tambatan mana pun tanpa memotong sisi
// atas atau bawahnya. Kasusnya foto pemateri: tambatan tengah
// memotong peci, tambatan atas memotong dagu (keluhan user
// 5 Des 2026, dua kali). Foto semacam itu ditampilkan utuh dengan
// object-contain di atas latar buram lembut dari foto yang sama.
// Foto yang lebih lebar daripada bingkai tetap memakai cover
// dengan tambatan atas seperti sebelumnya. Berkas foto sumber
// tidak diubah; yang berubah hanya cara tampilnya di bingkai.
export default function FotoUtuh({
  src,
  alt,
  className,
  kelasGambar,
  loading,
}: FotoUtuhProps) {
  const [utuh, setUtuh] = useState(false);
  const bungkusRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    setUtuh(false);
  }, [src]);

  const periksa = (g: HTMLImageElement | null) => {
    if (g && g.naturalWidth > 0 && g.naturalHeight > 0) {
      setUtuh(g.naturalHeight * 16 > g.naturalWidth * 9);
    }
  };

  // Gambar yang sudah selesai dimuat sebelum penangan terpasang
  // (mis. dari tembolok peramban) tetap diperiksa begitu komponen
  // tampil, supaya mode tampilnya tidak tertinggal.
  useEffect(() => {
    const g = bungkusRef.current?.querySelector<HTMLImageElement>(
      "img[data-foto-utama]",
    );
    if (g && g.complete) periksa(g);
  }, [src]);

  // PEMBUNGKUS TIDAK BOLEH membawa kelas posisi sendiri selain yang
  // diteruskan pemanggil. Versi pertama komponen ini menulis
  // "relative block" di depan className "absolute inset-0", dan di
  // berkas CSS Tailwind yang terbangun kelas .relative tercetak
  // SESUDAH .absolute, sehingga posisi yang menang adalah relative:
  // pembungkus menyusut mengikuti isi (tinggi nol, karena gambar di
  // dalamnya berposisi absolute) dan semua foto kartu serta foto
  // utama hilang dari layar (regresi 5 Des 2026 malam, dibuktikan
  // dari berkas CSS dan HTML hidup). Kini pembungkus hanya memakai
  // posisi dari pemanggil: "absolute inset-0" pada foto utama dan
  // kartu artikel (orang tuanya relative), "relative w-full h-full"
  // pada kartu berita. Gambar utama sendiri selalu dirender tampil
  // sejak awal dengan cover tambatan atas; mode utuh hanya penyesuaian
  // sesudah ukuran asli gambar diketahui, tidak pernah menyembunyikan
  // atau mengosongkan gambar pada keadaan apa pun.
  return (
    <span
      ref={bungkusRef}
      className={`block overflow-hidden ${className || "relative w-full h-full"}`}
    >
      {utuh && (
        <img
          src={src}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full object-cover scale-125 blur-2xl brightness-90 ${kelasGambar || ""}`}
        />
      )}
      <GambarAman
        src={src}
        alt={alt}
        loading={loading}
        penandaUtama
        onLoad={(e) => periksa(e.currentTarget)}
        className={`absolute inset-0 w-full h-full ${
          utuh ? "object-contain" : "object-cover object-top"
        } ${kelasGambar || ""}`}
      />
    </span>
  );
}
