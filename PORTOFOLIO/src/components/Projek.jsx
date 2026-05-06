import React from 'react';
import { ExternalLink, Github, Folder } from 'lucide-react';

export default function Projek() {
  const projekList = [
    {
      nama: "DIP (Digital Innovation Project)",
      deskripsi: "Merancang solusi digital inovatif dengan fokus pada alur pengguna (user flow) yang logis dan desain visual yang bersih. Bertanggung jawab dalam memastikan navigasi aplikasi mudah dipahami oleh pengguna baru.",
      techStack: ["Figma", "UI/UX Design", "User Flow"],
      linkRepo: "#",
      linkDemo: "https://www.figma.com/design/sHIRdHChcoKKIS3YAeQLcz/DIP-KELOMPOK-7?node-id=0-1&p=f"
    },
    {
      nama: "PBF – Survey Kepuasan Mahasiswa",
      deskripsi: "Perancangan prototype aplikasi survey digital untuk mengukur kualitas layanan kampus. Menitikberatkan pada kemudahan pengisian data bagi mahasiswa melalui antarmuka yang menarik dan tidak membosankan.",
      techStack: ["Figma", "Prototyping", "UI Design"],
      linkRepo: "#",
      linkDemo: "https://www.figma.com/design/9UAd97kfwbWpREPuqSAhwm/PBF-SURVEY-KEPUASAN-MHS?node-id=0-1&p=f"
    }
  ];

  return (
    <section id="projek" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Projek <span className="text-gradient">Terbaru</span></h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto rounded-full"></div>
          <p className="text-slate-400 mt-6 leading-relaxed">
            Kumpulan proyek yang telah saya kembangkan selama perkuliahan maupun secara mandiri.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projekList.map((projek, index) => (
            <div key={index} className="glass p-8 rounded-2xl glass-hover flex flex-col h-full group relative overflow-hidden">
              {/* Decorative background glow */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary-500/10 rounded-full blur-3xl group-hover:bg-primary-500/20 transition-all duration-500"></div>
              
              <div className="flex justify-between items-center mb-6 relative z-10">
                <div className="text-primary-400">
                  <Folder size={40} strokeWidth={1.5} />
                </div>
                <div className="flex gap-4">
                  {projek.linkRepo !== "#" && (
                  <a href={projek.linkRepo} className="text-slate-400 hover:text-primary-400 transition-colors" title="Source Code">
                    <Github size={20} />
                  </a>
                  )}
                  {projek.linkDemo !== "#" && (
                  <a href={projek.linkDemo} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-primary-400 transition-colors" title="Lihat Desain / Demo">
                    <ExternalLink size={20} />
                  </a>
                  )}
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-4 relative z-10 group-hover:text-primary-400 transition-colors">
                {projek.nama}
              </h3>
              
              <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-grow relative z-10">
                {projek.deskripsi}
              </p>

              <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-300 font-medium relative z-10 mt-auto pt-4 border-t border-slate-700/50">
                {projek.techStack.map((tech, i) => (
                  <span key={i} className="flex items-center gap-1.5 before:content-[''] before:w-1.5 before:h-1.5 before:bg-primary-500 before:rounded-full">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <a href="#" className="inline-flex items-center gap-2 px-8 py-4 glass glass-hover text-white rounded-full font-medium transition-all group">
            Lihat Semua Projek di Github
            <ExternalLink size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
