/**
 * Feature flags — mengatur fitur mana yang tampil di navigasi publik.
 *
 * Konsep saat ini: Halopengacara.id adalah Pusat Literasi & Edukasi Hukum.
 * Fitur marketplace advokat (direktori, booking, konsultasi, pendaftaran advokat)
 * sudah dibangun dan akan dirilis saat kandidat pengacara siap.
 *
 * Set VITE_LAWYER_MARKETPLACE_ENABLED=true di environment untuk merilisnya kembali.
 * Rute & kode fitur tetap ada — flag ini hanya mengatur visibilitas di UI.
 */
const envFlag = import.meta.env.VITE_LAWYER_MARKETPLACE_ENABLED;

export const LAWYER_MARKETPLACE_ENABLED: boolean =
  envFlag === undefined ? false : envFlag === 'true' || envFlag === '1';

/**
 * Fitur akun (login, daftar klien, daftar advokat, panel admin, portal advokat).
 * Disembunyikan sementara karena marketplace advokat belum dirilis.
 * Set VITE_AUTH_ENABLED=true di environment untuk menampilkannya kembali.
 * Kode dan rute tetap ada — flag ini hanya mengatur visibilitas di UI.
 */
const authFlag = import.meta.env.VITE_AUTH_ENABLED;

export const AUTH_ENABLED: boolean =
  authFlag === undefined ? false : authFlag === 'true' || authFlag === '1';

/** Kontak resmi platform (ganti dengan nomor WhatsApp resmi bila sudah ada). */
export const SUPPORT_WHATSAPP = import.meta.env.VITE_SUPPORT_WHATSAPP || '';
