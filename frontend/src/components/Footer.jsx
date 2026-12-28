import { personalInfo } from '../constants/data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="px-6 sm:px-10 md:px-14 py-8 border-t border-white/[0.04] text-center">
      <p className="text-[11px] text-[#7D756D]">
        &copy; {currentYear} {personalInfo.name}. All Rights Reserved.
      </p>
    </footer>
  );
}
