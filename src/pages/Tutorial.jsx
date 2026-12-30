import React from 'react';
import { Link } from 'react-router-dom';

const TUTORIAL_STEPS = [
  {
    num: '01',
    title: 'Open the Instagram app',
    description: 'Go to your profile and tap the menu icon (☰) in the top-right corner.',
    image: '/tutorial/1.png',
    alt: 'Open Instagram profile menu',
  },
  {
    num: '02',
    title: 'Go to Meta Account',
    description: 'In Settings and activity, tap Meta Account under Your account.',
    image: '/tutorial/2.png',
    alt: 'Go to Meta Account',
  },
  {
    num: '03',
    title: 'Open Your information and permissions',
    description: 'Select Your information and permissions from the Meta Account menu.',
    image: '/tutorial/3.png',
    alt: 'Your information and permissions',
  },
  {
    num: '04',
    title: 'Choose Export your information',
    description: 'Tap Export your information to open your data export options.',
    image: '/tutorial/4.png',
    alt: 'Export your information',
  },
  {
    num: '05',
    title: 'Tap Create export',
    description: 'Start a new export request to generate a fresh archive of your connections.',
    image: '/tutorial/5.png',
    alt: 'Create export',
  },
  {
    num: '06',
    title: 'Choose your Instagram profile',
    description: 'Select the Instagram profile you want to export and analyze.',
    image: '/tutorial/6.png',
    alt: 'Choose Instagram profile',
  },
  {
    num: '07',
    title: 'Choose Export to device',
    description: 'Select Export to device so the ZIP file downloads directly to your phone or computer.',
    image: '/tutorial/7.png',
    alt: 'Export to device',
  },
  {
    num: '08',
    title: 'Set your export preferences',
    description:
      'Configure these three settings, tap Start export, then enter your password to confirm:',
    details: [
      { label: 'Customise information', value: 'Connections → Followers and Following' },
      { label: 'Date range', value: 'All time' },
      { label: 'Format', value: 'JSON' },
    ],
    noteAfter: (
      <>
        You’ll receive an email saying{' '}
        <span className="text-[var(--color-ink)]">“Your Meta download request is in progress.”</span>{' '}
        After about 10–15 minutes, you’ll receive a second email saying{' '}
        <span className="text-[var(--color-ink)]">“Your Meta information is ready to download.”</span>
      </>
    ),
    image: '/tutorial/8.png',
    alt: 'Confirm export preferences',
  },
  {
    num: '09',
    title: 'Download the ZIP archive',
    description:
      'Click the link in that email or return to Export your information → Available downloads under Current activity, tap Download, and enter your password to save the ZIP file.',
    image: '/tutorial/9.png',
    alt: 'Download the ZIP file',
  },
  {
    num: '10',
    title: 'Upload the ZIP to Unfolo',
    description:
      'Open the analyzer, select or drop the downloaded ZIP archive without unzipping it, and tap Analyze archive.',
    image: '/tutorial/10.png',
    alt: 'Upload ZIP file to Unfolo',
  },
  {
    num: '11',
    title: 'Review your results',
    description:
      'Your followers, following, mutuals, unfollowers, fans, pending requests, recently unfollowed, and blocked accounts appear instantly in your browser.',
    image: '/tutorial/11.png',
    alt: 'View results in Unfolo',
  },
];

export default function Tutorial() {
  return (
    <div className="w-full max-w-5xl mx-auto px-5 sm:px-8 pt-12 pb-20 sm:pt-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[var(--color-border)]">
        <div className="max-w-xl">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[var(--color-ink)]">
            Export guide
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[var(--color-ink-secondary)] leading-relaxed">
            Step-by-step instructions to request your official Instagram follower data in JSON format and analyze it in Unfolo.
          </p>
        </div>
        <Link
          to="/upload"
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[var(--color-ink)] hover:bg-[#2A2A27] rounded-md transition-colors whitespace-nowrap w-fit"
        >
          Go to analyzer
        </Link>
      </div>

      {/* Main layout: sticky index on desktop + step rows */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <aside className="hidden lg:block lg:col-span-3">
          <nav className="sticky top-24 space-y-1" aria-label="Guide steps">
            <p className="text-xs font-medium text-[var(--color-ink-muted)] pb-2 mb-2 border-b border-[var(--color-border)]">
              Steps
            </p>
            {TUTORIAL_STEPS.map((step) => (
              <a
                key={step.num}
                href={`#step-${step.num}`}
                className="flex items-baseline gap-2.5 py-1.5 text-xs text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors"
              >
                <span className="font-mono text-[var(--color-ink-muted)] tabular-nums">
                  {step.num}
                </span>
                <span className="truncate">{step.title}</span>
              </a>
            ))}
          </nav>
        </aside>

        <ol className="lg:col-span-9 divide-y divide-[var(--color-border)]">
          {TUTORIAL_STEPS.map((step) => (
            <React.Fragment key={step.num}>
              <li
                id={`step-${step.num}`}
                className="py-10 first:pt-0 scroll-mt-20 grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-8 items-start"
              >
                <div className="sm:col-span-7 space-y-3">
                  <span className="block font-mono text-xs text-[var(--color-primary-ink)] tabular-nums">
                    Step {step.num}
                  </span>
                  <h2 className="text-lg font-medium tracking-[-0.01em] text-[var(--color-ink)]">
                    {step.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                    {step.description}
                  </p>
                  {step.details && (
                    <dl className="pt-2 space-y-2 border-t border-[var(--color-border)] text-sm">
                      {step.details.map((detail) => (
                        <div key={detail.label} className="flex flex-col sm:flex-row sm:gap-2">
                          <dt className="font-medium text-[var(--color-ink)] sm:w-44 flex-shrink-0">
                            {detail.label}
                          </dt>
                          <dd className="text-[var(--color-ink-secondary)]">{detail.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>

                <div className="sm:col-span-5 flex sm:justify-end">
                  <img
                    src={step.image}
                    alt={step.alt}
                    loading="lazy"
                    className="w-full max-w-[240px] rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]"
                  />
                </div>
              </li>

              {step.noteAfter && (
                <li className="py-6 list-none">
                  <div className="border-l-2 border-[var(--color-border-strong)] pl-4 max-w-2xl">
                    <p className="text-xs font-medium text-[var(--color-ink-muted)] mb-1">
                      While you wait
                    </p>
                    <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                      {step.noteAfter}
                    </p>
                  </div>
                </li>
              )}
            </React.Fragment>
          ))}
        </ol>
      </div>

      {/* Bottom CTA */}
      <div className="mt-10 pt-10 border-t border-[var(--color-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm text-[var(--color-ink-secondary)]">
          Already have your ZIP file downloaded?
        </p>
        <Link
          to="/upload"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-primary-ink)] transition-colors w-fit"
        >
          Analyze it now
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
