import React from 'react';
import { PenTool, Users, Layout } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Tentang <span className="text-gradient">Saya</span></h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto rounded-full mb-8"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="glass p-8 md:p-10 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/10 rounded-bl-full transition-all duration-500 group-hover:bg-primary-500/20 group-hover:w-40 group-hover:h-40"></div>
            <div className="space-y-6 text-slate-300 leading-relaxed relative z-10">
              <p>
                Halo, saya <strong className="text-white">Holauna Ibra Maulyku</strong>. Saya adalah mahasiswa aktif Teknik Informatika di <strong className="text-white">Politeknik Negeri Cilacap</strong> dengan latar belakang pendidikan menengah kejuruan (SMK) di bidang teknologi.
              </p>
              <p>
                Saya memiliki minat besar dalam <strong className="text-white">UI/UX Design</strong>, pengembangan antarmuka pengguna, dan solusi digital.
              </p>
              <p>
                Saya terbiasa bekerja dalam tim untuk mentransformasikan kebutuhan pengguna menjadi desain aplikasi yang fungsional dan intuitif.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass p-6 rounded-2xl flex items-start gap-4 glass-hover">
              <div className="p-4 bg-primary-500/10 rounded-xl text-primary-400">
                <PenTool size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">UI/UX Design</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Terampil dalam Wireframing, High-Fidelity Prototyping, dan merancang User Flow yang logis dan intuitif.
                </p>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl flex items-start gap-4 glass-hover">
              <div className="p-4 bg-blue-500/10 rounded-xl text-blue-400">
                <Users size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">User Research</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Mampu menganalisis kebutuhan pengguna secara mendalam dan mentransformasikannya ke dalam bentuk desain.
                </p>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl flex items-start gap-4 glass-hover">
              <div className="p-4 bg-purple-500/10 rounded-xl text-purple-400">
                <Layout size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Visual Design</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Pemahaman yang baik tentang tata letak (layout), tipografi, dan pemilihan warna yang estetis dan fungsional.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
