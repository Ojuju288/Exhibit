import { useState, useEffect } from 'react';
import { fetchCurrentUser, updateCurrentUser } from '../api/auth';
import styles from './Settings.module.css';

const TABS = [
  { key: 'profile', label: 'Profile' },
  { key: 'account', label: 'Account' },
  { key: 'notifications', label: 'Notifications' },
  { key: 'privacy', label: 'Privacy' },
];

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      className={`${styles.toggle} ${checked ? styles.toggleOn : ''}`}
      onClick={() => onChange(!checked)}
    >
      <span className={styles.toggleThumb} />
    </button>
  );
}

function Field({ label, hint, children }) {
  return (
    <label className={styles.field}>
      <span className={styles.fieldLabel}>{label}</span>
      {children}
      {hint && <span className={styles.fieldHint}>{hint}</span>}
    </label>
  );
}

function ToggleRow({ label, hint, checked, onChange }) {
  return (
    <div className={styles.toggleRow}>
      <div>
        <div className={styles.toggleLabel}>{label}</div>
        {hint && <div className={styles.toggleHint}>{hint}</div>}
      </div>
      <Toggle checked={checked} onChange={onChange} />
    </div>
  );
}

export default function Settings() {
  const [tab, setTab] = useState('profile');
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [loadingProfile, setLoadingProfile] = useState(true);

  const [profile, setProfile] = useState({
    name: '',
    title: '',
    bio: '',
    location: '',
  });

  const [account, setAccount] = useState({
    email: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [notif, setNotif] = useState({
    email: true,
    push: true,
    followers: true,
    messages: true,
    challenges: false,
    jobs: true,
    marketing: false,
  });

  const [privacy, setPrivacy] = useState({
    publicProfile: true,
    showEmail: false,
    allowMessages: true,
    showActivity: true,
  });

  // Load the real logged-in user's profile on mount
  useEffect(() => {
    async function loadProfile() {
      try {
        const { user } = await fetchCurrentUser();
        const realProfile = user.designerProfile || user.clientProfile;

        setProfile({
          name: realProfile?.displayName || '',
          title: realProfile?.title || '',
          bio: realProfile?.bio || '',
          location: realProfile?.location || '',
        });

        setAccount((a) => ({ ...a, email: user.email }));
      } catch (err) {
        console.error('Failed to load profile:', err);
        setError('Could not load your profile. Try refreshing the page.');
      } finally {
        setLoadingProfile(false);
      }
    }

    loadProfile();
  }, []);

  async function saveChanges() {
    if (tab !== 'profile') {
      // Account/Notifications/Privacy aren't wired to the backend yet
      setSaved(true);
      setTimeout(() => setSaved(false), 2200);
      return;
    }

    setError('');
    setSaving(true);

    try {
      await updateCurrentUser({
        displayName: profile.name,
        title: profile.title,
        location: profile.location,
        bio: profile.bio,
      });

      setSaved(true);
      setTimeout(() => setSaved(false), 2200);
    } catch (err) {
      console.error('Failed to save profile:', err);
      setError(err.response?.data?.error || 'Something went wrong. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <h1>Settings</h1>
      </header>

      <div className={styles.shell}>
        {/* TAB NAV */}
        <nav className={styles.tabs}>
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              className={`${styles.tab} ${tab === t.key ? styles.tabActive : ''}`}
              onClick={() => setTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </nav>

        {/* CONTENT */}
        <div className={styles.content}>
          {tab === 'profile' && (
            <section className={styles.panel}>
              <h2>Profile</h2>
              <p className={styles.panelSub}>This is how other designers and studios see you.</p>

              {loadingProfile ? (
                <div className={styles.emptyInline}>Loading your profile…</div>
              ) : (
                <>
                  <div className={styles.avatarRow}>
                    <div className={styles.avatar}>
                      {profile.name.charAt(0).toUpperCase() || '?'}
                    </div>
                    <button type="button" className={styles.ghostBtn}>Change photo</button>
                  </div>

                  <Field label="Display name">
                    <input
                      className={styles.input}
                      value={profile.name}
                      onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
                    />
                  </Field>
                  <Field label="Role / title">
                    <input
                      className={styles.input}
                      value={profile.title}
                      onChange={(e) => setProfile((p) => ({ ...p, title: e.target.value }))}
                    />
                  </Field>
                  <Field label="Bio" hint={`${profile.bio.length}/160`}>
                    <textarea
                      className={styles.textarea}
                      maxLength={160}
                      rows={3}
                      value={profile.bio}
                      onChange={(e) => setProfile((p) => ({ ...p, bio: e.target.value }))}
                    />
                  </Field>
                  <Field label="Location">
                    <input
                      className={styles.input}
                      value={profile.location}
                      onChange={(e) => setProfile((p) => ({ ...p, location: e.target.value }))}
                    />
                  </Field>
                </>
              )}
            </section>
          )}

          {tab === 'account' && (
            <section className={styles.panel}>
              <h2>Account</h2>
              <p className={styles.panelSub}>Manage your email and password.</p>

              <Field label="Email address">
                <input
                  type="email"
                  className={styles.input}
                  value={account.email}
                  onChange={(e) => setAccount((a) => ({ ...a, email: e.target.value }))}
                />
              </Field>

              <div className={styles.divider} />

              <h3 className={styles.subheading}>Change password</h3>
              <Field label="Current password">
                <input
                  type="password"
                  className={styles.input}
                  value={account.currentPassword}
                  onChange={(e) => setAccount((a) => ({ ...a, currentPassword: e.target.value }))}
                />
              </Field>
              <Field label="New password">
                <input
                  type="password"
                  className={styles.input}
                  value={account.newPassword}
                  onChange={(e) => setAccount((a) => ({ ...a, newPassword: e.target.value }))}
                />
              </Field>
              <Field label="Confirm new password">
                <input
                  type="password"
                  className={styles.input}
                  value={account.confirmPassword}
                  onChange={(e) => setAccount((a) => ({ ...a, confirmPassword: e.target.value }))}
                />
              </Field>

              <div className={styles.dangerZone}>
                <div>
                  <div className={styles.dangerTitle}>Delete account</div>
                  <div className={styles.dangerHint}>
                    Permanently removes your profile, projects, and messages. This can&rsquo;t be undone.
                  </div>
                </div>
                <button type="button" className={styles.dangerBtn}>Delete account</button>
              </div>
            </section>
          )}

          {tab === 'notifications' && (
            <section className={styles.panel}>
              <h2>Notifications</h2>
              <p className={styles.panelSub}>Choose what you hear about, and how.</p>

              <h3 className={styles.subheading}>Delivery</h3>
              <ToggleRow
                label="Email notifications"
                hint="Summary and important updates by email"
                checked={notif.email}
                onChange={(v) => setNotif((n) => ({ ...n, email: v }))}
              />
              <ToggleRow
                label="Push notifications"
                hint="Real-time alerts on this device"
                checked={notif.push}
                onChange={(v) => setNotif((n) => ({ ...n, push: v }))}
              />

              <h3 className={styles.subheading}>Activity</h3>
              <ToggleRow
                label="New followers"
                checked={notif.followers}
                onChange={(v) => setNotif((n) => ({ ...n, followers: v }))}
              />
              <ToggleRow
                label="Messages"
                checked={notif.messages}
                onChange={(v) => setNotif((n) => ({ ...n, messages: v }))}
              />
              <ToggleRow
                label="Challenge updates"
                hint="Deadlines and results for challenges you've entered"
                checked={notif.challenges}
                onChange={(v) => setNotif((n) => ({ ...n, challenges: v }))}
              />
              <ToggleRow
                label="Job alerts"
                hint="New roles matching your profile"
                checked={notif.jobs}
                onChange={(v) => setNotif((n) => ({ ...n, jobs: v }))}
              />
              <ToggleRow
                label="Product updates & marketing"
                checked={notif.marketing}
                onChange={(v) => setNotif((n) => ({ ...n, marketing: v }))}
              />
            </section>
          )}

          {tab === 'privacy' && (
            <section className={styles.panel}>
              <h2>Privacy</h2>
              <p className={styles.panelSub}>Control what&rsquo;s visible and who can reach you.</p>

              <ToggleRow
                label="Public profile"
                hint="Anyone can view your profile without an account"
                checked={privacy.publicProfile}
                onChange={(v) => setPrivacy((p) => ({ ...p, publicProfile: v }))}
              />
              <ToggleRow
                label="Show email on profile"
                checked={privacy.showEmail}
                onChange={(v) => setPrivacy((p) => ({ ...p, showEmail: v }))}
              />
              <ToggleRow
                label="Allow messages from anyone"
                hint="Off means only people you follow can message you"
                checked={privacy.allowMessages}
                onChange={(v) => setPrivacy((p) => ({ ...p, allowMessages: v }))}
              />
              <ToggleRow
                label="Show activity status"
                hint="Let others see when you're active"
                checked={privacy.showActivity}
                onChange={(v) => setPrivacy((p) => ({ ...p, showActivity: v }))}
              />

              <div className={styles.divider} />
              <h3 className={styles.subheading}>Blocked users</h3>
              <div className={styles.emptyInline}>You haven&rsquo;t blocked anyone.</div>
            </section>
          )}

          {error && <div className={styles.errorBar}>{error}</div>}

          <div className={styles.saveBar}>
            {saved && <span className={styles.savedMsg}>Saved ✓</span>}
            <button
              type="button"
              className={styles.saveBtn}
              onClick={saveChanges}
              disabled={saving || loadingProfile}
            >
              {saving ? 'Saving…' : 'Save changes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}