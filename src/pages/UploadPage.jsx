import React, { useState, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import JSZip from 'jszip';
import ResultsList from '../components/ResultsList';

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function extractUsernamesFromOptionalList(data, oldKey) {
  if (Array.isArray(data)) {
    return data.flatMap((item) => {
      const label = item.label_values?.find((lv) => lv.label === 'Username');
      if (label?.value) return [label.value];
      if (Array.isArray(item.string_list_data)) {
        return item.string_list_data.map((e) => e.value).filter(Boolean);
      }
      return [];
    });
  }
  if (oldKey && Array.isArray(data?.[oldKey])) {
    return data[oldKey].flatMap((item) =>
      Array.isArray(item.string_list_data)
        ? item.string_list_data.map((e) => e.value).filter(Boolean)
        : [],
    );
  }
  return [];
}

export default function UploadPage() {
  const [notFollowingBack, setNotFollowingBack] = useState([]);
  const [fans, setFans] = useState([]);
  const [pendingRequests, setPendingRequests] = useState([]);
  const [recentlyUnfollowed, setRecentlyUnfollowed] = useState([]);
  const [blockedProfiles, setBlockedProfiles] = useState([]);
  const [stats, setStats] = useState({ followers: 0, following: 0, mutual: 0 });

  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState(null);
  const [showResults, setShowResults] = useState(false);
  const [error, setError] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef(null);
  const resultsRef = useRef(null);

  const validateAndSetFile = (selectedFile) => {
    if (!selectedFile) return;

    if (!selectedFile.name.toLowerCase().endsWith('.zip')) {
      setError('Unsupported file type. Please select the .zip archive downloaded from Instagram.');
      return;
    }

    setFile(selectedFile);
    setShowResults(false);
    setError(null);
  };

  const handleFileSelect = (e) => {
    validateAndSetFile(e.target.files?.[0]);
    e.target.value = '';
  };

  const handleDragEnter = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndSetFile(e.dataTransfer.files[0]);
      e.dataTransfer.clearData();
    }
  }, []);

  const processFile = async () => {
    if (!file) {
      setError('Select a ZIP file before running the analysis.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const zip = new JSZip();
      const loadedZip = await zip.loadAsync(file);
      const paths = Object.keys(loadedZip.files);

      const followersPath = paths.find((path) =>
        path.endsWith('connections/followers_and_following/followers_1.json'),
      );
      const followingPath = paths.find((path) =>
        path.endsWith('connections/followers_and_following/following.json'),
      );
      const pendingRequestsPath = paths.find((path) =>
        path.endsWith('connections/followers_and_following/pending_follow_requests.json'),
      );
      const recentlyUnfollowedPath = paths.find((path) =>
        path.endsWith('connections/followers_and_following/recently_unfollowed_profiles.json'),
      );
      const blockedProfilesPath = paths.find((path) =>
        path.endsWith('connections/followers_and_following/blocked_profiles.json'),
      );

      if (!followersPath || !followingPath) {
        setError(
          'Could not find followers_1.json and following.json inside this archive. Make sure you exported Connections in JSON format.',
        );
        setLoading(false);
        return;
      }

      const [followersRaw, followingRaw] = await Promise.all([
        loadedZip.files[followersPath].async('string'),
        loadedZip.files[followingPath].async('string'),
      ]);

      const followersData = JSON.parse(followersRaw);
      const followingData = JSON.parse(followingRaw);

      let pendingRequestsList = [];
      if (pendingRequestsPath) {
        const raw = await loadedZip.files[pendingRequestsPath].async('string');
        pendingRequestsList = extractUsernamesFromOptionalList(
          JSON.parse(raw),
          'relationships_follow_requests_sent',
        );
      }

      let recentlyUnfollowedList = [];
      if (recentlyUnfollowedPath) {
        const raw = await loadedZip.files[recentlyUnfollowedPath].async('string');
        recentlyUnfollowedList = extractUsernamesFromOptionalList(JSON.parse(raw));
      }

      let blockedProfilesList = [];
      if (blockedProfilesPath) {
        const raw = await loadedZip.files[blockedProfilesPath].async('string');
        blockedProfilesList = extractUsernamesFromOptionalList(JSON.parse(raw));
      }

      const followers = followersData.flatMap((item) =>
        Array.isArray(item.string_list_data)
          ? item.string_list_data.map((entry) => entry.value).filter(Boolean)
          : [],
      );

      const following = (followingData.relationships_following || [])
        .map((item) => item.title)
        .filter(Boolean);

      const followerSet = new Set(followers);
      const followingSet = new Set(following);

      const notFollowing = following.filter((user) => !followerSet.has(user));
      const fansList = followers.filter((user) => !followingSet.has(user));
      const mutualCount = following.length - notFollowing.length;

      setNotFollowingBack(notFollowing);
      setFans(fansList);
      setPendingRequests(pendingRequestsList);
      setRecentlyUnfollowed(recentlyUnfollowedList);
      setBlockedProfiles(blockedProfilesList);
      setStats({
        followers: followers.length,
        following: following.length,
        mutual: mutualCount,
      });
      setShowResults(true);

      window.setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err) {
      console.error(err);
      setError('Could not read this ZIP file. It may be corrupted or in an unexpected format.');
    }

    setLoading(false);
  };

  const handleReset = () => {
    setFile(null);
    setNotFollowingBack([]);
    setFans([]);
    setPendingRequests([]);
    setRecentlyUnfollowed([]);
    setBlockedProfiles([]);
    setStats({ followers: 0, following: 0, mutual: 0 });
    setShowResults(false);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-5 sm:px-8 pt-12 pb-20 sm:pt-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[var(--color-border)]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[var(--color-ink)]">
            Analyze export
          </h1>
          <p className="mt-1.5 text-sm text-[var(--color-ink-secondary)]">
            Drop your Instagram JSON data export ZIP below. Processing stays entirely on your device.
          </p>
        </div>
        <Link
          to="/tutorial"
          className="text-sm text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] underline underline-offset-4 decoration-[var(--color-border-strong)] hover:decoration-[var(--color-ink)] transition-colors whitespace-nowrap w-fit"
        >
          How to get the ZIP
        </Link>
      </div>

      {/* Dropzone or selected file row */}
      <div className="mt-8">
        {!file ? (
          <div
            role="button"
            tabIndex={0}
            onClick={() => fileInputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className={`w-full border border-dashed rounded-md px-6 py-14 sm:py-16 text-center cursor-pointer transition-colors focus:outline-none focus:border-[var(--color-ink)] ${
              isDragging
                ? 'border-[var(--color-primary-ink)] bg-[var(--color-primary)]/5'
                : 'border-[var(--color-border-strong)] hover:border-[var(--color-ink)] bg-[var(--color-surface)]/50 hover:bg-[var(--color-surface)]'
            }`}
          >
            <svg
              className="mx-auto w-6 h-6 text-[var(--color-ink-secondary)]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 16V4m0 0l-4 4m4-4l4 4M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2"
              />
            </svg>
            <p className="mt-3 text-sm text-[var(--color-ink)]">
              <span className="font-medium underline underline-offset-4 decoration-[var(--color-border-strong)]">
                Choose a ZIP file
              </span>{' '}
              <span className="text-[var(--color-ink-secondary)]">or drag and drop it here</span>
            </p>
            <p className="mt-1.5 font-mono text-xs text-[var(--color-ink-muted)]">
              instagram-*.zip (JSON export)
            </p>
            <input
              type="file"
              accept=".zip"
              ref={fileInputRef}
              onChange={handleFileSelect}
              className="hidden"
            />
          </div>
        ) : (
          <div className="border-b border-[var(--color-border)] pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-sm font-medium text-[var(--color-ink)] truncate font-mono">
                {file.name}
              </p>
              <p className="mt-0.5 text-xs text-[var(--color-ink-muted)] tabular-nums">
                {formatFileSize(file.size)} · Ready to analyze locally
              </p>
            </div>
            <div className="flex items-center gap-4 flex-shrink-0">
              <button
                type="button"
                onClick={handleReset}
                disabled={loading}
                className="text-sm text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] disabled:opacity-40 transition-colors cursor-pointer"
              >
                Remove
              </button>
              <button
                type="button"
                onClick={processFile}
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[var(--color-ink)] hover:bg-[#2A2A27] disabled:opacity-60 disabled:cursor-not-allowed rounded-md transition-colors cursor-pointer"
              >
                {loading && (
                  <svg className="animate-spin w-3.5 h-3.5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v3a5 5 0 00-5 5H4z" />
                  </svg>
                )}
                <span>{loading ? 'Analyzing…' : showResults ? 'Re-run analysis' : 'Analyze archive'}</span>
              </button>
            </div>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mt-4 py-3 px-4 border-l-2 border-[var(--color-danger)] bg-[var(--color-danger-bg)] text-sm text-[var(--color-danger)]"
          >
            {error}
          </div>
        )}
      </div>

      {/* Results section */}
      {showResults && !loading && (
        <div ref={resultsRef} className="mt-10 animate-fade-in scroll-mt-20">
          {/* Flat typographic summary ledger (no KPI cards) */}
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 pb-10 mb-8 border-b border-[var(--color-border)]">
            <div>
              <dt className="text-xs text-[var(--color-ink-muted)]">Followers</dt>
              <dd className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-[var(--color-ink)] tabular-nums">
                {stats.followers}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--color-ink-muted)]">Following</dt>
              <dd className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-[var(--color-ink)] tabular-nums">
                {stats.following}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--color-ink-muted)]">Mutual</dt>
              <dd className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-[var(--color-ink)] tabular-nums">
                {stats.mutual}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--color-ink-muted)]">Not following back</dt>
              <dd className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-[var(--color-primary-ink)] tabular-nums">
                {notFollowingBack.length}
              </dd>
            </div>
          </dl>

          <ResultsList
            unfollowers={notFollowingBack}
            fans={fans}
            pendingRequests={pendingRequests}
            recentlyUnfollowed={recentlyUnfollowed}
            blockedProfiles={blockedProfiles}
          />
        </div>
      )}
    </div>
  );
}
