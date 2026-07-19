import { useEffect, useMemo, useRef, useState } from 'react';
import styles from './Messages.module.css';

const INITIAL_CONVERSATIONS = [
  {
    id: 1, name: 'Priya Nair', initial: 'P', role: 'Type designer', unread: 2,
    messages: [
      { id: 1, from: 'them', text: "Hey! Loved your entry in the transit pass challenge \u2014 the grid system especially.", time: '10:02 AM' },
      { id: 2, from: 'me', text: 'Thank you! Took a few tries to get the tap zones feeling right.', time: '10:14 AM' },
      { id: 3, from: 'them', text: "Would you be open to collaborating on a type pairing for it? I think Fine Print Serif could work well for the fare tiers.", time: '10:16 AM' },
      { id: 4, from: 'them', text: 'No pressure at all, just thought I\u2019d ask before the deadline.', time: '10:16 AM' },
    ],
  },
  {
    id: 2, name: 'Vantage Studio', initial: 'V', role: 'Hiring \u00b7 Senior Product Designer', unread: 1,
    messages: [
      { id: 1, from: 'them', text: 'Hi! We reviewed your application and would love to set up a first call this week.', time: 'Yesterday' },
      { id: 2, from: 'them', text: 'Does Thursday afternoon work on your end?', time: 'Yesterday' },
    ],
  },
  {
    id: 3, name: 'Kenji Sato', initial: 'K', role: 'Product designer', unread: 0,
    messages: [
      { id: 1, from: 'me', text: 'Just saw the Ferra Labs interview piece \u2014 great read.', time: 'Mon' },
      { id: 2, from: 'them', text: "Right? That bit about skipping status meetings stuck with me.", time: 'Mon' },
      { id: 3, from: 'me', text: 'Same. Might try it with my own team next sprint.', time: 'Mon' },
    ],
  },
  {
    id: 4, name: 'Elin Bj\u00f6rk', initial: 'E', role: 'Branding', unread: 0,
    messages: [
      { id: 1, from: 'them', text: 'Following you back \u2014 the ceramics series is gorgeous.', time: 'Sat' },
    ],
  },
  {
    id: 5, name: 'Rowan Achebe', initial: 'R', role: 'Wayfinding', unread: 0,
    messages: [
      { id: 1, from: 'me', text: 'Congrats on placing in the wayfinding challenge!', time: 'Jul 3' },
      { id: 2, from: 'them', text: 'Thank you! Your entry was tough competition.', time: 'Jul 3' },
    ],
  },
];

function timeNow() {
  return new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

export default function Messages() {
  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
  const [activeId, setActiveId] = useState(INITIAL_CONVERSATIONS[0].id);
  const [draft, setDraft] = useState('');
  const scrollRef = useRef(null);

  const active = useMemo(
    () => conversations.find((c) => c.id === activeId) || null,
    [conversations, activeId]
  );

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [active?.messages.length, activeId]);

  function openConversation(id) {
    setActiveId(id);
    setConversations((prev) => prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c)));
  }

  function send() {
    const text = draft.trim();
    if (!text || !active) return;
    setConversations((prev) =>
      prev.map((c) =>
        c.id === active.id
          ? { ...c, messages: [...c.messages, { id: c.messages.length + 1, from: 'me', text, time: timeNow() }] }
          : c
      )
    );
    setDraft('');
  }

  const totalUnread = conversations.reduce((n, c) => n + c.unread, 0);

  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <h1>
          Messages{totalUnread > 0 && <span className={styles.unreadPill}>{totalUnread} new</span>}
        </h1>
      </header>

      <div className={styles.shell}>
        {/* CONVERSATION LIST */}
        <aside className={styles.list}>
          {conversations.map((c) => {
            const last = c.messages[c.messages.length - 1];
            return (
              <button
                key={c.id}
                type="button"
                className={`${styles.convo} ${c.id === activeId ? styles.convoActive : ''}`}
                onClick={() => openConversation(c.id)}
              >
                <div className={styles.avatar}>{c.initial}</div>
                <div className={styles.convoBody}>
                  <div className={styles.convoTop}>
                    <span className={styles.convoName}>{c.name}</span>
                    <span className={styles.convoTime}>{last?.time}</span>
                  </div>
                  <div className={styles.convoPreview}>
                    {last?.from === 'me' ? 'You: ' : ''}
                    {last?.text}
                  </div>
                </div>
                {c.unread > 0 && <span className={styles.badge}>{c.unread}</span>}
              </button>
            );
          })}
        </aside>

        {/* ACTIVE THREAD */}
        <section className={styles.thread}>
          {!active ? (
            <div className={styles.empty}>Select a conversation.</div>
          ) : (
            <>
              <div className={styles.threadHead}>
                <div className={styles.avatar}>{active.initial}</div>
                <div>
                  <div className={styles.threadName}>{active.name}</div>
                  <div className={styles.threadRole}>{active.role}</div>
                </div>
              </div>

              <div className={styles.messages} ref={scrollRef}>
                {active.messages.map((m) => (
                  <div key={m.id} className={`${styles.bubbleRow} ${m.from === 'me' ? styles.fromMe : ''}`}>
                    <div className={styles.bubble}>
                      {m.text}
                      <span className={styles.bubbleTime}>{m.time}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.composer}>
                <input
                  type="text"
                  placeholder={`Message ${active.name}\u2026`}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && send()}
                />
                <button type="button" className={styles.sendBtn} onClick={send} disabled={!draft.trim()}>
                  Send
                </button>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}