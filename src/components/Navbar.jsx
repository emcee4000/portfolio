import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Main Navbar */}
        <div className="h-16 px-5 md:px-6 flex items-center justify-between rounded-2xl bg-cyan-950/75 backdrop-blur-xl border border-slate-700/60 shadow-2xl shadow-black/20">

          {/* Logo */}
          <a
            href="#home"
            onClick={closeMenu}
            className="flex items-center gap-3 group"
          >
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/20 group-hover:scale-105 transition">
              T
            </div>

            <div className="hidden sm:block">
              <p className="text-white font-bold leading-none">
                Tahmid<span className="text-cyan-400">.</span>
              </p>
              <p className="text-[10px] text-slate-500 mt-1 tracking-widest uppercase">
                LEARNER

              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">

            <a
              href="#home"
              className="px-3 py-2 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-slate-800/70 transition"
            >
              Home
            </a>

            <a
              href="#about"
              className="px-3 py-2 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-slate-800/70 transition"
            >
              About
            </a>

            <a
              href="#experience"
              className="px-3 py-2 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-slate-800/70 transition"
            >
              Experience
            </a>

            <a
              href="#education"
              className="px-3 py-2 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-slate-800/70 transition"
            >
              Education
            </a>

            <a
              href="#skills"
              className="px-3 py-2 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-slate-800/70 transition"
            >
              Skills
            </a>

            <a
              href="#projects"
              className="px-3 py-2 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-slate-800/70 transition"
            >
              Projects
            </a>

            <a
              href="#contact"
              className="px-3 py-2 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-slate-800/70 transition"
            >
              Contact
            </a>

          </div>

          {/* Resume + Mobile Button */}
          <div className="flex items-center gap-3">

            <a
  href="/Tahmid_Karim_CV.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-slate-950 text-sm font-semibold hover:scale-[1.02] transition shadow-lg shadow-cyan-500/20"
>
  Resume
  <span>↗</span>
</a>

            {/* Mobile Menu */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden w-10 h-10 rounded-xl border border-slate-700 bg-slate-900/80 text-white flex items-center justify-center hover:border-cyan-400 transition"
              aria-label="Toggle menu"
            >
              {menuOpen ? "✕" : "☰"}
            </button>

          </div>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="md:hidden mt-2 p-4 rounded-2xl bg-slate-950/95 backdrop-blur-xl border border-slate-700/60 shadow-2xl">

            <div className="flex flex-col gap-1">

              <a
                href="#home"
                onClick={closeMenu}
                className="px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition"
              >
                Home
              </a>

              <a
                href="#about"
                onClick={closeMenu}
                className="px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition"
              >
                About
              </a>

              <a
                href="#experience"
                onClick={closeMenu}
                className="px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition"
              >
                Experience
              </a>

              <a
                href="#education"
                onClick={closeMenu}
                className="px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition"
              >
                Education
              </a>

              <a
                href="#skills"
                onClick={closeMenu}
                className="px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition"
              >
                Skills
              </a>

              <a
                href="#projects"
                onClick={closeMenu}
                className="px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition"
              >
                Projects
              </a>

              <a
  href="/Tahmid_Karim_CV.pdf"
  target="_blank"
  rel="noopener noreferrer"
  onClick={closeMenu}
  className="mt-2 px-4 py-3 rounded-xl bg-emerald-500 text-center font-semibold text-white"
>
  Resume ↗
</a>

            </div>
          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;