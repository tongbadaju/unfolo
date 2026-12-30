import React, { useState, useMemo } from 'react';

const TABS = [
  { id: 'unfollowers', label: 'Not following back', shortLabel: 'Unfollowers' },
  { id: 'fans', label: 'Fans', shortLabel: 'Fans' },
  { id: 'pending', label: 'Pending', shortLabel: 'Pending' },
  { id: 'recentlyUnfollowed', label: 'Recently unfollowed', shortLabel: 'Unfollowed' },
  { id: 'blocked', label: 'Blocked', shortLabel: 'Blocked' },
];

const EMPTY_COPY = {
  unfollowers: {
    title: 'Everyone follows you back',
    body: 'No accounts in your following list are missing from your followers.',
  },
  fans: {
    title: 'No one-sided followers',
    body: 'You are following back every account that follows you.',
  },
  pending: {
    title: 'No pending requests',
    body: 'You have no outgoing follow requests waiting for approval.',
  },
  recentlyUnfollowed: {
    title: 'No recently unfollowed accounts',
    body: 'This archive does not list any recently unfollowed profiles.',
  },
  blocked: {
    title: 'No blocked profiles',
    body: 'This archive does not list any blocked accounts.',
  },
};

function useCopyToClipboard() {
  const [copiedKey, setCopiedKey] = useState(null);

  const copy = (text, key = 'default') => {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(text).then(() => {
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 1800);
    });
  };

  return [copiedKey, copy];
}

export default function ResultsList({
  unfollowers = [],
  fans = [],
  pendingRequests = [],
  recentlyUnfollowed = [],
  blockedProfiles = [],
}) {
  const [activeTab, setActiveTab] = useState('unfollowers');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  const [copiedKey, copy] = useCopyToClipboard();

  const rawLists = useMemo(
    () => ({
      unfollowers,
      fans,
      pending: pendingRequests,
      recentlyUnfollowed,
      blocked: blockedProfiles,
    }),
    [unfollowers, fans, pendingRequests, recentlyUnfollowed, blockedProfiles],
  );

  const activeOriginalList = rawLists[activeTab];

  const filteredList = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    const matched = query
      ? activeOriginalList.filter((u) => u.toLowerCase().includes(query))
      : [...activeOriginalList];

    matched.sort((a, b) =>
      sortOrder === 'asc'
        ? a.localeCompare(b, undefined, { sensitivity: 'base' })
        : b.localeCompare(a, undefined, { sensitivity: 'base' }),
    );
    return matched;
  }, [activeOriginalList, searchTerm, sortOrder]);

  const handleCopyAll = () => {
    if (filteredList.length === 0) return;
    copy(filteredList.join('\n'), '__all__');
  };

  const handleExportTxt = () => {
    if (filteredList.length === 0) return;
    const blob = new Blob([filteredList.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `unfolo-${activeTab}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const activeMeta = TABS.find((t) => t.id === activeTab);

  return (
    <div className="w-full">
      {/* Underline tabs — wraps cleanly without horizontal scrolling */}
      <div className="border-b border-[var(--color-border)]">
        <nav className="flex flex-wrap items-center gap-x-5 sm:gap-x-6 gap-y-1" role="tablist" aria-label="Result categories">
          {TABS.map((tab) => {
            const count = rawLists[tab.id].length;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSearchTerm('');
                }}
                className={`relative py-3 text-sm transition-colors cursor-pointer whitespace-nowrap flex items-baseline gap-2 border-b-2 -mb-px ${
                  isActive
                    ? 'border-[var(--color-ink)] text-[var(--color-ink)] font-medium'
                    : 'border-transparent text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                }`}
              >
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.shortLabel}</span>
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isActive ? 'text-[var(--color-primary-ink)]' : 'text-[var(--color-ink-muted)]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Controls row */}
      <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--color-border)]">
        <div className="relative flex-1 max-w-sm">
          <svg
            className="w-4 h-4 text-[var(--color-ink-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.75}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
          </svg>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={`Filter ${activeOriginalList.length} ${activeMeta?.shortLabel.toLowerCase()}…`}
            className="w-full pl-9 pr-8 py-2 text-sm bg-transparent border border-[var(--color-border)] rounded-md text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:outline-none focus:border-[var(--color-ink)] transition-colors"
            aria-label="Filter usernames"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm('')}
              aria-label="Clear filter"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        <div className="flex items-center gap-4 text-xs sm:text-sm">
          <button
            type="button"
            onClick={() => setSortOrder((s) => (s === 'asc' ? 'desc' : 'asc'))}
            className="text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors cursor-pointer font-mono"
            title="Toggle alphabetical order"
          >
            {sortOrder === 'asc' ? 'A–Z' : 'Z–A'}
          </button>

          <span className="h-3.5 w-px bg-[var(--color-border)]" aria-hidden="true" />

          <button
            type="button"
            onClick={handleCopyAll}
            disabled={filteredList.length === 0}
            className="text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            {copiedKey === '__all__' ? 'Copied' : 'Copy all'}
          </button>

          <button
            type="button"
            onClick={handleExportTxt}
            disabled={filteredList.length === 0}
            className="text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            Export .txt
          </button>
        </div>
      </div>

      {/* Results list */}
      {activeOriginalList.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-sm font-medium text-[var(--color-ink)]">
            {EMPTY_COPY[activeTab].title}
          </p>
          <p className="mt-1 text-sm text-[var(--color-ink-secondary)]">
            {EMPTY_COPY[activeTab].body}
          </p>
        </div>
      ) : filteredList.length === 0 ? (
        <div className="py-14 text-center">
          <p className="text-sm text-[var(--color-ink-secondary)]">
            No accounts match <span className="font-mono text-[var(--color-ink)]">“{searchTerm}”</span>.
          </p>
        </div>
      ) : (
        <div className="max-h-[62vh] overflow-y-auto overflow-x-hidden overscroll-x-none">
          <ul className="divide-y divide-[var(--color-border)]">
            {filteredList.map((username, idx) => {
              const isCopied = copiedKey === username;
              return (
                <li
                  key={username}
                  className="py-3 px-1 flex items-center justify-between gap-4 hover:bg-[var(--color-surface)] rounded-sm transition-colors group"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="w-8 font-mono text-xs text-[var(--color-ink-muted)] tabular-nums text-right flex-shrink-0">
                      {idx + 1}
                    </span>
                    <a
                      href={`https://instagram.com/${username}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-primary-ink)] truncate transition-colors"
                    >
                      {username}
                    </a>
                  </div>

                  <div className="flex items-center gap-4 flex-shrink-0 text-xs">
                    <button
                      type="button"
                      onClick={() => copy(username, username)}
                      className={`cursor-pointer transition-colors ${
                        isCopied
                          ? 'text-[var(--color-primary-ink)] font-medium'
                          : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                      }`}
                    >
                      {isCopied ? 'Copied' : 'Copy'}
                    </button>
                    <a
                      href={`https://instagram.com/${username}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors"
                    >
                      <span>Open</span>
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9M17 7v8" />
                      </svg>
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {filteredList.length > 0 && (
        <div className="pt-4 mt-2 border-t border-[var(--color-border)] flex items-center justify-between text-xs text-[var(--color-ink-muted)]">
          <span className="tabular-nums">
            Showing {filteredList.length} of {activeOriginalList.length}
          </span>
          <span>Click any username to open on Instagram.</span>
        </div>
      )}
    </div>
  );
}
