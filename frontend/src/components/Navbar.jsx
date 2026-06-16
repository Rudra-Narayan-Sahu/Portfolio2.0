import { useEffect, useState } from "react";
import { Link } from "react-scroll";
import { Menu, X, Download, Home, User, Code, FolderOpen, Briefcase, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { name: "Home", to: "hero", icon: Home },
  { name: "About", to: "about", icon: User },
  { name: "Skills", to: "skills", icon: Code },
  { name: "Projects", to: "projects", icon: FolderOpen },
  { name: "Experience", to: "experience", icon: Briefcase },
  { name: "Contact", to: "contact", icon: Mail },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [open]);

  return (
    <>
      {/* Mobile menu button */}
      <motion.button
        className="fixed top-4 left-4 z-50 md:hidden w-11 h-11 rounded-full bg-[#111715]/90 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white"
        onClick={() => setOpen(!open)}
        whileTap={{ scale: 0.9 }}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </motion.button>

      {/* Desktop sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 h-full z-40 flex-col items-center py-8 px-3 bg-[#0B0F0D]/60 backdrop-blur-xl border-r border-white/5">
        {/* Brand */}
        <Link to="hero" smooth duration={500} className="mb-10 cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-white text-[#0B0F0D] flex items-center justify-center font-bold text-sm">
            RS
          </div>
        </Link>

        {/* Nav links */}
        <div className="flex flex-col items-center gap-6 flex-1">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              smooth
              duration={500}
              spy
              offset={-80}
              className="group relative flex items-center justify-center w-10 h-10 rounded-xl text-[#B8C1BC] hover:text-white hover:bg-white/5 transition-all duration-300 cursor-pointer"
              activeClass="!text-white !bg-white/10"
            >
              <item.icon size={20} />
              <span className="absolute left-14 px-3 py-1.5 rounded-lg bg-[#1A1F1C] border border-white/10 text-xs text-white whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                {item.name}
              </span>
            </Link>
          ))}
        </div>

        {/* Resume */}
        <a
          href="/resume.pdf"
          download
          className="w-10 h-10 rounded-xl bg-white text-[#0B0F0D] flex items-center justify-center hover:scale-105 transition"
        >
          <Download size={18} />
        </a>
      </aside>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 h-full w-64 bg-[#0B0F0D] border-r border-white/10 flex flex-col py-8 px-5"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Brand */}
              <div className="text-xl font-bold mb-10">
                Rudra<span className="text-white">.</span>
              </div>

              {/* Nav links */}
              <div className="flex flex-col gap-2 flex-1">
                {navItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    smooth
                    duration={500}
                    spy
                    offset={-80}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-[#B8C1BC] hover:text-white hover:bg-white/5 transition-all duration-300 cursor-pointer"
                    activeClass="!text-white !bg-white/10"
                  >
                    <item.icon size={18} />
                    <span className="text-sm font-medium">{item.name}</span>
                  </Link>
                ))}
              </div>

              {/* Resume */}
              <a
                href="/resume.pdf"
                download
                className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-white text-[#0B0F0D] font-medium text-sm hover:scale-105 transition"
              >
                <Download size={16} />
                Resume
              </a>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
