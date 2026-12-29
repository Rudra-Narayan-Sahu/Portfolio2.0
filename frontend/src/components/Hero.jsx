import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiYoutube, FiCode } from 'react-icons/fi';
import heroDevImg from '../assets/hero-3d-dev.jpg';
import { personalInfo } from '../constants/data';

export default function Hero() {
  const socialIcons = [
    { icon: FiGithub, href: personalInfo.links.github, label: 'GitHub' },
    { icon: FiLinkedin, href: personalInfo.links.linkedin, label: 'LinkedIn' },
    { icon: FiCode, href: personalInfo.links.leetcode, label: 'LeetCode' },
    { icon: FiYoutube, href: personalInfo.links.youtube, label: 'YouTube' },
  ];

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative flex-1 px-6 sm:px-10 md:px-12 pb-6 sm:pb-8 flex items-center min-h-0"
    >
      <div className="w-full h-full grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center">
        {/* Left Vertical Social Rail + Vertical "< scroll down" (exact match to reference) */}
        <div className="hidden md:flex md:col-span-1 flex-col items-center justify-between h-full py-6">
          <div />

          {/* Centered vertical social icons */}
          <div className="flex flex-col items-center gap-5">
            {socialIcons.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  title={item.label}
                  className="text-[#F5F3F0] hover:text-[#E2632A] transition-colors"
                >
                  <Icon size={15} />
                </a>
              );
            })}
          </div>

          {/* Bottom-left vertical "< scroll down" */}
          <button
            type="button"
            onClick={() => scrollTo('about')}
            className="flex flex-col items-center gap-1.5 text-[10px] tracking-wider text-[#B5AEA7] hover:text-[#E2632A] transition-colors cursor-pointer"
          >
            <span style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
              scroll down
            </span>
            <span className="text-xs leading-none -rotate-90 text-[#F5F3F0]">&lt;</span>
          </button>
        </div>

        {/* Center-Left Hero Copy (exact layout from reference) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-7 space-y-4 md:pl-2"
        >
          <div className="flex items-center gap-3 text-xs sm:text-[13px] font-medium tracking-wide text-[#D6CFC8]">
            <span className="w-4 h-[1.5px] bg-[#9E968E]" />
            <span>Hello</span>
          </div>

          <h1 className="font-display text-[1.75rem] sm:text-3xl lg:text-[2.3rem] xl:text-[2.65rem] leading-[1.15] tracking-tight text-[#F5F3F0]">
            <span className="font-light text-[#E7E1DA]">I&apos;m </span>
            <span className="font-bold">Rudra Narayan Sahu</span>
          </h1>

          <p className="text-xs sm:text-[14.5px] text-[#A69F97] max-w-md leading-relaxed">
            {personalInfo.heroSubtitle}
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => scrollTo('about')}
              className="px-6 py-2.5 rounded-[5px] bg-[#E2632A] hover:bg-[#EF733B] active:scale-[0.98] text-white text-xs sm:text-[13px] font-medium transition-all duration-300 cursor-pointer shadow-lg shadow-[#E2632A]/20 hover:shadow-[#E2632A]/35"
            >
              Learn more
            </button>
          </div>

          {/* Mobile social icons row */}
          <div className="flex md:hidden items-center gap-5 pt-2">
            {socialIcons.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="text-[#B5AEA7] hover:text-[#E2632A] transition-colors"
                >
                  <Icon size={17} />
                </a>
              );
            })}
          </div>
        </motion.div>

        {/* Right 3D Developer Illustration (sized dynamically to fit 100dvh) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-4 flex justify-center md:justify-end items-center"
        >
          <div className="relative w-full max-w-[260px] sm:max-w-[320px] md:max-w-[390px] lg:max-w-[440px]">
            <img
              src={heroDevImg}
              alt="3D illustration of Rudra Narayan Sahu coding on a laptop with orange headphones"
              width={1024}
              height={1024}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="w-full h-auto max-h-[42dvh] md:max-h-[60dvh] object-contain mx-auto select-none pointer-events-none"
              style={{
                maskImage:
                  'radial-gradient(ellipse 74% 74% at 50% 50%, #000 58%, transparent 100%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 74% 74% at 50% 50%, #000 58%, transparent 100%)',
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
