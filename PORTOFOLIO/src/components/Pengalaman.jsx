import React from 'react';
import { PenTool, Users, MonitorSmartphone } from 'lucide-react';

export default function Pengalaman() {
  const pengalamanList = [
    {
      judul: "Hard Skills (UI/UX & Web)",
      tipe: "Keahlian Teknis",
      ikon: <PenTool size={32} />,
      deskripsi: "Menguasai Wireframing, High-Fidelity Prototyping, User Flow, User Research, dan Visual Design. Memiliki pemahaman dasar pemrograman HTML & CSS untuk mengimplementasikan desain ke kode.",
      skills: ["UI/UX Design", "User Research", "Visual Design", "HTML & CSS"]
    },
    {
      judul: "Soft Skills",
      tipe: "Keterampilan Interpersonal",
      ikon: <Users size={32} />,
      deskripsi: "Terbiasa dalam kolaborasi tim, mampu mencari solusi kreatif (problem solving), mengkomunikasikan ide secara visual, dan disiplin dalam manajemen waktu.",
      skills: ["Kolaborasi Tim", "Problem Solving", "Komunikasi Visual", "Manajemen Waktu"]
    },
    {
      judul: "Tools & Teknologi",
      tipe: "Perangkat Utama",
      ikon: <MonitorSmartphone size={32} />,
      deskripsi: "Berpengalaman menggunakan berbagai alat desain dan pengembangan seperti Figma (utama), Canva, Visual Studio Code, serta Google Workspace di ekosistem Windows dan Linux.",
      skills: ["Figma", "Canva", "VS Code", "Windows/Linux"]
    }
  ];

  return (
    <section id="pengalaman" className="py-24 relative bg-slate-800/20">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Keahlian & <span className="text-gradient">Tools</span></h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto rounded-full"></div>
          <p className="text-slate-400 mt-6 leading-relaxed">
            Berikut adalah berbagai keahlian dan alat yang saya kuasai dan gunakan dalam pengembangan antarmuka dan solusi digital.
          </p>
        </div>

        <div className="flex flex-col gap-6 max-w-4xl mx-auto">
          {pengalamanList.map((item, index) => (
            <div key={index} className="glass p-8 rounded-2xl glass-hover group flex flex-col md:flex-row gap-8 items-start border-l-4 border-l-transparent hover:border-l-primary-500 transition-all duration-300">
              <div className="w-16 h-16 shrink-0 bg-slate-800 rounded-2xl flex items-center justify-center text-primary-400 group-hover:scale-110 group-hover:bg-primary-500 group-hover:text-white transition-all duration-300">
                {item.ikon}
              </div>
              
              <div className="flex-grow">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                  <h3 className="text-2xl font-bold text-white">{item.judul}</h3>
                  <span className="text-primary-400 text-sm font-medium px-3 py-1 bg-primary-500/10 rounded-full w-fit">{item.tipe}</span>
                </div>
                
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {item.deskripsi}
                </p>

                <div className="flex flex-wrap gap-2">
                  {item.skills.map((skill, i) => (
                    <span key={i} className="text-xs font-medium px-3 py-1 bg-slate-800 text-slate-300 rounded-full border border-slate-700">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
