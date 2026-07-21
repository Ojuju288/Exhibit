import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import Icon from '../Icon';
import Topbar from './Topbar';
import { fetchCurrentUser } from '../../api/auth';
import styles from './AppShell.module.css';

const NAV_GROUPS = [
  {
    label: 'Browse',
    items: [
      { key: 'home', label: 'Home', icon: 'home', to: '/dashboard' },
      { key: 'explore', label: 'Explore', icon: 'compass', to: '/discover' },
      { key: 'following', label: 'Following', icon: 'users', to: '/following' },
      { key: 'collections', label: 'Collections', icon: 'bookmark', to: '/collections' },
    ],
  },
  {
    label: 'Career',
    items: [
      { key: 'jobs', label: 'Jobs', icon: 'briefcase', to: '/jobs' },
      { key: 'challenges', label: 'Challenges', icon: 'trophy', to: '/challenges' },
      { key: 'blog', label: 'Blog', icon: 'file', to: '/blog' },
    ],
  },
  {
    label: 'You',
    items: [
      { key: 'messages', label: 'Messages', icon: 'message', to: '/messages', count: 3 },
      { key: 'notifications', label: 'Notifications', icon: 'bell', to: '/notifications', count: 5 },
      { key: 'bookmarks', label: 'Bookmarks', icon: 'bookmark', to: '/bookmarks' },
      { key: 'settings', label: 'Settings', icon: 'settings', to: '/settings' },
    ],
  },
];

export default function AppShell({ children }) {
  const [who, setWho] = useState({ name: '', title: '' });
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    async function loadUser() {
      try {
        const { user } = await fetchCurrentUser();
        const profile = user.designerProfile || user.clientProfile;

        setWho({
          name: profile?.displayName || user.email,
          title: profile?.title || (user.role === 'DESIGNER' ? 'Designer' : 'Client'),
        });
      } catch (err) {
        console.error('Failed to load user for sidebar:', err);
      }
    }

    loadUser();
  }, []);

  return (
    <div className={styles.shell}>
      {/* Overlay behind the mobile sidebar — tapping it closes the menu */}
      {sidebarOpen && (
        <div
          className={styles.overlay}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR — persistent across every route rendered inside AppShell */}
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.brand}>
          <span className={styles.mark} />
          <span className={styles.word}>Ex<em>hibit</em></span>
        </div>

        {NAV_GROUPS.map((group) => (
          <nav className={styles.navGroup} key={group.label}>
            <div className={styles.navLabel}>{group.label}</div>
            {group.items.map((item) => (
              <NavLink
                key={item.key}
                to={item.to}
                className={({ isActive }) =>
                  `${styles.navItem} ${isActive ? styles.active : ''}`
                }
                onClick={() => setSidebarOpen(false)}
              >
                <Icon name={item.icon} className={styles.navIcon} />
                {item.label}
                {item.count ? <span className={styles.count}>{item.count}</span> : null}
              </NavLink>
            ))}
          </nav>
        ))}

        <div className={styles.sidebarFoot}>
          <div className={styles.avatar}>
            {who.name ? who.name.charAt(0).toUpperCase() : '?'}
          </div>
          <div className={styles.who}>
            {who.name || 'Loading…'}
            <span>{who.title}</span>
          </div>
        </div>
      </aside>

      {/* MAIN COLUMN — topbar stays fixed, page content scrolls below it */}
      <div className={styles.main}>
        <Topbar onMenuClick={() => setSidebarOpen(true)} />
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
}