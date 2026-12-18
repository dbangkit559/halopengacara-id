
import React from 'react';

interface StaticPageProps {
  title: string;
  type: 'terms' | 'privacy';
}

const StaticPage: React.FC<StaticPageProps> = ({ title, type }) => {
  return (
    <div className="pt-32 pb-24 bg-slate-50 min-h-screen font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-10 md:p-20 rounded-[3rem] shadow-premium border border-slate-100">
            <div className="flex items-center gap-4 mb-12">
                <div className="w-1.5 h-12 bg-gold-500 rounded-full"></div>
                <h1 className="text-4xl md:text-5xl font-black text-navy-900 tracking-tighter uppercase">{title}</h1>
            </div>
            
            <div className="prose prose-legal max-w-none">
                {type === 'terms' ? (
                    <div className="space-y-12">
                        <section>
                            <h3>1. Status Platform</h3>
                            <p><strong>Halopengacara.id</strong> adalah platform teknologi (Marketplace Legal-Tech) yang menghubungkan Pengguna (Klien) dengan Advokat/Pengacara terverifikasi. Kami <strong>bukanlah sebuah firma hukum</strong> dan tidak memberikan nasihat hukum secara langsung melalui entitas perusahaan.</p>
                        </section>

                        <section>
                            <h3>2. Verifikasi Advokat</h3>
                            <p>Setiap Advokat yang terdaftar telah melalui proses verifikasi manual identitas, Nomor Induk Advokat (NIA), dan keanggotaan organisasi profesi. Namun, pengguna bertanggung jawab penuh untuk melakukan pengecekan ulang sebelum memberikan kuasa hukum secara formal.</p>
                        </section>

                        <section>
                            <h3>3. Biaya Layanan & Pembayaran</h3>
                            <p>Platform mengenakan biaya pemesanan (Platform Fee) sebesar Rp 25.000 untuk setiap sesi yang berhasil dipesan. Pembayaran jasa Advokat dilakukan melalui sistem Escrow platform untuk menjamin keamanan transaksi sebelum sesi konsultasi terlaksana.</p>
                        </section>

                        <section>
                            <h3>4. Kebijakan Pembatalan</h3>
                            <p>Pembatalan yang dilakukan oleh Klien kurang dari 24 jam sebelum jadwal sesi akan dikenakan <strong>biaya pembatalan sebesar 25%</strong> dari nilai transaksi. Jika pembatalan dilakukan oleh pihak Advokat, dana akan dikembalikan 100% ke saldo/rekening Pengguna.</p>
                        </section>

                        <section>
                            <h3>5. Kerahasiaan Sesi</h3>
                            <p>Seluruh interaksi di dalam Ruang Konsultasi Virtual (VCR) bersifat privat. Rekaman atau rangkuman AI hanya dapat diakses oleh Klien dan Advokat terkait demi kepentingan dokumentasi hukum.</p>
                        </section>

                        <section>
                            <h3>6. Batasan Tanggung Jawab</h3>
                            <p><strong>Halopengacara.id</strong> tidak bertanggung jawab atas hasil akhir dari perkara hukum yang ditangani oleh Advokat. Segala bentuk sengketa antara Klien dan Advokat akan diselesaikan melalui kode etik organisasi profesi Advokat terkait.</p>
                        </section>
                    </div>
                ) : (
                    <div className="space-y-12">
                        <section>
                            <h3>1. Jenis Data yang Dikumpulkan</h3>
                            <p>Kami mengumpulkan data identitas (KTP/Passport), informasi kontak (Email/Nomor WhatsApp), data transaksi, serta <strong>deskripsi kasus hukum</strong> yang Anda unggah untuk keperluan pencocokan ahli hukum.</p>
                        </section>

                        <section>
                            <h3>2. Keamanan Data & Enkripsi</h3>
                            <p>Privasi Anda adalah prioritas tertinggi kami. Platform menggunakan standar enkripsi <strong>AES-256 bit</strong> untuk melindungi dokumen kontrak dan riwayat percakapan konsultasi Anda dari akses pihak luar.</p>
                        </section>

                        <section>
                            <h3>3. Pembagian Informasi</h3>
                            <p>Data kasus Anda <strong>hanya akan dibagikan</strong> kepada Advokat yang telah Anda pilih dan konfirmasi pembayarannya. Kami tidak akan pernah menjual atau menyewakan data pribadi Anda kepada pihak ketiga untuk tujuan pemasaran.</p>
                        </section>

                        <section>
                            <h3>4. AI Processing</h3>
                            <p>Layanan rangkuman profil dan audit kontrak menggunakan teknologi Gemini AI. Data yang diproses melalui AI digunakan secara anonim untuk meningkatkan akurasi analisis tanpa mengungkap identitas personal pengguna.</p>
                        </section>

                        <section>
                            <h3>5. Hak Pengguna</h3>
                            <p>Anda memiliki hak penuh untuk meminta penghapusan akun dan data pribadi (Right to be Forgotten) dari basis data kami dengan menghubungi tim dukungan teknis melalui email resmi.</p>
                        </section>

                        <section>
                            <h3>6. Penyimpanan Data</h3>
                            <p>Riwayat konsultasi disimpan selama 2 tahun sesuai regulasi kearsipan dokumen hukum sebelum akhirnya akan dianonimkan atau dihapus secara permanen.</p>
                        </section>
                    </div>
                )}
                 <div className="mt-20 pt-10 border-t border-slate-100">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Pembaruan Terakhir: 24 Mei 2024</p>
                    <p className="text-[10px] font-black text-navy-900 uppercase tracking-widest mt-2">Dewan Direksi Halopengacara.id</p>
                 </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default StaticPage;
