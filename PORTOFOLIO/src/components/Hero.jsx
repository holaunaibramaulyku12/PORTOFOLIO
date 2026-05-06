import React from 'react';
import { ArrowRight, Instagram, Phone, Mail, MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="min-h-[90vh] flex items-center justify-center pt-20 pb-10">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 relative z-10">
          <div className="space-y-4">
            <h2 className="text-primary-400 font-medium tracking-wider uppercase text-sm">
              Mahasiswa Teknik Informatika
            </h2>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight tracking-tighter">
              Hi, saya <br />
              <span className="text-gradient">Holauna Ibra <br className="hidden md:block" />Maulyku</span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl max-w-lg leading-relaxed">
              Mahasiswa aktif Teknik Informatika di Politeknik Negeri Cilacap. Memiliki minat besar dalam UI/UX Design, pengembangan antarmuka pengguna, dan solusi digital.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <a href="#projek" className="px-8 py-4 bg-primary-600 hover:bg-primary-500 text-white rounded-full font-medium transition-all duration-300 flex items-center gap-2 shadow-lg shadow-primary-500/25">
              Lihat Projek <ArrowRight size={18} />
            </a>
            <a href="#about" className="px-8 py-4 glass glass-hover text-white rounded-full font-medium">
              Tentang Saya
            </a>
          </div>

          <div className="flex flex-col gap-4 pt-6">
            <div className="flex gap-6 text-slate-400">
              <a href="mailto:holaunaibramaulyku12@gmail.com" title="Email: holaunaibramaulyku12@gmail.com" className="hover:text-primary-400 transition-colors"><Mail size={24} /></a>
              <a href="https://wa.me/628987421122" title="No. HP: 08987421122" target="_blank" rel="noreferrer" className="hover:text-primary-400 transition-colors"><Phone size={24} /></a>
              <a href="https://instagram.com/holaunaim" title="Instagram: @holaunaim" target="_blank" rel="noreferrer" className="hover:text-primary-400 transition-colors"><Instagram size={24} /></a>
            </div>
            <div className="flex items-center gap-3 text-slate-400 text-sm">
              <MapPin size={20} className="text-primary-500 shrink-0" />
              <span>Jalan Baruna Tengah 4 Rt 4 RW 14 No 52, Cilacap, Jawa Tengah</span>
            </div>
          </div>
        </div>
        
        <div className="relative flex justify-center mt-10 md:mt-0">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary-500/20 to-blue-500/20 rounded-full blur-3xl"></div>
          {/* Menggunakan placeholder gradient karena tidak ada foto asli, namun memberi kesan premium */}
          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full p-2 bg-gradient-to-tr from-slate-800 to-slate-700 border border-slate-600/50 shadow-2xl flex items-center justify-center overflow-hidden">
            <img src="/holauna.jpeg" alt="Holauna Ibra Maulyku" className="w-full h-full object-cover rounded-full" />
            
            {/* Dekorasi floating elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 glass rounded-2xl flex items-center justify-center animate-[bounce_3s_ease-in-out_infinite]">
              <span className="text-primary-400 font-bold">&lt;/&gt;</span>
            </div>
            <div className="absolute -bottom-6 -left-4 w-20 h-20 glass rounded-full flex items-center justify-center animate-[bounce_4s_ease-in-out_infinite]">
              <span className="text-blue-400 font-bold">DB</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
