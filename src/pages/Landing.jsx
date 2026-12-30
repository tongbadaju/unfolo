import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const PRINCIPLES = [
  {
    index: '01',
    title: 'Private by design',
    description:
      'Your ZIP file is parsed locally in memory using JavaScript. Nothing is uploaded, logged, or stored anywhere.',
  },
  {
    index: '02',
    title: 'No account login',
    description:
      'Unfolo never asks for your Instagram password or API access. You only supply the official archive Meta gives you.',
  },
  {
    index: '03',
    title: 'Clear breakdown',
    description:
      'Compare followers, following, pending requests, recently unfollowed accounts, and blocked profiles in one view.',
  },
];

const STEPS = [
  {
    number: '1',
    title: 'Request your Instagram export',
    body: (
      <>
        Open Instagram → Menu → <strong>Meta Account</strong> →{' '}
        <strong>Your information and permissions</strong> →{' '}
        <strong>Export your information</strong> → <strong>Create export</strong> → select your
        Instagram profile → <strong>Export to device</strong>.
      </>
    ),
    meta: 'Select Connections (Followers and Following), set Date range to All time, and choose JSON format.',
  },
  {
    number: '2',
    title: 'Download the ZIP archive',
    body: 'Instagram prepares your archive in roughly 5 to 10 minutes and notifies you by email or in-app alert. Download the ZIP file to your device.',
    meta: 'Keep the file zipped — there is no need to extract it first.',
  },
  {
    number: '3',
    title: 'Analyze locally in Unfolo',
    body: 'Drop the ZIP archive into the analyzer to instantly view accounts that do not follow you back, along with fans and pending requests.',
    meta: 'Copy individual usernames, copy a full list, or export as a text file.',
  },
];

const FAQS = [
  {
    question: 'How does Unfolo find who doesn’t follow me back?',
    answer:
      'It reads the followers and following JSON files inside your official Instagram export, then compares the two lists locally to show accounts you follow that do not appear in your followers.',
  },
  {
    question: 'Do I need to enter my Instagram password?',
    answer:
      'No. Unfolo never asks for credentials or connects to your Instagram account. It works strictly with the archive you download yourself from Meta.',
  },
  {
    question: 'Is my data uploaded or stored anywhere?',
    answer:
      'No. All ZIP decompression and list comparison runs inside your browser tab. Closing or refreshing the page clears the data immediately.',
  },
  {
    question: 'Why does it require requesting a data export?',
    answer:
      'Instagram does not provide safe public access to follower lists without logging in. Using Meta’s official export gives you accurate data while keeping your account protected from bans or rate limits.',
  },
  {
    question: 'Can it detect when someone unfollowed me in the past?',
    answer:
      'Each export reflects a snapshot of your account at the time it was generated. To see changes over time, compare results across exports downloaded on different dates.',
  },
];

export default function Landing() {
  const [openFaq, setOpenFaq] = useState(0);

  const scrollToHowItWorks = () => {
    const el = document.getElementById('how-it-works');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 pt-20 pb-20 sm:pt-28 sm:pb-28">
        <div className="max-w-2xl">
          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.03em] leading-[1.08] text-[var(--color-ink)]">
            Find who doesn’t follow you back on Instagram.
          </h1>
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-[var(--color-ink-secondary)] max-w-xl">
            Upload your official Instagram data export and get a clear comparison in seconds.
            Everything runs privately in your browser — no login, no servers.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <Link
              to="/upload"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[var(--color-ink)] hover:bg-[#2A2A27] rounded-md transition-colors"
            >
              Upload ZIP file
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
            <button
              type="button"
              onClick={scrollToHowItWorks}
              className="text-sm font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] underline underline-offset-4 decoration-[var(--color-border-strong)] hover:decoration-[var(--color-ink)] transition-colors cursor-pointer"
            >
              How it works
            </button>
          </div>
        </div>
      </section>

      {/* Principles strip — open columns, no cards */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 border-t border-[var(--color-border)] py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          {PRINCIPLES.map((item) => (
            <div key={item.index} className="space-y-3">
              <span className="block font-mono text-xs text-[var(--color-primary-ink)] tabular-nums">
                {item.index}
              </span>
              <h2 className="text-base font-medium text-[var(--color-ink)] tracking-[-0.01em]">
                {item.title}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works — editorial ledger */}
      <section
        id="how-it-works"
        className="max-w-5xl mx-auto px-5 sm:px-8 border-t border-[var(--color-border)] py-16 sm:py-24 scroll-mt-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4 space-y-3">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--color-ink)]">
              How it works
            </h2>
            <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
              Three steps from requesting your archive to inspecting your list.
            </p>
            <div className="pt-2">
              <Link
                to="/tutorial"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-primary-ink)] hover:text-[var(--color-ink)] transition-colors"
              >
                View screenshot guide
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 divide-y divide-[var(--color-border)] border-t border-b border-[var(--color-border)] lg:border-t-0">
            {STEPS.map((step) => (
              <div key={step.number} className="py-7 first:pt-0 sm:grid sm:grid-cols-12 sm:gap-6">
                <div className="sm:col-span-1 mb-2 sm:mb-0">
                  <span className="font-mono text-xs text-[var(--color-ink-muted)] tabular-nums">
                    0{step.number}
                  </span>
                </div>
                <div className="sm:col-span-11 space-y-2">
                  <h3 className="text-base font-medium text-[var(--color-ink)]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                    {step.body}
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--color-ink-muted)] pt-0.5">
                    {step.meta}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ — clean hairline accordion */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 border-t border-[var(--color-border)] py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4 space-y-2">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--color-ink)]">
              Common questions
            </h2>
            <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
              Straight answers about privacy, accuracy, and exports.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[var(--color-border)] border-t border-b border-[var(--color-border)]">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="text-sm sm:text-[15px] font-medium text-[var(--color-ink)] group-hover:text-black transition-colors">
                      {faq.question}
                    </span>
                    <span
                      className="flex-shrink-0 w-5 h-5 flex items-center justify-center text-[var(--color-ink-muted)] group-hover:text-[var(--color-ink)] transition-colors"
                      aria-hidden="true"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                        {isOpen ? (
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
                        ) : (
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
                        )}
                      </svg>
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 animate-fade-in">
                      <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 border-t border-[var(--color-border)] py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-[var(--color-ink)]">
              Ready to check your list?
            </h2>
            <p className="mt-1 text-sm text-[var(--color-ink-secondary)]">
              Have your Instagram JSON export ZIP ready and analyze it in seconds.
            </p>
          </div>
          <Link
            to="/upload"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[var(--color-ink)] hover:bg-[#2A2A27] rounded-md transition-colors whitespace-nowrap w-fit"
          >
            Go to analyzer
          </Link>
        </div>
      </section>
    </div>
  );
}
