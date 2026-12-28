import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FiGithub, FiLinkedin, FiYoutube, FiCode } from 'react-icons/fi';
import { personalInfo } from '../constants/data';
import { CoolSunglassesBadge } from '../components/ThemeDecor';

export default function Contact() {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ type: '', text: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatusMessage({ type: '', text: '' });

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    // Use EmailJS when configured; otherwise open a prefilled mailto fallback cleanly
    if (serviceId && templateId && publicKey) {
      try {
        await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
        setStatusMessage({
          type: 'success',
          text: 'Message sent successfully. I will get back to you soon.',
        });
        formRef.current.reset();
      } catch {
        setStatusMessage({
          type: 'error',
          text: 'Could not send via form right now. Please email rudrasahu9007@gmail.com directly.',
        });
      } finally {
        setLoading(false);
      }
      return;
    }

    const formData = new FormData(formRef.current);
    const name = formData.get('from_name') || '';
    const email = formData.get('from_email') || '';
    const subject = formData.get('subject') || 'Portfolio Inquiry';
    const message = formData.get('message') || '';

    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      `${subject} — from ${name}`
    )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;

    window.location.href = mailtoUrl;
    setStatusMessage({
      type: 'success',
      text: 'Opening your email client with the message prefilled.',
    });
    setLoading(false);
  };

  const socials = [
    { icon: FiGithub, href: personalInfo.links.github, label: 'GitHub' },
    { icon: FiLinkedin, href: personalInfo.links.linkedin, label: 'LinkedIn' },
    { icon: FiCode, href: personalInfo.links.leetcode, label: 'LeetCode' },
    { icon: FiYoutube, href: personalInfo.links.youtube, label: 'YouTube' },
  ];

  return (
    <section
      id="contact"
      className="relative px-5 sm:px-10 md:px-12 lg:px-16 py-12 md:py-16 border-t border-white/[0.04]"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Info Column (matching img-1 "Get a quote") */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="md:col-span-5 relative space-y-5"
        >
          <CoolSunglassesBadge size={48} className="mb-2" />

          <h2 className="text-2xl sm:text-3xl font-semibold text-[#F5F3F0]">
            Get in touch
          </h2>

          <p className="text-xs sm:text-[13px] text-[#9E968E] leading-relaxed max-w-sm">
            Looking for SDE, AI/ML Engineer, or Backend opportunities and impactful engineering collaborations. Feel free to reach out.
          </p>

          {/* 4 minimal social icons */}
          <div className="flex items-center gap-4 pt-1">
            {socials.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="text-[#D6CFC8] hover:text-[#E2632A] transition-colors"
                >
                  <Icon size={16} />
                </a>
              );
            })}
          </div>

          <div className="space-y-2.5 pt-2 text-xs">
            <div className="flex items-start gap-4">
              <span className="text-[#9E968E] w-16 shrink-0">Email:</span>
              <a
                href={personalInfo.links.email}
                className="text-[#F5F3F0] hover:text-[#E2632A] transition-colors break-all"
              >
                {personalInfo.email}
              </a>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-[#9E968E] w-16 shrink-0">Campus:</span>
              <span className="text-[#D6CFC8]">{personalInfo.university}</span>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-[#9E968E] w-16 shrink-0">Location:</span>
              <span className="text-[#D6CFC8]">{personalInfo.location}</span>
            </div>
          </div>
        </motion.div>

        {/* Right Signature Solid Burnt-Orange Form Card (matching img-1) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="md:col-span-7"
        >
          <div className="bg-[#E2632A] p-3 rounded-[3px] shadow-2xl">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="border border-white/30 p-5 sm:p-6 space-y-4"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[10px] uppercase tracking-wider text-white/75 mb-1.5"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="from_name"
                  required
                  placeholder="Your Full Name"
                  className="w-full bg-transparent border-b border-white/45 focus:border-white pb-2 text-sm text-white placeholder-white/80 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[10px] uppercase tracking-wider text-white/75 mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="from_email"
                  required
                  placeholder="Your Email Address"
                  className="w-full bg-transparent border-b border-white/45 focus:border-white pb-2 text-sm text-white placeholder-white/80 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[10px] uppercase tracking-wider text-white/75 mb-1.5"
                >
                  Subject / Role
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="SDE / AI-ML Opportunity or Project"
                  className="w-full bg-transparent border-b border-white/45 focus:border-white pb-2 text-sm text-white placeholder-white/80 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[10px] uppercase tracking-wider text-white/75 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={2}
                  required
                  placeholder="Type Your Message"
                  className="w-full bg-transparent border-b border-white/45 focus:border-white pb-2 text-sm text-white placeholder-white/80 focus:outline-none resize-none transition-colors"
                />
              </div>

              {statusMessage.text && (
                <p
                  className={`text-xs font-medium px-3 py-2 rounded ${
                    statusMessage.type === 'success'
                      ? 'bg-black/25 text-white'
                      : 'bg-black/40 text-amber-200'
                  }`}
                >
                  {statusMessage.text}
                </p>
              )}

              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2.5 bg-[#181514] hover:bg-[#0D0B0A] active:scale-[0.98] text-white text-xs font-medium rounded-[3px] transition-all duration-200 cursor-pointer disabled:opacity-60"
                >
                  {loading ? 'Sending...' : 'Send message'}
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
