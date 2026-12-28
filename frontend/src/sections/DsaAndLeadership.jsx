import { motion } from 'framer-motion';
import { FiCode, FiExternalLink, FiAward, FiBookOpen } from 'react-icons/fi';
import {
  dsaProfile,
  leadershipInfo,
  educationInfo,
  personalInfo,
} from '../constants/data';

export default function DsaAndLeadership() {
  return (
    <section
      id="dsa"
      className="relative px-5 sm:px-10 md:px-12 lg:px-16 py-12 md:py-16 border-t border-white/[0.04]"
    >
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Problem Solving & DSA Dedicated Block */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="bg-[#1D1A18] border border-[#E2632A]/30 rounded-[4px] p-6 sm:p-8"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/[0.07]">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#E2632A]">
                Problem Solving &amp; Algorithms
              </span>
              <h2 className="text-xl sm:text-2xl font-semibold text-[#F5F3F0] mt-1">
                Data Structures &amp; Competitive Programming
              </h2>
              <p className="text-xs text-[#9E968E] mt-1">{dsaProfile.note}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="px-4 py-2 bg-[#141110] border border-[#E2632A]/30 rounded-[4px]">
                <span className="block text-[10px] uppercase tracking-wider text-[#9E968E]">
                  Primary Language
                </span>
                <span className="text-sm font-semibold text-[#F5F3F0]">
                  {dsaProfile.primaryLanguage}
                </span>
              </div>
              <div className="px-4 py-2 bg-[#141110] border border-[#E2632A]/30 rounded-[4px]">
                <span className="block text-[10px] uppercase tracking-wider text-[#9E968E]">
                  LeetCode Solved
                </span>
                <span className="text-sm font-semibold text-[#E2632A]">
                  {dsaProfile.problemsSolved}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-6">
            <p className="text-xs font-medium text-[#D6CFC8] mb-3">Core Topics Practiced</p>
            <div className="flex flex-wrap gap-2">
              {dsaProfile.topics.map((topic) => (
                <span
                  key={topic}
                  className="px-3 py-1 text-xs bg-[#141110] border border-white/[0.07] text-[#B5AEA7] rounded-[3px]"
                >
                  {topic}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={personalInfo.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#E2632A] hover:bg-[#EF733B] text-white text-xs font-medium rounded-[4px] transition-colors"
              >
                <FiCode size={13} />
                LeetCode Profile
                <FiExternalLink size={12} />
              </a>
              <a
                href={personalInfo.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#E2632A]/35 text-[#F5F3F0] hover:border-[#E2632A] hover:text-[#E2632A] text-xs font-medium rounded-[4px] transition-colors"
              >
                GitHub Solutions
                <FiExternalLink size={12} />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Leadership & Education Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Leadership & Community */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="bg-[#1D1A18] border border-[#E2632A]/30 rounded-[4px] p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 text-[#E2632A] text-xs font-semibold uppercase tracking-wider mb-2">
                <FiAward size={14} />
                <span>Leadership &amp; Community</span>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-[#F5F3F0]">
                {leadershipInfo.role}
              </h3>
              <p className="text-xs text-[#E2632A] mt-0.5">{leadershipInfo.organization}</p>
              <p className="text-xs sm:text-[13px] text-[#9E968E] leading-relaxed mt-3">
                {leadershipInfo.description}
              </p>

              <ul className="mt-4 space-y-2">
                {leadershipInfo.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs text-[#B5AEA7]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E2632A] mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 pt-4 border-t border-white/[0.06] text-[11px] text-[#9E968E]">
              Community Initiative:{' '}
              <span className="text-[#F5F3F0] font-medium">{leadershipInfo.community}</span>
            </div>
          </motion.div>

          {/* Education & GATE 2027 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="bg-[#1D1A18] border border-[#E2632A]/30 rounded-[4px] p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 text-[#E2632A] text-xs font-semibold uppercase tracking-wider mb-2">
                <FiBookOpen size={14} />
                <span>Education &amp; Academic Focus</span>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-[#F5F3F0]">
                {educationInfo.degree}
              </h3>
              <p className="text-xs text-[#D6CFC8] mt-0.5">
                {educationInfo.university} ·{' '}
                <span className="text-[#E2632A]">{educationInfo.status}</span>
              </p>

              {/* Historical academic metrics */}
              <div className="grid grid-cols-3 gap-2.5 mt-4">
                {educationInfo.historicalMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="p-3 bg-[#141110] border border-white/[0.06] rounded-[4px]"
                  >
                    <span className="block text-base font-bold text-[#F5F3F0]">
                      {metric.value}
                    </span>
                    <span className="block text-[10px] text-[#9E968E] mt-0.5">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5">
                <p className="text-xs font-medium text-[#D6CFC8] mb-2">
                  {educationInfo.gatePrep.target}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {educationInfo.gatePrep.subjects.map((sub) => (
                    <span
                      key={sub}
                      className="px-2.5 py-1 text-[11px] bg-[#141110] border border-[#E2632A]/25 text-[#B5AEA7] rounded-[3px]"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-white/[0.06] text-[11px] text-[#9E968E]">
              Target Roles:{' '}
              <span className="text-[#F5F3F0]">
                {personalInfo.targetRoles.join(' · ')}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
