import { NavLink } from 'react-router-dom';
import {
  Home, Compass, Users, Bookmark, Briefcase, Trophy,
  Newspaper, MessageSquare, Bell, BookMarked, Settings, Crown, Sparkles,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import styles from './Sidebar.module.css';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Home', icon: Home, end: true },
  { to: '/discover', label: 'Explore', icon: Compass },
  { to: '/following', label: 'Following', icon: Users },
  { to: '/collections', label: 'Collections', icon: Bookmark },
  { to: '/jobs', label: 'Jobs', icon: Briefcase },
  { to: '/challenges', label: 'Challenges', icon: Trophy },
  { to: '/blog', label: 'Blog', icon: Newspaper },
];

const UTILITY_ITEMS = [
  { to: '/messages', label: 'Messages', icon: MessageSquare, badge: 3 },
  { to: '/notifications', label: 'Notifications', icon: Bell, badge: 5 },
  { to: '/bookmarks', label: 'Bookmarks', icon: BookMarked },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar() {
  const { user } = useAuth();

  return (
    <aside className={styles.sidebar}>
      <NavLink to="/" className={styles.logo}>
        <Sparkles size={22} className={styles.logoIcon} />
        <span>Exhibit</span>
      </NavLink>

      <nav className={styles.nav}>
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className={styles.divider} />

      <nav className={styles.nav}>
        {UTILITY_ITEMS.map(({ to, label, icon: Icon, badge }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
          >
            <Icon size={18} />
            <span>{label}</span>
            {badge ? <span className={styles.badge}>{badge}</span> : null}
          </NavLink>
        ))}
      </nav>

      <div className={styles.spacer} />

      <div className={styles.proCard}>
        <div className={styles.proCardHeader}>
          <Crown size={16} className={styles.proCardIcon} />
          <span>Upgrade to Pro</span>
        </div>
        <p className={styles.proCardText}>Unlock more features and customize your experience.</p>
        <button className={styles.proCardButton}>Upgrade Now</button>
      </div>

      {user && (
        <div className={styles.userCard}>
          <div className={styles.userAvatar}>{user.email?.[0]?.toUpperCase()}</div>
          <div className={styles.userInfo}>
            <span className={styles.userName}>{user.email}</span>
            <span className={styles.userRole}>
              {user.role === 'DESIGNER' ? 'Designer' : 'Client'}
            </span>
          </div>
        </div>
      )}
    </aside>
  );
}
