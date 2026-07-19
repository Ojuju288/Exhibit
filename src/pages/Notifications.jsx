import styles from './Notifications.module.css';

const ICONS = {
  like: <path d="M12 21s-6.7-4.35-9.3-8.1C.9 10.1 1.7 6.6 4.7 5.2c2.2-1 4.6-.3 6 1.5.5.6 1.3.6 1.8 0 1.4-1.8 3.8-2.5 6-1.5 3 1.4 3.8 4.9 2 7.7C18.7 16.65 12 21 12 21Z" />,
  follow: <><circle cx="9" cy="8" r="3.2" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /><path d="M19 8v6M16 11h6" /></>,
  comment: <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />,
  trophy: <><path d="M8 21h8M12 17v4M6 4h12l-1 6a5 5 0 01-10 0z" /><path d="M6 6H4a2 2 0 002 4M18 6h2a2 2 0 01-2 4" /></>,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="1.5" /><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" /></>,
  at: <><circle cx="12" cy="12" r="4" /><path d="M16 12v1.5a2.5 2.5 0 005 0V12a9 9 0 10-4 7.5" /></>,
};

function Icon({ name }) {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      {ICONS[name]}
    </svg>
  );
}

const NOTIFICATIONS = [
  {
    id: 1, type: 'like', unread: true, group: 'Today', time: '2 hours ago',
    text: <><b>Priya Nair</b> favorited your project <b>"Marble &amp; Low Light."</b></>,
  },
  {
    id: 2, type: 'trophy', unread: true, group: 'Today', time: '3 hours ago',
    text: <>Your entry placed <b>2nd</b> in <b>Studio Wayfinding System.</b></>,
  },
  {
    id: 3, type: 'follow', unread: true, group: 'Today', time: '5 hours ago',
    text: <><b>Kenji Sato</b> started following you.</>,
  },
  {
    id: 4, type: 'briefcase', unread: true, group: 'This week', time: 'Yesterday',
    text: <><b>Vantage Studio</b> invited you to apply for <b>Senior Product Designer.</b></>,
  },
  {
    id: 5, type: 'comment', unread: true, group: 'This week', time: '2 days ago',
    text: <><b>Elin Bj\u00f6rk</b> commented on <b>"Ceramics No. 04":</b> "the glaze on this is incredible"</>,
  },
  {
    id: 6, type: 'like', unread: false, group: 'This week', time: '3 days ago',
    text: <><b>Tom\u00e1s Vega</b> and <b>11 others</b> liked <b>"Serif for Signage."</b></>,
  },
  {
    id: 7, type: 'at', unread: false, group: 'This week', time: '4 days ago',
    text: <><b>Amara Odu</b> mentioned you in a comment on <b>"Concrete Courtyard."</b></>,
  },
  {
    id: 8, type: 'trophy', unread: false, group: 'Earlier', time: 'Jul 3',
    text: <>The challenge <b>"A Typeface for Small Print"</b> is closing in 2 days \u2014 you haven\u2019t entered yet.</>,
  },
  {
    id: 9, type: 'follow', unread: false, group: 'Earlier', time: 'Jun 30',
    text: <><b>Rowan Achebe</b> and <b>3 others</b> started following you.</>,
  },
  {
    id: 10, type: 'briefcase', unread: false, group: 'Earlier', time: 'Jun 27',
    text: <>Your application to <b>Ferra Labs</b> was viewed by the hiring team.</>,
  },
];

const GROUP_ORDER = ['Today', 'This week', 'Earlier'];

export default function Notifications() {
  const unreadCount = NOTIFICATIONS.filter((n) => n.unread).length;

  const grouped = GROUP_ORDER.map((g) => ({
    label: g,
    items: NOTIFICATIONS.filter((n) => n.group === g),
  })).filter((g) => g.items.length > 0);

  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <h1>
          Notifications{unreadCount > 0 && <span className={styles.unreadPill}>{unreadCount} unread</span>}
        </h1>
      </header>

      <div className={styles.feed}>
        {grouped.map((g) => (
          <section key={g.label} className={styles.group}>
            <div className={styles.groupLabel}>{g.label}</div>
            {g.items.map((n) => (
              <div key={n.id} className={`${styles.row} ${n.unread ? styles.unread : ''}`}>
                <div className={`${styles.iconWrap} ${styles['type_' + n.type]}`}>
                  <Icon name={n.type} />
                </div>
                <p className={styles.text}>{n.text}</p>
                <div className={styles.right}>
                  <time className={styles.time}>{n.time}</time>
                  {n.unread && <span className={styles.dot} />}
                </div>
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}