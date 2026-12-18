
import React, { useState, useRef, useEffect } from 'react';
import { Booking, ConsultationMessage } from '../types';
import { MOCK_CHAT_HISTORY, MOCK_LAWYERS } from '../constants';
import { summarizeConsultation } from '../services/geminiService';
import { 
  Send, Paperclip, Video, Mic, PhoneOff, MoreVertical, 
  ShieldCheck, FileText, X, Star, LogOut, Sparkles, Loader2, ClipboardCheck
} from 'lucide-react';
import Markdown from './Markdown';

interface ConsultationRoomProps {
  booking: Booking;
  onExit: () => void;
}

const ConsultationRoom: React.FC<ConsultationRoomProps> = ({ booking, onExit }) => {
  const [messages, setMessages] = useState<ConsultationMessage[]>(MOCK_CHAT_HISTORY);
  const [newMessage, setNewMessage] = useState('');
  const [isVideoActive, setIsVideoActive] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);
  
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const [hoverRating, setHoverRating] = useState(0);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const lawyer = MOCK_LAWYERS.find(l => l.name === booking.lawyerName) || MOCK_LAWYERS[0];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    const userMsg: ConsultationMessage = {
      id: Date.now().toString(),
      sender: 'client',
      text: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'text'
    };
    setMessages(prev => [...prev, userMsg]);
    setNewMessage('');
  };

  const handleFinishConsultation = async () => {
      setIsGeneratingSummary(true);
      setShowExitModal(true);
      const chatHistoryText = messages.map(m => `${m.sender}: ${m.text}`).join('\n');
      try {
          const summary = await summarizeConsultation(chatHistoryText);
          setAiSummary(summary);
      } catch (e) {
          setAiSummary("Maaf, gagal membuat ringkasan.");
      } finally {
          setIsGeneratingSummary(false);
      }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-50 flex flex-col h-screen font-sans">
      <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm shrink-0">
        <div className="flex items-center gap-4">
            <button onClick={() => setShowExitModal(true)} className="p-2 hover:bg-slate-100 rounded-xl text-slate-400">
                <X size={24} />
            </button>
            <div className="flex items-center gap-3">
                <div className="relative">
                    <img src={lawyer.imageUrl} alt={lawyer.name} className="w-12 h-12 rounded-full object-cover border-2 border-gold-100" />
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full animate-pulse"></span>
                </div>
                <div>
                    <h3 className="font-bold text-navy-900 leading-tight">{lawyer.name}</h3>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                        <span className="text-green-600">Terhubung •</span>
                        <span>{booking.id}</span>
                    </div>
                </div>
            </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 flex flex-col bg-[#f0f4f8]">
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.sender === 'client' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] flex flex-col ${msg.sender === 'client' ? 'items-end' : 'items-start'}`}>
                            <div className={`px-5 py-3.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                                msg.sender === 'client' 
                                ? 'bg-navy-900 text-white rounded-tr-none' 
                                : 'bg-white text-slate-800 rounded-tl-none border border-slate-100'
                            }`}>
                                <Markdown content={msg.text} className={msg.sender === 'client' ? 'text-white prose-invert' : ''} />
                            </div>
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            <div className="bg-white p-4 border-t border-slate-100">
                <form onSubmit={handleSendMessage} className="flex gap-3 items-end max-w-5xl mx-auto">
                    <div className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3.5 focus-within:ring-2 focus-within:ring-gold-400/20 focus-within:border-gold-400 transition-all">
                        <input 
                            type="text" 
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            placeholder="Ketik pesan konsultasi hukum..."
                            className="w-full bg-transparent outline-none text-sm text-slate-700"
                        />
                    </div>
                    <button type="submit" disabled={!newMessage.trim()} className="p-3.5 bg-gold-500 text-white rounded-2xl hover:bg-gold-400">
                        <Send size={20} />
                    </button>
                </form>
            </div>
        </div>

        <div className="hidden lg:flex w-96 bg-white border-l border-slate-100 flex-col p-8 overflow-y-auto">
            <h4 className="font-bold text-navy-900 mb-6 flex items-center gap-2 text-lg uppercase tracking-tight">
                <FileText size={20} className="text-gold-500" /> Informasi Kasus
            </h4>
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 text-sm text-slate-600 mb-8 italic leading-relaxed">
                <Markdown content={booking.note || 'Tidak ada catatan kasus.'} />
            </div>
            
            <button 
                onClick={handleFinishConsultation}
                className="mt-10 w-full py-4 bg-red-50 text-red-600 font-bold rounded-2xl hover:bg-red-100 transition-all flex items-center justify-center gap-2 border border-red-100"
            >
                <LogOut size={18} /> Akhiri & Simpan Sesi
            </button>
        </div>
      </div>

      {showExitModal && (
          <div className="fixed inset-0 z-[70] bg-navy-900/60 backdrop-blur-md flex items-center justify-center p-4">
              <div className="bg-white rounded-[2rem] p-8 max-w-xl w-full shadow-2xl animate-fade-in-up max-h-[90vh] overflow-y-auto">
                  <div className="text-center mb-8">
                      <div className="w-16 h-16 bg-navy-900 rounded-2xl flex items-center justify-center mx-auto mb-4 text-gold-400">
                          <Sparkles size={32} />
                      </div>
                      <h3 className="text-2xl font-bold text-navy-900">Selesai Konsultasi?</h3>
                      <p className="text-slate-500 text-sm mt-1">AI kami telah merangkum poin penting untuk Anda.</p>
                  </div>
                  
                  <div className="mb-8 relative">
                      <div className="absolute top-0 right-4 -mt-3 bg-gold-500 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5 z-10">
                          <Sparkles size={10} /> LEGAL SUMMARY
                      </div>
                      <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 min-h-[150px] relative overflow-hidden">
                          {isGeneratingSummary ? (
                              <div className="flex flex-col items-center justify-center py-6 text-slate-400">
                                  <Loader2 size={32} className="animate-spin mb-3 text-gold-500" />
                                  <p className="text-sm font-medium">AI sedang menganalisis obrolan Anda...</p>
                              </div>
                          ) : aiSummary ? (
                              <Markdown content={aiSummary} />
                          ) : (
                              <p className="text-sm text-slate-400 text-center italic">Gagal memuat ringkasan otomatis.</p>
                          )}
                      </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                      <button onClick={() => setShowExitModal(false)} className="py-4 text-slate-500 font-bold hover:text-navy-900">Batal</button>
                      <button onClick={onExit} className="py-4 bg-navy-900 text-white font-bold rounded-2xl hover:bg-navy-800 shadow-xl">Keluar</button>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

export default ConsultationRoom;
