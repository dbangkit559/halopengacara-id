import React, { useRef, useState } from 'react';
import { 
  TrendingUp, Users, PieChart, Target, ArrowRight, 
  DollarSign, Globe, Shield, Rocket, CheckCircle, BarChart3, Download, Loader2, Gavel
} from 'lucide-react';
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";

interface InvestorPitchProps {
  onContact: () => void;
}

const InvestorPitch: React.FC<InvestorPitchProps> = ({ onContact }) => {
  const pitchRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadPDF = async () => {
    if (!pitchRef.current) return;
    
    setIsDownloading(true);

    try {
      const element = pitchRef.current;
      
      // Simpan style asli
      const originalPadding = element.style.paddingTop;
      const originalBackground = element.style.background;
      
      // Modifikasi style sementara untuk hasil capture yang lebih baik
      element.style.paddingTop = '0px'; // Hilangkan padding navbar
      element.style.background = '#f8fafc'; // Pastikan background solid
      
      // Capture
      const canvas = await html2canvas(element, {
        scale: 2, // Retain high quality
        useCORS: true,
        logging: false,
        backgroundColor: '#f8fafc',
        windowWidth: 1280 // Force desktop width
      });

      // Kembalikan style asli
      element.style.paddingTop = originalPadding;
      element.style.background = originalBackground;

      const imgData = canvas.toDataURL('image/png');
      
      // Setup PDF (A4)
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      const imgWidth = pdfWidth;
      const imgHeight = (canvas.height * pdfWidth) / canvas.width;
      
      let heightLeft = imgHeight;
      let position = 0;

      // Halaman Pertama
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;

      // Halaman Selanjutnya (Looping)
      while (heightLeft > 0) {
        position = heightLeft - imgHeight; // Menggeser posisi gambar ke atas (negatif)
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pdfHeight;
      }

      pdf.save('CariPengacara_InvestorDeck_Q4_2024.pdf');

    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Gagal membuat PDF. Silakan coba lagi.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-20 transition-all" ref={pitchRef}>
      
      {/* Hero Section */}
      <div className="bg-navy-900 text-white pt-24 pb-32 relative overflow-hidden">
        {/* Decorative Blobs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl -ml-20 -mb-20"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            
            {/* Logo Brand (Visible for PDF Context) */}
            <div className="flex justify-center items-center gap-2 mb-10 opacity-80">
                <div className="bg-white/10 p-2 rounded-lg backdrop-blur-sm">
                    <Gavel className="h-6 w-6 text-gold-400" />
                </div>
                <span className="font-bold text-2xl tracking-tight text-white">
                  CariPengacara<span className="text-gold-500">.id</span>
                </span>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-6 animate-fade-in-up">
                <Rocket size={16} className="text-gold-400" />
                <span className="text-sm font-bold tracking-wide uppercase">Open for Seed Funding</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight">
                Masa Depan <span className="text-gold-500">Legal Tech</span><br/>Indonesia
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
                CariPengacara.id mendemokratisasi akses hukum bagi 275 Juta rakyat Indonesia melalui Artificial Intelligence dan Marketplace Terintegrasi.
            </p>
            
            {/* Buttons - Hidden during PDF generation */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center" data-html2canvas-ignore="true">
                <button onClick={onContact} className="px-8 py-4 bg-gold-500 text-white font-bold rounded-xl hover:bg-gold-400 transition-all shadow-lg shadow-gold-500/25 flex items-center justify-center gap-2">
                    Jadwalkan Pitch Meeting <ArrowRight size={20} />
                </button>
                <button 
                  onClick={handleDownloadPDF} 
                  disabled={isDownloading}
                  className="px-8 py-4 bg-white/10 text-white border border-white/20 font-bold rounded-xl hover:bg-white/20 transition-all flex items-center justify-center gap-2"
                >
                    {isDownloading ? (
                      <>
                        <Loader2 size={20} className="animate-spin" /> Generating PDF...
                      </>
                    ) : (
                      <>
                        <Download size={20} /> Download Pitch Deck
                      </>
                    )}
                </button>
            </div>
        </div>
      </div>

      {/* Key Metrics / Traction Mockup */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-100 text-center">
                <div className="flex items-center justify-center gap-2 text-green-600 font-bold text-sm mb-2 bg-green-50 w-fit mx-auto px-2 py-0.5 rounded-full">
                    <TrendingUp size={14} /> +240% YoY
                </div>
                <h3 className="text-4xl font-bold text-navy-900 mb-1">15.000+</h3>
                <p className="text-slate-500 text-sm font-medium">Pengguna Aktif Bulanan</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-100 text-center">
                 <div className="flex items-center justify-center gap-2 text-blue-600 font-bold text-sm mb-2 bg-blue-50 w-fit mx-auto px-2 py-0.5 rounded-full">
                    <Users size={14} /> 500+ Verified
                </div>
                <h3 className="text-4xl font-bold text-navy-900 mb-1">Rp 2.5M</h3>
                <p className="text-slate-500 text-sm font-medium">Nilai Transaksi (GMV)</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-100 text-center">
                 <div className="flex items-center justify-center gap-2 text-purple-600 font-bold text-sm mb-2 bg-purple-50 w-fit mx-auto px-2 py-0.5 rounded-full">
                    <Shield size={14} /> Zero Fraud
                </div>
                <h3 className="text-4xl font-bold text-navy-900 mb-1">98%</h3>
                <p className="text-slate-500 text-sm font-medium">Tingkat Retensi Advokat</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-100 text-center">
                 <div className="flex items-center justify-center gap-2 text-gold-600 font-bold text-sm mb-2 bg-gold-50 w-fit mx-auto px-2 py-0.5 rounded-full">
                    <DollarSign size={14} /> Profitable
                </div>
                <h3 className="text-4xl font-bold text-navy-900 mb-1">20%</h3>
                <p className="text-slate-500 text-sm font-medium">Take Rate Komisi</p>
            </div>
        </div>
      </div>

      {/* The Problem & Opportunity */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="text-gold-500 font-bold tracking-widest uppercase text-sm mb-2">Market Opportunity</h2>
                    <h3 className="text-4xl font-bold text-navy-900 mb-6">Pasar Hukum Indonesia yang Terfragmentasi</h3>
                    <div className="space-y-6">
                        <div className="flex gap-4">
                            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-red-600 shrink-0">
                                <Users size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-navy-900 text-lg">Rasio Pengacara Rendah</h4>
                                <p className="text-slate-600">Hanya ada 1 pengacara untuk setiap 5.000 penduduk. Akses sangat sulit bagi masyarakat awam.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-red-600 shrink-0">
                                <DollarSign size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-navy-900 text-lg">Biaya Tidak Transparan</h4>
                                <p className="text-slate-600">Ketakutan akan biaya tersembunyi membuat 70% masyarakat enggan menggunakan jasa hukum.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-red-600 shrink-0">
                                <Globe size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-navy-900 text-lg">Digitalisasi Rendah</h4>
                                <p className="text-slate-600">Mayoritas law firm masih beroperasi secara manual/konvensional tanpa sistem manajemen modern.</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* TAM SAM SOM Visualization */}
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl relative">
                    <h4 className="font-bold text-navy-900 text-center mb-8 text-xl">Total Addressable Market (TAM)</h4>
                    <div className="relative w-64 h-64 mx-auto">
                        {/* Outer Circle (TAM) */}
                        <div className="absolute inset-0 rounded-full bg-navy-100 flex items-center justify-center">
                            <div className="text-center mt-32">
                                <p className="text-xs font-bold text-navy-400">TAM</p>
                                <p className="font-bold text-navy-900">$10B</p>
                            </div>
                        </div>
                        {/* Middle Circle (SAM) */}
                        <div className="absolute inset-4 rounded-full bg-navy-200 flex items-center justify-center">
                             <div className="text-center mt-20">
                                <p className="text-xs font-bold text-navy-500">SAM</p>
                                <p className="font-bold text-navy-900">$2.5B</p>
                            </div>
                        </div>
                        {/* Inner Circle (SOM) */}
                        <div className="absolute inset-12 rounded-full bg-navy-900 flex items-center justify-center text-white shadow-lg">
                            <div className="text-center">
                                <p className="text-xs font-bold text-gold-400">SOM</p>
                                <p className="text-xl font-bold">$350M</p>
                                <p className="text-[10px] text-slate-300">Target 5 Tahun</p>
                            </div>
                        </div>
                    </div>
                    <p className="text-center text-sm text-slate-500 mt-8 italic">
                        *Estimasi berdasarkan belanja jasa hukum & legalitas UMKM di Indonesia
                    </p>
                </div>
            </div>
        </div>
      </section>

      {/* Business Model */}
      <section className="py-24 bg-navy-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
                <h2 className="text-gold-500 font-bold tracking-widest uppercase text-sm mb-2">Business Model</h2>
                <h3 className="text-4xl font-bold mb-4">Diversifikasi Pendapatan Berkelanjutan</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors">
                    <div className="bg-gold-500 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-navy-900">
                        <BarChart3 size={28} />
                    </div>
                    <h4 className="text-xl font-bold mb-2">Subscription (SaaS)</h4>
                    <p className="text-slate-300 mb-4">Software manajemen praktik untuk pengacara & law firm (CRM, Dokumen, Invoice).</p>
                    <p className="text-2xl font-bold text-gold-400">Rp 500rb <span className="text-sm text-slate-400 font-normal">/bulan/user</span></p>
                </div>
                <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors">
                    <div className="bg-blue-500 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-white">
                        <Target size={28} />
                    </div>
                    <h4 className="text-xl font-bold mb-2">Marketplace Commission</h4>
                    <p className="text-slate-300 mb-4">Biaya platform untuk setiap booking konsultasi & pembayaran jasa sukses.</p>
                    <p className="text-2xl font-bold text-blue-400">15% - 20% <span className="text-sm text-slate-400 font-normal">per transaksi</span></p>
                </div>
                <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors">
                    <div className="bg-green-500 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-white">
                        <PieChart size={28} />
                    </div>
                    <h4 className="text-xl font-bold mb-2">Premium Listings</h4>
                    <p className="text-slate-300 mb-4">Fitur promosi untuk pengacara agar tampil di urutan teratas pencarian.</p>
                    <p className="text-2xl font-bold text-green-400">Ad-based <span className="text-sm text-slate-400 font-normal">Revenue</span></p>
                </div>
            </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-24 bg-slate-50">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-navy-900 text-center mb-16">Roadmap Pengembangan</h2>
            
            <div className="relative">
                {/* Line */}
                <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-slate-200 hidden md:block"></div>
                
                <div className="space-y-12">
                    {/* Q4 2023 */}
                    <div className="flex flex-col md:flex-row items-center justify-between relative">
                         <div className="md:w-5/12 text-right pr-8 hidden md:block">
                            <h3 className="text-xl font-bold text-navy-900">Peluncuran MVP</h3>
                            <p className="text-slate-600">Web Platform, Direktori Pengacara, dan AI Chatbot Dasar.</p>
                         </div>
                         <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-green-500 border-4 border-white shadow-lg flex items-center justify-center z-10">
                            <CheckCircle size={16} className="text-white" />
                         </div>
                         <div className="md:w-5/12 pl-8">
                            <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded mb-2 inline-block">Selesai • Q4 2023</span>
                            <div className="md:hidden">
                                <h3 className="text-xl font-bold text-navy-900">Peluncuran MVP</h3>
                                <p className="text-slate-600">Web Platform, Direktori Pengacara, dan AI Chatbot Dasar.</p>
                            </div>
                         </div>
                    </div>

                    {/* Q2 2024 */}
                    <div className="flex flex-col md:flex-row items-center justify-between relative">
                         <div className="md:w-5/12 text-right pr-8 hidden md:block">
                            <span className="text-xs font-bold text-blue-600 bg-blue-100 px-2 py-1 rounded mb-2 inline-block">Current Focus • Q2 2024</span>
                         </div>
                         <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-blue-600 border-4 border-white shadow-lg flex items-center justify-center z-10 animate-pulse">
                            <div className="w-3 h-3 bg-white rounded-full"></div>
                         </div>
                         <div className="md:w-5/12 pl-8">
                            <h3 className="text-xl font-bold text-navy-900">Ekspansi Mobile & SaaS</h3>
                            <p className="text-slate-600">Aplikasi Mobile (iOS/Android) untuk klien dan Dashboard Manajemen Kasus (SaaS) untuk pengacara.</p>
                             <div className="md:hidden mt-2">
                                <span className="text-xs font-bold text-blue-600 bg-blue-100 px-2 py-1 rounded">Current Focus • Q2 2024</span>
                            </div>
                         </div>
                    </div>

                     {/* Q1 2025 */}
                    <div className="flex flex-col md:flex-row items-center justify-between relative">
                         <div className="md:w-5/12 text-right pr-8 hidden md:block">
                            <h3 className="text-xl font-bold text-navy-900">AI Contract Review</h3>
                            <p className="text-slate-600">Fitur otomatisasi review dokumen hukum sederhana menggunakan LLM yang dilatih khusus hukum Indonesia.</p>
                         </div>
                         <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-slate-300 border-4 border-white shadow-lg z-10"></div>
                         <div className="md:w-5/12 pl-8">
                            <span className="text-xs font-bold text-slate-500 bg-slate-200 px-2 py-1 rounded mb-2 inline-block">Future • Q1 2025</span>
                            <div className="md:hidden">
                                <h3 className="text-xl font-bold text-navy-900">AI Contract Review</h3>
                                <p className="text-slate-600">Fitur otomatisasi review dokumen.</p>
                            </div>
                         </div>
                    </div>
                </div>
            </div>
         </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white" data-html2canvas-ignore="true">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold text-navy-900 mb-6">Jadilah Bagian dari Perubahan</h2>
            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
                Kami sedang membuka putaran pendanaan Seed untuk mempercepat akuisisi pasar dan pengembangan teknologi AI.
            </p>
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 inline-block text-left w-full max-w-md">
                <form className="space-y-4">
                    <div>
                        <label className="block text-sm font-bold text-navy-900 mb-1">Email Investor / VC</label>
                        <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-gold-400 outline-none" placeholder="partner@vc.firm" />
                    </div>
                    <button onClick={(e) => {e.preventDefault(); onContact();}} className="w-full bg-navy-900 text-white font-bold py-3 rounded-xl hover:bg-navy-800 transition-all">
                        Request Access to Data Room
                    </button>
                </form>
            </div>
        </div>
      </section>

    </div>
  );
};

export default InvestorPitch;