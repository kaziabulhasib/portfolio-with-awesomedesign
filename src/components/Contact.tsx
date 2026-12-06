import React, { useState } from 'react';
import {
  Mail,
  Copy,
  Check,
  Send,
  Sparkles,
  Phone,
  ArrowUpRight,
  ExternalLink,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const { personal } = portfolioData;
  const directSocials = personal.socials.filter(
    (social) => social.name === 'GitHub' || social.name === 'LinkedIn'
  );

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#525252', '#a3a3a3', '#171717'],
    });
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      confetti({
        particleCount: 70,
        spread: 70,
        origin: { y: 0.6 },
      });
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 6000);
    }, 700);
  };

  const getSocialIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case 'github':
        return <GithubIcon className="w-5 h-5" />;
      case 'linkedin':
        return <LinkedinIcon className="w-5 h-5" />;
      default:
        return <ExternalLink className="w-5 h-5" />;
    }
  };

  return (
    <section
      id="contact"
      className="py-24 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-100/40 dark:bg-neutral-900/20"
    >
      <div className="max-w-5xl mx-auto px-6">
        <p className="max-w-2xl text-lg sm:text-xl text-neutral-600 dark:text-neutral-300 font-light leading-relaxed">
          Whether you need a React or Next.js developer, a reusable design system built, or a
          full-stack MERN application delivered, I&apos;d love to hear from you.
        </p>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Reach me directly */}
          <div className="flex flex-col rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-100/60 dark:bg-neutral-900/60 p-6 sm:p-8">
            <h3 className="font-editorial text-2xl sm:text-3xl text-neutral-950 dark:text-neutral-50 font-normal">
              Reach me directly
            </h3>
            <p className="mt-1.5 text-sm text-neutral-500 dark:text-neutral-400">
              Email or call. I reply within 24 to 48 hours.
            </p>

            <div className="mt-6 space-y-3">
              {/* Email card */}
              <div className="flex items-center gap-4 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-4">
                <div className="w-11 h-11 shrink-0 rounded-lg bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-500 dark:text-neutral-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-mono-code text-neutral-500 dark:text-neutral-400">
                    Email
                  </div>
                  <div className="text-sm sm:text-base font-semibold text-neutral-900 dark:text-neutral-100 break-all">
                    {personal.email}
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-neutral-300 dark:border-neutral-700 px-3 py-1.5 text-xs font-mono-code text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone card */}
              {personal.phone && (
                <div className="flex items-center gap-4 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-4">
                  <div className="w-11 h-11 shrink-0 rounded-lg bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-500 dark:text-neutral-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-mono-code text-neutral-500 dark:text-neutral-400">
                      Phone
                    </div>
                    <div className="text-sm sm:text-base font-semibold text-neutral-900 dark:text-neutral-100">
                      {personal.phone}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Socials */}
            <div className="mt-6 border-t border-neutral-200 dark:border-neutral-800 pt-6">
              <div className="text-xs font-mono-code uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Find me online
              </div>
              <div className="mt-3 space-y-3">
                {directSocials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-4 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-4 hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors"
                  >
                    <div className="w-11 h-11 shrink-0 rounded-lg bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-600 dark:text-neutral-300">
                      {getSocialIcon(social.name)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                        {social.name}
                      </div>
                      <div className="text-xs font-mono-code text-neutral-500 dark:text-neutral-400 truncate">
                        {social.handle}
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-neutral-400 dark:text-neutral-500 group-hover:text-neutral-900 dark:group-hover:text-neutral-100 transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Send a message */}
          <div className="flex flex-col rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-6 sm:p-8">
            <h3 className="font-editorial text-2xl sm:text-3xl text-neutral-950 dark:text-neutral-50 font-normal">
              Send a message
            </h3>
            <p className="mt-1.5 text-sm text-neutral-500 dark:text-neutral-400">
              Tell me about the role or project and I&apos;ll get back to you.
            </p>

            {isSubmitted ? (
              <div className="mt-6 p-6 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-2 animate-fade-in">
                <div className="w-9 h-9 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h4 className="font-editorial text-lg text-emerald-900 dark:text-emerald-200 font-medium">
                  Message Dispatched Successfully!
                </h4>
                <p className="text-xs text-emerald-700 dark:text-emerald-300">
                  Thank you for reaching out. I will review your note and get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 flex flex-1 flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-mono-code text-neutral-600 dark:text-neutral-400 mb-1.5"
                    >
                      Your name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Elena Vance"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 text-sm focus:outline-hidden focus:ring-1 focus:ring-neutral-900 dark:focus:ring-neutral-100 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-mono-code text-neutral-600 dark:text-neutral-400 mb-1.5"
                    >
                      Your email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="elena@company.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 text-sm focus:outline-hidden focus:ring-1 focus:ring-neutral-900 dark:focus:ring-neutral-100 transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col">
                  <label
                    htmlFor="message"
                    className="block text-xs font-mono-code text-neutral-600 dark:text-neutral-400 mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about the goals, timeline, or scope of your project..."
                    className="min-h-[220px] w-full flex-1 px-3.5 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 text-sm focus:outline-hidden focus:ring-1 focus:ring-neutral-900 dark:focus:ring-neutral-100 transition-colors resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-neutral-100 dark:hover:bg-neutral-200 dark:text-neutral-900 text-sm font-medium transition-all shadow-xs disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>Sending message...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
