import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Pendidikan from './components/Pendidikan';
import Pengalaman from './components/Pengalaman';
import Projek from './components/Projek';

function App() {
  return (
    <div className="min-h-screen bg-[#0a0f1c] relative overflow-hidden">
      {/* Background Ornaments */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-600/20 blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/20 blur-[120px] pointer-events-none"></div>

      {/* Navigation (Simple Static Nav) */}
      <nav className="fixed w-full top-0 z-50 glass border-b-0 border-white/5 py-4">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <a href="#" className="text-xl font-bold text-white tracking-tighter">
            Holauna<span className="text-primary-500">.</span>
          </a>
          <div className="hidden md:flex space-x-8 text-sm font-medium text-slate-300">
            <a href="#about" className="hover:text-primary-400 transition-colors">Profil</a>
            <a href="#pendidikan" className="hover:text-primary-400 transition-colors">Pendidikan</a>
            <a href="#pengalaman" className="hover:text-primary-400 transition-colors">Keahlian</a>
            <a href="#projek" className="hover:text-primary-400 transition-colors">Projek</a>
          </div>
        </div>
      </nav>

      <main className="relative z-10 pt-20">
        <Hero />
        <About />
        <Pendidikan />
        <Pengalaman />
        <Projek />
      </main>
      
      <footer className="py-8 text-center border-t border-white/5 mt-20">
        <div className="container mx-auto px-6">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} Holauna Ibra Maulyku. Dibuat dengan React & TailwindCSS.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
