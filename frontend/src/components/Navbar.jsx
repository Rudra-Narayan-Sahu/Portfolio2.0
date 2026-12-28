import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMenu, FiX, FiGithub, FiLinkedin, FiYoutube, FiMail, FiCode } from 'react-icons/fi';
import { navLinks, personalInfo } from '../constants/data';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigate = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className="relative z-30 flex items-center justify-between px-6 sm:px-10 md:px-12 pt-5 sm:pt-7 pb-2">
        {/* Left Hamburger Icon (exact match to reference UI) */}
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open navigation menu"
          className="p-1.5 -ml-1.5 text-[#F5F3F0] hover:text-[#E2632A] transition-colors cursor-pointer"
        >
          <FiMenu size={20} />
        </button>

        {/* Centered Two-Tone Brand Mark (exact BlackOrange split style) */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavigate('hero');
          }}
          className="text-lg sm:text-[19px] tracking-tight select-none"
        >
          <span className="font-extrabold text-[#F5F3F0]">Rudra Narayan </span>
          <span className="font-normal text-[#E2632A]">Sahu</span>
        </a>

        {/* Right balanced spacer so brand stays dead-center */}
        <div className="w-7" aria-hidden="true" />
      </header>

      {/* Slide-out Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-0 left-0 bottom-0 z-50 w-80 max-w-[85vw] bg-[#181514] border-r border-[#E2632A]/30 p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-10">
                  <span className="text-xl tracking-tight">
                    <span className="font-extrabold text-[#F5F3F0]">{personalInfo.brandFirst}</span>
                    <span className="font-normal text-[#E2632A]">{personalInfo.brandSecond}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-2 text-[#9E968E] hover:text-white transition-colors cursor-pointer"
                  >
                    <FiX size={22} />
                  </button>
                </div>

                <nav className="space-y-1.5">
                  {navLinks.map((item, idx) => (
                    <button
                      key={item.to}
                      type="button"
                      onClick={() => handleNavigate(item.to)}
                      className="w-full flex items-center gap-3 px-3 py-3 rounded text-left text-sm font-medium text-[#B5AEA7] hover:text-white hover:bg-[#E2632A]/12 transition-colors cursor-pointer group"
                    >
                      <span className="text-[11px] font-mono text-[#E2632A]/80 group-hover:text-[#E2632A]">
                        0{idx + 1}
                      </span>
                      <span>{item.name}</span>
                    </button>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-white/10 space-y-4">
                <p className="text-xs text-[#9E968E] leading-relaxed">
                  {personalInfo.degree}
                  <span className="block text-[#F5F3F0]/80 mt-0.5">{personalInfo.university}</span>
                </p>
                <div className="flex items-center gap-4 text-[#B5AEA7]">
                  <a
                    href={personalInfo.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="hover:text-[#E2632A] transition-colors"
                  >
                    <FiGithub size={18} />
                  </a>
                  <a
                    href={personalInfo.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="hover:text-[#E2632A] transition-colors"
                  >
                    <FiLinkedin size={18} />
                  </a>
                  <a
                    href={personalInfo.links.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LeetCode"
                    className="hover:text-[#E2632A] transition-colors"
                  >
                    <FiCode size={18} />
                  </a>
                  <a
                    href={personalInfo.links.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="hover:text-[#E2632A] transition-colors"
                  >
                    <FiYoutube size={18} />
                  </a>
                  <a
                    href={personalInfo.links.email}
                    aria-label="Email"
                    className="hover:text-[#E2632A] transition-colors"
                  >
                    <FiMail size={18} />
                  </a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
