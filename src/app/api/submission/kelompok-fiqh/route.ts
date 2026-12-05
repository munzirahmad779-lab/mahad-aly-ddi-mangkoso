import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/server";
import { sendSubmissionEmailToAdmin, sendConfirmationEmailToAuthor } from "@/lib/email/service";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

// Route khusus laman cabang Kelompok Kajian Fiqh Kontemporer di situs
// bacaan (GitHub Pages). Formulirnya sengaja sederhana: nama pengirim,
// nomor WhatsApp, email kampus pengirim, nama kelompok atau tema, judul,
// dan berkas Word.
// Naskah tetap masuk ke tabel submissions yang sama dengan laman Kirim
// Tulisan utama dan berkasnya tetap diteruskan sebagai lampiran email
// ke redaksi, dengan penanda sumber "kelompok-fiqh" pada metadata.
// Route ini TIDAK mengubah perilaku route /api/submission/submit dan
// laman Kirim Tulisan utama sama sekali.
const ALLOWED_ORIGIN = "https://munzirahmad779-lab.github.io";

const ALLOWED_EXTENSIONS = [".doc", ".docx"];
const ALLOWED_MIME_TYPES = [
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/octet-stream",
];

function corsHeaders(req: NextRequest): Record<string, string> {
  const origin = req.headers.get("origin") || "";
  if (origin !== ALLOWED_ORIGIN) return {};
  return {
    "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    Vary: "Origin",
  };
}

function json(req: NextRequest, body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: corsHeaders(req) });
}

export async function OPTIONS(req: NextRequest) {
  return new NextResponse(null, { status: 204, headers: corsHeaders(req) });
}

export async function POST(req: NextRequest) {
  const rl = await checkRateLimit(`kelompok-fiqh:${getClientIp(req)}`, 5, 10 * 60 * 1000);
  if (!rl.allowed) {
    return json(req, { error: "Terlalu banyak percobaan pengiriman. Silakan tunggu beberapa menit lalu coba lagi." }, 429);
  }

  try {
    const formData = await req.formData();

    const nama = (formData.get("nama") as string)?.trim();
    const hpMentah = (formData.get("hp") as string)?.trim() || "";
    const hp = hpMentah.replace(/[^\d+]/g, "");
    const emailPengirim = ((formData.get("email") as string) || "").trim().toLowerCase();
    const kelompok = (formData.get("kelompok") as string)?.trim();
    const sebagai = (formData.get("sebagai") as string)?.trim() || "";
    const angkatanMentah = (formData.get("angkatan") as string)?.trim() || "";
    const judul = (formData.get("judul") as string)?.trim();
    const originalitas = formData.get("originalitas");
    const file = formData.get("file") as File | null;

    // 0. Validasi email kampus pengirim: wajib diisi dan formatnya harus
    // sah. Email inilah yang tercatat sebagai email kiriman, supaya tiap
    // kiriman terpisah per email asli pengirimnya. Domain tidak dikunci;
    // yang diperiksa hanya format alamatnya, sama seperti route utama.
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPengirim || !emailRegex.test(emailPengirim)) {
      return json(req, { error: "Email kampus wajib diisi dengan alamat email yang benar. Periksa kembali email kampusmu." }, 400);
    }

    // 1. Validasi field wajib
    if (!nama || !hp || !kelompok || !judul || !file) {
      return json(req, { error: "Semua kolom dan berkas naskah wajib diisi." }, 400);
    }
    if (!originalitas || originalitas === "false") {
      return json(req, { error: "Anda wajib mencentang pernyataan keaslian naskah." }, 400);
    }

    // 1b. Jalur alumni wajib menyertakan angkatan 1 sampai 7, disimpan
    // pada metadata. Jalur mahasiswa memakai kelompok, bukan angkatan,
    // dan perilakunya tidak berubah sama sekali.
    const dariAlumni = /^alumni/i.test(sebagai) || /^alumni/i.test(kelompok);
    let angkatan: string | null = null;
    if (angkatanMentah) {
      const cocokAngkatan = angkatanMentah.match(/^(?:angkatan\s*)?([1-7])$/i);
      if (cocokAngkatan) {
        angkatan = `Angkatan ${cocokAngkatan[1]}`;
      }
    }
    if (dariAlumni && !angkatan) {
      return json(req, { error: "Angkatan wajib diisi untuk pengirim alumni. Pilih Angkatan 1 sampai 7." }, 400);
    }

    // 2. Validasi nomor WhatsApp sederhana: 9 sampai 15 digit
    const digitHp = hp.replace(/\D/g, "");
    if (digitHp.length < 9 || digitHp.length > 15) {
      return json(req, { error: "Nomor WhatsApp belum benar. Isi dengan nomor aktif, contoh 081234567890." }, 400);
    }

    // 3. Validasi judul (maks 200 karakter, sama seperti laman utama)
    if (judul.length > 200) {
      return json(req, { error: `Judul terlalu panjang (${judul.length} karakter). Maksimal 200 karakter.` }, 400);
    }

    // 4. Validasi berkas Word (.doc atau .docx, maks 10 MB)
    const fileName = file.name.toLowerCase();
    const hasValidExt = ALLOWED_EXTENSIONS.some((ext) => fileName.endsWith(ext));
    if (!hasValidExt) {
      return json(req, { error: "Format berkas tidak didukung. Berkas naskah harus berupa dokumen Microsoft Word (.doc atau .docx)." }, 400);
    }
    const maxSizeBytes = 10 * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      return json(req, { error: `Ukuran berkas (${(file.size / (1024 * 1024)).toFixed(1)} MB) melebihi batas maksimal 10 MB.` }, 400);
    }
    const declaredMime = (file.type || "").trim().toLowerCase();
    if (declaredMime && !ALLOWED_MIME_TYPES.includes(declaredMime)) {
      return json(req, { error: "Tipe berkas tidak didukung. Berkas naskah harus berupa dokumen Microsoft Word (.doc atau .docx)." }, 400);
    }

    // 5. Periksa isi berkas dari magic bytes, sama seperti route utama
    const fileBuffer = Buffer.from(await file.arrayBuffer());
    const head = fileBuffer.subarray(0, 8);
    const isOleDoc = head.equals(Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]));
    const isZipPackage =
      head[0] === 0x50 &&
      head[1] === 0x4b &&
      ((head[2] === 0x03 && head[3] === 0x04) ||
        (head[2] === 0x05 && head[3] === 0x06) ||
        (head[2] === 0x07 && head[3] === 0x08));
    const isDocx =
      isZipPackage &&
      fileBuffer.includes("[Content_Types].xml") &&
      fileBuffer.includes("word/");

    let contentMatches = false;
    let expectedFormatLabel = "";
    if (fileName.endsWith(".docx")) {
      contentMatches = isDocx;
      expectedFormatLabel = "Microsoft Word (.docx)";
    } else if (fileName.endsWith(".doc")) {
      contentMatches = isOleDoc;
      expectedFormatLabel = "Microsoft Word (.doc)";
    }
    if (!contentMatches) {
      return json(req, { error: `Isi berkas tidak cocok dengan format ${expectedFormatLabel}. Pastikan berkas yang diunggah benar-benar berformat ${expectedFormatLabel}.` }, 400);
    }

    // 6. Kode tracking unik, format sama dengan laman utama
    const currentYear = new Date().getFullYear();
    let trackingCode = "";
    for (let percobaan = 0; percobaan < 10; percobaan++) {
      const randomSuffix = Math.floor(100000 + Math.random() * 900000);
      const kandidat = `MAD-${currentYear}-${randomSuffix}`;
      const { data: sudahAda } = await supabaseAdmin
        .from("submissions")
        .select("id")
        .ilike("catatan_admin", `%${kandidat}%`)
        .limit(1);
      if (!sudahAda || sudahAda.length === 0) {
        trackingCode = kandidat;
        break;
      }
    }
    if (!trackingCode) {
      return json(req, { error: "Gagal membuat kode pelacakan unik. Silakan coba lagi." }, 500);
    }

    const fileSizeStr = file.size > 1024 * 1024
      ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
      : `${Math.round(file.size / 1024)} KB`;

    // Email yang tercatat adalah email kampus pengirim sendiri (sudah
    // divalidasi formatnya di atas), bukan alamat penampung, supaya
    // kiriman terpisah per email asli pengirim. Nomor WhatsApp tetap
    // menjadi kontak yang dihubungi redaksi.
    const abstrakPenampung =
      "Naskah program Kelompok Kajian Fiqh Kontemporer, dikirim lewat laman cabang Kelompok Fiqh. Abstrak dan kata kunci berada di dalam berkas Word terlampir.";
    const kategoriNama = "Fiqh Kontemporer (Program Kelompok Kajian Fiqh)";

    // 7. Simpan ke tabel submissions DULU, pola yang sama dengan route utama
    const metadataPayload = {
      sumber: "kelompok-fiqh",
      trackingCode,
      tipeNaskah: "Tulisan Kelompok Fiqh Kontemporer",
      hp,
      kelompok,
      ...(dariAlumni && angkatan ? { angkatan } : {}),
      emailPengirim,
      fileName: file.name,
      fileSize: fileSizeStr,
      kategoriNama,
      adminEmailSent: false,
      adminEmailError: null as string | null,
      authorEmailSent: false,
      authorEmailError: null as string | null,
      timeline: [
        {
          status: "submitted",
          date: new Date().toISOString(),
          note: `Naskah '${judul}' dari ${kelompok} berhasil diterima dan tersimpan di sistem.`,
        },
      ],
    };

    const { data: savedData, error: dbErr } = await supabaseAdmin
      .from("submissions")
      .insert({
        nama,
        email: emailPengirim,
        afiliasi: kelompok,
        judul,
        abstrak: abstrakPenampung,
        keyword: "fiqh kontemporer",
        file_url: `attachment:${file.name} (${fileSizeStr})`,
        status: "review",
        catatan_admin: JSON.stringify(metadataPayload),
      })
      .select()
      .single();

    if (dbErr) {
      console.error("Gagal menyimpan submission kelompok fiqh ke DB:", dbErr);
      return json(req, { error: "Pencatatan naskah ke database gagal. Silakan coba lagi." }, 500);
    }

    // 8. Teruskan berkas ke email redaksi sebagai lampiran, layanan yang
    // sama dengan laman Kirim Tulisan utama
    let customTemplates: any[] | undefined = undefined;
    try {
      const { data: tmplData } = await supabaseAdmin
        .from("site_content")
        .select("value")
        .eq("key", "email_templates")
        .single();
      if (tmplData?.value && Array.isArray(tmplData.value)) {
        customTemplates = tmplData.value;
      }
    } catch (e) {
      // Abaikan, pakai templat bawaan
    }

    const adminEmailResult = await sendSubmissionEmailToAdmin({
      submission: {
        trackingCode,
        nama,
        email: emailPengirim,
        hp,
        afiliasi: kelompok,
        tipeNaskah: "Tulisan Kelompok Fiqh Kontemporer",
        kategori: kategoriNama,
        judul,
        abstrak: abstrakPenampung,
        keywords: "fiqh kontemporer",
        fileSizeStr,
      },
      fileBuffer,
      fileName: file.name,
      customTemplates,
    });
    if (!adminEmailResult.success) {
      console.error("Email submission kelompok fiqh ke admin gagal:", adminEmailResult.error);
    }

    // 8b. Kirim email konfirmasi ke pengirim, pola yang sama dengan
    // route utama. Kegagalannya hanya tercatat di metadata dan log,
    // tidak menggagalkan pengiriman naskah.
    const authorEmailResult = await sendConfirmationEmailToAuthor({
      authorEmail: emailPengirim,
      authorName: nama,
      title: judul,
      trackingCode,
      customTemplates,
    });
    if (!authorEmailResult.success) {
      console.error("Email konfirmasi kelompok fiqh ke pengirim gagal:", authorEmailResult.error);
    }

    // 9. Perbarui metadata dengan hasil pengiriman email
    const finalMetadata = {
      ...metadataPayload,
      adminEmailSent: adminEmailResult.success,
      adminEmailError: adminEmailResult.success ? null : adminEmailResult.error,
      authorEmailSent: authorEmailResult.success,
      authorEmailError: authorEmailResult.success ? null : authorEmailResult.error,
      timeline: [
        {
          status: "submitted",
          date: new Date().toISOString(),
          note: adminEmailResult.success
            ? `Naskah '${judul}' berhasil diterima sistem dan berkas Word telah diteruskan ke email Dewan Redaksi.`
            : `Naskah '${judul}' berhasil diterima dan tersimpan di sistem. Pengiriman email ke redaksi terkendala.`,
        },
      ],
    };
    const { error: metaErr } = await supabaseAdmin
      .from("submissions")
      .update({ catatan_admin: JSON.stringify(finalMetadata) })
      .eq("id", savedData.id);
    if (metaErr) {
      console.error("Gagal memperbarui metadata submission kelompok fiqh:", metaErr);
    }

    return json(req, {
      success: true,
      trackingCode,
      adminEmailSent: adminEmailResult.success,
      authorEmailSent: authorEmailResult.success,
      message: adminEmailResult.success
        ? "Naskah berhasil terkirim ke redaksi. Simpan kode pelacakanmu."
        : "Naskah berhasil disimpan di sistem, namun pengiriman email otomatis terkendala. Sampaikan kode pelacakanmu ke dosen.",
      submission: {
        id: savedData.id,
        trackingCode,
        nama,
        judul,
        status: "submitted",
        createdAt: savedData.created_at,
      },
    });
  } catch (error: any) {
    console.error("Submission kelompok fiqh error:", error);
    return json(req, { error: "Terjadi kesalahan sistem saat memproses pengiriman naskah. Silakan coba lagi." }, 500);
  }
}
