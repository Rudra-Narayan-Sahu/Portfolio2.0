import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import DsaAndLeadership from './sections/DsaAndLeadership';
import EditorialAndContent from './sections/EditorialAndContent';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import { CoolSunglassesBadge, IsometricCube } from './components/ThemeDecor';

function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#181514] text-[#F5F3F0]">
      <main id="main-content">
        {/* FIRST SCREEN: 100% Fit-to-Screen Hero Frame matching the exact BlackOrange reference */}
        <div className="h-[100dvh] min-h-[560px] w-full flex items-center justify-center p-4 sm:p-8 md:p-10 lg:p-12">
          <div className="relative w-full max-w-[1180px] h-full orange-hero-shell shadow-[0_30px_90px_rgba(0,0,0,0.75)] flex flex-col">
            {/* Top-right orange 3D cube overlapping top border */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:block absolute -top-5 right-8 md:right-12 z-30 pointer-events-none"
            >
              <IsometricCube size={70} variant="orange" rotate={-12} />
            </motion.div>

            {/* Faint dark 3D cube inside upper-right area */}
            <IsometricCube
              size={38}
              variant="dark"
              rotate={18}
              className="hidden md:block absolute top-24 right-[36%] z-10 opacity-70 pointer-events-none"
            />

            {/* Cool 3D sunglasses sphere overlapping right edge */}
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden lg:block absolute top-[26%] -right-6 z-30 pointer-events-none"
            >
              <CoolSunglassesBadge size={52} />
            </motion.div>

            {/* Bottom-left orange 3D cubes overlapping bottom border */}
            <IsometricCube
              size={62}
              variant="orange"
              rotate={14}
              className="hidden sm:block absolute -bottom-7 left-10 md:left-24 z-30 pointer-events-none"
            />
            <IsometricCube
              size={38}
              variant="orange"
              rotate={-20}
              className="hidden sm:block absolute -bottom-10 left-32 md:left-48 z-30 pointer-events-none"
            />

            <Navbar />
            <Hero />
          </div>
        </div>

        {/* SCROLLABLE PORTFOLIO CONTENT: Framed consistently in the BlackOrange theme */}
        <div className="pt-8 sm:pt-12 pb-8 sm:pb-12 px-4 sm:px-8 md:px-10 lg:px-12">
          <div className="relative max-w-[1180px] mx-auto orange-frame-shell shadow-[0_30px_90px_rgba(0,0,0,0.75)]">
            <About />
            <Projects />
            <Skills />
            <DsaAndLeadership />
            <EditorialAndContent />
            <Contact />
            <Footer />

            {/* Bottom-right floating 3D cubes */}
            <IsometricCube
              size={44}
              variant="orange"
              rotate={15}
              className="hidden sm:block absolute -bottom-5 right-20 z-30 pointer-events-none"
            />
            <IsometricCube
              size={60}
              variant="dark"
              rotate={-12}
              className="hidden sm:block absolute -bottom-7 right-5 z-30 pointer-events-none"
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
