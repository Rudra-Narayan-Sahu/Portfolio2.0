import { motion } from 'framer-motion';
import { FiArrowUpRight, FiYoutube } from 'react-icons/fi';
import { editorialCards } from '../constants/data';

export default function EditorialAndContent() {
  return (
    <section
      id="editorial"
      className="relative px-5 sm:px-10 md:px-12 lg:px-16 py-12 md:py-16 border-t border-white/[0.04]"
    >
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h2 className="text-xl sm:text-2xl font-semibold text-[#F5F3F0]">
            Content Creation
          </h2>
          <p className="text-xs sm:text-sm text-[#9E968E] mt-1">
            Sharing tutorials and learnings across DSA, Web Development, AI/ML, and System Design.
          </p>
        </div>

        <div className="grid grid-cols-1 max-w-md gap-6">
          {editorialCards.map((card, idx) => {
            const isExternal = card.link.startsWith('http');

            return (
              <motion.a
                key={card.id}
                href={card.link}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group block bg-[#1D1A18] border border-white/[0.08] hover:border-[#E2632A]/60 hover:-translate-y-0.5 rounded-[4px] overflow-hidden transition-all duration-300"
              >
                <div className="relative h-36 bg-gradient-to-br from-[#2A1912] via-[#1B1614] to-[#141110] p-5 flex flex-col justify-between border-b border-white/[0.06]">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-[#E2632A]">
                      {card.tag}
                    </span>
                    <span className="text-xs font-mono text-white/25">{card.accent}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-[4px] bg-[#E2632A]/15 border border-[#E2632A]/35 flex items-center justify-center text-[#E2632A]">
                      <FiYoutube size={20} />
                    </div>
                    <span className="text-xs font-mono text-[#D6CFC8]">@RudraAICollege</span>
                  </div>
                </div>

                <div className="p-5 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-[#F5F3F0] group-hover:text-[#E2632A] transition-colors">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#9E968E] leading-relaxed">
                      {card.subtitle}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-[11px] text-[#7D756D]">
                    <span>{card.meta}</span>
                    <FiArrowUpRight
                      size={15}
                      className="text-[#9E968E] group-hover:text-[#E2632A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
