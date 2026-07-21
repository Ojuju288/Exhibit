import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Plus, Bell, Menu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import UploadModal from './UploadModal';
import styles from './Topbar.module.css';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export default function Topbar({ onMenuClick }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);

  const inputRef = useRef(null);
  const wrapRef = useRef(null);
  const debounceRef = useRef(null);

  useEffect(() => {
    function handleKeyDown(e) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === 'Escape') {
        setOpen(false);
        inputRef.current?.blur();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!query.trim()) {
      setResults(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      try {
        const res = await fetch(
          `${API_URL}/search?q=${encodeURIComponent(query)}`
        );
        const data = await res.json();
        setResults(data);
      } catch (err) {
        console.error('Search failed:', err);
        setResults(null);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(debounceRef.current);
  }, [query]);

  const hasResults =
    results &&
    (results.projects.length > 0 ||
      results.designers.length > 0 ||
      results.jobs.length > 0);

  function goTo(path) {
    setOpen(false);
    setQuery('');
    navigate(path);
  }

  return (
    <header className={styles.topbar}>
      <button
        className={styles.menuButton}
        onClick={onMenuClick}
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      <div className={styles.searchWrap} ref={wrapRef}>
        <Search size={16} className={styles.searchIcon} />
        <input
          ref={inputRef}
          className={styles.searchInput}
          type="text"
          placeholder="Search for projects, designers, or tags..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => query && setOpen(true)}
        />
        {!query && <kbd className={styles.kbd}>⌘K</kbd>}

        {open && query && (
          <div className={styles.searchDropdown}>
            {loading && <div className={styles.searchEmpty}>Searching...</div>}

            {!loading && !hasResults && (
              <div className={styles.searchEmpty}>No results found</div>
            )}

            {!loading && results?.projects.length > 0 && (
              <div className={styles.searchSection}>
                <div className={styles.searchSectionLabel}>Projects</div>
                {results.projects.map((p) => (
                  <button
                    key={p.id}
                    className={styles.searchResult}
                    onClick={() => goTo('/discover')}
                  >
                    {p.title}
                    {p.designer?.displayName && (
                      <span className={styles.searchResultMeta}>
                        {' '}
                        by {p.designer.displayName}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}

            {!loading && results?.designers.length > 0 && (
              <div className={styles.searchSection}>
                <div className={styles.searchSectionLabel}>Designers</div>
                {results.designers.map((d) => (
                  <button
                    key={d.id}
                    className={styles.searchResult}
                    onClick={() => goTo('/discover')}
                  >
                    {d.displayName}
                  </button>
                ))}
              </div>
            )}

            {!loading && results?.jobs.length > 0 && (
              <div className={styles.searchSection}>
                <div className={styles.searchSectionLabel}>Jobs</div>
                {results.jobs.map((j) => (
                  <button
                    key={j.id}
                    className={styles.searchResult}
                    onClick={() => goTo('/jobs')}
                  >
                    {j.title}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className={styles.actions}>
  {user ? (
          <>
            <button
              className={styles.uploadButton}
              onClick={() => setShowUploadModal(true)}
            >
              <Plus size={16} />
              <span>Upload</span>
            </button>
            <button
  className={styles.iconButton}
  aria-label="Notifications"
  onClick={() => navigate('/notifications')}
>
  <Bell size={18} />
</button>
            <button
  type="button"
  className={styles.avatar}
  onClick={() => navigate('/settings')}
  aria-label="Go to settings"
>
  {user.email?.[0]?.toUpperCase()}
</button>
          </>
        ) : (
          <>
            <Link to="/login" className={styles.loginButton}>Log in</Link>
            <Link to="/register" className={styles.signupButton}>Sign up</Link>
          </>
        )}
      </div>

      {showUploadModal && (
        <UploadModal
          onClose={() => setShowUploadModal(false)}
          onUploaded={(project) => {
            console.log('Uploaded project:', project);
            // Later: refresh the dashboard/gallery list here
          }}
        />
      )}
    </header>
  );
}