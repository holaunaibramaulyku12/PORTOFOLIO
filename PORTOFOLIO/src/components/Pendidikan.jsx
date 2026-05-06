import React from 'react';
import { GraduationCap, Calendar, CheckCircle2 } from 'lucide-react';

export default function Pendidikan() {
  const pendidikanList = [
    {
      institusi: "Politeknik Negeri Cilacap",
      periode: "2024 - Sekarang",
      deskripsi: "Mahasiswa Teknik Informatika.",
      status: "Aktif"
    },
    {
      institusi: "SMKN 1 Cilacap",
      periode: "2021 - 2024",
      deskripsi: "Pendidikan Menengah Kejuruan (SMK) di bidang teknologi.",
      status: "Lulus"
    },
    {
      institusi: "SMPN 2 Cilacap",
      periode: "2018 - 2021",
      deskripsi: "Pendidikan Menengah Pertama.",
      status: "Lulus"
    },
    {
      institusi: "SDN Gumilir 04",
      periode: "2012 - 2018",
      deskripsi: "Pendidikan Dasar.",
      status: "Lulus"
    }
  ];

  return (
    <section id="pendidikan" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Riwayat <span className="text-gradient">Pendidikan</span></h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Garis vertikal timeline */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-slate-800 rounded-full"></div>
          
          <div className="space-y-12">
            {pendidikanList.map((item, index) => (
              <div key={index} className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Dot Timeline */}
                <div className="absolute left-[-8px] md:left-1/2 md:transform md:-translate-x-1/2 w-5 h-5 bg-primary-500 rounded-full border-4 border-[#0a0f1c] z-10 shadow-[0_0_15px_rgba(14,165,233,0.5)]"></div>
                
                {/* Content Box */}
                <div className={`w-full md:w-1/2 pl-8 md:pl-0 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12 text-left md:text-right'}`}>
                  <div className="glass p-8 rounded-2xl glass-hover relative group">
                    <div className={`absolute top-0 w-full h-1 bg-gradient-to-r from-primary-500 to-blue-500 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                    
                    <div className={`flex items-center gap-3 mb-4 ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}>
                      <GraduationCap className="text-primary-400" size={28} />
                      <h3 className="text-xl md:text-2xl font-bold text-white">{item.institusi}</h3>
                    </div>
                    
                    <div className={`flex items-center gap-2 mb-4 text-sm font-medium text-primary-400 bg-primary-500/10 w-fit px-4 py-1.5 rounded-full ${index % 2 === 0 ? '' : 'md:ml-auto'}`}>
                      <Calendar size={14} />
                      {item.periode}
                    </div>
                    
                    <p className="text-slate-400 leading-relaxed mb-4">
                      {item.deskripsi}
                    </p>
                    
                    <div className={`flex items-center gap-2 text-sm text-emerald-400 ${index % 2 === 0 ? '' : 'md:justify-end'}`}>
                      <CheckCircle2 size={16} />
                      <span>{item.status}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
