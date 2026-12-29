import { motion } from 'framer-motion';
import profileImg from '../assets/profile.png';
import { aboutContent, personalInfo } from '../constants/data';
import { IsometricCube } from '../components/ThemeDecor';

export default function About() {
  return (
    <section
      id="about"
      className="relative px-5 sm:px-10 md:px-12 lg:px-16 py-14 md:py-18 border-t border-white/[0.04]"
    >
      {/* Floating small orange cubes matching img-1 About section */}
      <IsometricCube
        size={34}
        variant="orange"
        rotate={-14}
        className="hidden sm:block absolute top-14 left-6 md:left-12 pointer-events-none opacity-90"
      />
      <IsometricCube
        size={46}
        variant="orange"
        rotate={12}
        className="hidden md:block absolute bottom-10 right-8 lg:right-14 pointer-events-none"
      />
      <IsometricCube
        size={26}
        variant="dark"
        rotate={-18}
        className="hidden md:block absolute bottom-4 right-20 pointer-events-none opacity-80"
      />

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left: Crisp B&W Monochrome Portrait (matching img-1) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-5 flex justify-center"
        >
          <div className="relative w-full max-w-[265px] aspect-[4/4.3] bg-[#E5E3DF] overflow-hidden shadow-2xl border border-white/10 rounded-[2px]">
            <img
              src={profileImg}
              alt={`${personalInfo.name} — B.Tech CSE (AI & ML) undergraduate at GIET University`}
              width={400}
              height={460}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-top grayscale contrast-[1.08]"
            />
          </div>
        </motion.div>

        {/* Right: About Content (matching img-1 typography & orange inline highlight) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-7 space-y-5"
        >
          <p className="font-display text-sm sm:text-base font-medium text-[#F5F3F0] tracking-normal">About me</p>

          <h2 className="font-display text-2xl sm:text-[1.9rem] font-semibold leading-[1.25] text-[#F5F3F0]">
            {aboutContent.headingHighlightBefore}{' '}
            <span className="text-[#E2632A]">{aboutContent.headingHighlightAccent}</span>{' '}
            {aboutContent.headingHighlightAfter}
          </h2>

          <div className="space-y-3 text-[13px] sm:text-[13.5px] leading-[1.7] text-[#A69F97]">
            {aboutContent.paragraphs.map((para, index) => (
              <p key={index}>{para}</p>
            ))}
          </div>

          {/* Factual Quick Metadata Strip */}
          <div className="pt-2 flex flex-wrap gap-2.5">
            <span className="px-3 py-1.5 text-[11px] font-medium bg-[#141110] border border-[#E2632A]/30 text-[#D6CFC8]">
              {personalInfo.university}
            </span>
            <span className="px-3 py-1.5 text-[11px] font-medium bg-[#141110] border border-[#E2632A]/30 text-[#D6CFC8]">
              {personalInfo.academicStatus}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
