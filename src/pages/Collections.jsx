import { useMemo, useRef, useState } from 'react';
import styles from './Collections.module.css';

const IMG = {
  marble: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=400&auto=format&fit=crop',
  ceramics: 'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=400&auto=format&fit=crop',
  serif: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=400&auto=format&fit=crop',
  courtyard: 'https://images.unsplash.com/photo-1616627561950-9f746e330187?q=80&w=400&auto=format&fit=crop',
  vintner: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=400&auto=format&fit=crop',
  glass: 'https://images.unsplash.com/photo-1558655146-364adaf1fcc9?q=80&w=400&auto=format&fit=crop',
  transit: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?q=80&w=400&auto=format&fit=crop',
  wayfinding: 'https://images.unsplash.com/photo-1580927752452-89d86da3fa0a?q=80&w=400&auto=format&fit=crop',
  staircase: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?q=80&w=400&auto=format&fit=crop',
  laptop: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=400&auto=format&fit=crop',
};

let nextId = 1000;
const uid = () => nextId++;

const INITIAL_BOARDS = [
  {
    id: 1,
    name: 'Kitchen Inspo',
    items: [
      { id: uid(), title: 'Marble & Low Light', by: 'Amara Odu', img: IMG.marble },
      { id: uid(), title: 'Ceramics No. 04', by: 'Kenji Sato', img: IMG.ceramics },
      { id: uid(), title: 'Concrete Courtyard', by: 'Tomás Vega', img: IMG.courtyard },
    ],
  },
  {
    id: 2,
    name: 'Branding Refs',
    items: [
      { id: uid(), title: "Vintner's Mark", by: 'Elin Björk', img: IMG.vintner },
      { id: uid(), title: 'Glass in Transit', by: 'Noah Bright', img: IMG.glass },
      { id: uid(), title: 'Serif for Signage', by: 'Priya Nair', img: IMG.serif },
      { id: uid(), title: 'Ember Studio Identity', by: 'Theo Bellweather', img: IMG.laptop },
    ],
  },
  {
    id: 3,
    name: 'Wayfinding & Type',
    items: [
      { id: uid(), title: 'Studio Wayfinding System', by: 'Rowan Achebe', img: IMG.wayfinding },
      { id: uid(), title: 'Reimagine the Transit Pass', by: 'Yuki Tanabe', img: IMG.transit },
    ],
  },
  {
    id: 4,
    name: 'Just Saved',
    items: [
      { id: uid(), title: 'Structures that breathe light', by: 'Curator\u2019s Pick', img: IMG.staircase },
    ],
  },
];

function BoardCover({ items }) {
  const slots = [items[0], items[1], items[2], items[3]];
  return (
    <div className={styles.cover}>
      {slots.map((it, i) => (
        <div
          key={i}
          className={styles.coverCell}
          style={it ? { backgroundImage: `url('${it.img}')` } : undefined}
        />
      ))}
    </div>
  );
}

export default function Collections() {
  const [boards, setBoards] = useState(INITIAL_BOARDS);
  const [openId, setOpenId] = useState(null);
  const [creating, setCreating] = useState(false);
  const [draftName, setDraftName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState('');
  const newInputRef = useRef(null);

  const openBoard = useMemo(() => boards.find((b) => b.id === openId) || null, [boards, openId]);

  function startCreate() {
    setCreating(true);
    setDraftName('');
    setTimeout(() => newInputRef.current?.focus(), 0);
  }

  function commitCreate() {
    const name = draftName.trim();
    if (name) {
      const board = { id: uid(), name, items: [] };
      setBoards((prev) => [board, ...prev]);
      setOpenId(board.id);
    }
    setCreating(false);
    setDraftName('');
  }

  function startRename(board) {
    setEditingId(board.id);
    setEditingName(board.name);
  }

  function commitRename(id) {
    const name = editingName.trim();
    if (name) {
      setBoards((prev) => prev.map((b) => (b.id === id ? { ...b, name } : b)));
    }
    setEditingId(null);
  }

  function deleteBoard(id) {
    const board = boards.find((b) => b.id === id);
    if (!board) return;
    if (!window.confirm(`Delete "${board.name}"? This can't be undone.`)) return;
    setBoards((prev) => prev.filter((b) => b.id !== id));
    if (openId === id) setOpenId(null);
  }

  function removeItem(boardId, itemId) {
    setBoards((prev) =>
      prev.map((b) =>
        b.id === boardId ? { ...b, items: b.items.filter((it) => it.id !== itemId) } : b
      )
    );
  }

  // ---------- DETAIL VIEW ----------
  if (openBoard) {
    return (
      <div className={styles.page}>
        <button type="button" className={styles.backBtn} onClick={() => setOpenId(null)}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          All collections
        </button>

        <header className={styles.detailHead}>
          <div>
            {editingId === openBoard.id ? (
              <input
                autoFocus
                className={styles.renameInput}
                value={editingName}
                onChange={(e) => setEditingName(e.target.value)}
                onBlur={() => commitRename(openBoard.id)}
                onKeyDown={(e) => e.key === 'Enter' && commitRename(openBoard.id)}
              />
            ) : (
              <h1 onClick={() => startRename(openBoard)} title="Click to rename">
                {openBoard.name}
              </h1>
            )}
            <p className={styles.sub}>{openBoard.items.length} saved</p>
          </div>

          <div className={styles.detailActions}>
            <button type="button" className={styles.ghostBtn} onClick={() => startRename(openBoard)}>
              Rename
            </button>
            <button type="button" className={styles.dangerBtn} onClick={() => deleteBoard(openBoard.id)}>
              Delete
            </button>
          </div>
        </header>

        {openBoard.items.length === 0 ? (
          <div className={styles.empty}>Nothing saved to this collection yet.</div>
        ) : (
          <div className={styles.itemGrid}>
            {openBoard.items.map((it) => (
              <article key={it.id} className={styles.itemCard}>
                <div className={styles.itemThumb} style={{ backgroundImage: `url('${it.img}')` }}>
                  <button
                    type="button"
                    className={styles.removeBtn}
                    title="Remove from collection"
                    onClick={() => removeItem(openBoard.id, it.id)}
                  >
                    ×
                  </button>
                </div>
                <div className={styles.itemBody}>
                  <h4>{it.title}</h4>
                  <p>{it.by}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    );
  }

  // ---------- BOARD GRID VIEW ----------
  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <div>
          <h1>
            Your <em>collections</em>
          </h1>
          <p className={styles.sub}>{boards.length} boards · {boards.reduce((n, b) => n + b.items.length, 0)} saved items</p>
        </div>
        <button type="button" className={styles.newBtn} onClick={startCreate}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12h14" />
          </svg>
          New collection
        </button>
      </header>

      <div className={styles.grid}>
        {creating && (
          <div className={styles.newCard}>
            <input
              ref={newInputRef}
              className={styles.newInput}
              placeholder="Collection name…"
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              onBlur={commitCreate}
              onKeyDown={(e) => {
                if (e.key === 'Enter') commitCreate();
                if (e.key === 'Escape') setCreating(false);
              }}
            />
          </div>
        )}

        {boards.map((b) => (
          <article key={b.id} className={styles.card}>
            <div className={styles.cardClick} onClick={() => setOpenId(b.id)}>
              <BoardCover items={b.items} />
            </div>
            <div className={styles.cardFoot}>
              {editingId === b.id ? (
                <input
                  autoFocus
                  className={styles.renameInputSmall}
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  onBlur={() => commitRename(b.id)}
                  onKeyDown={(e) => e.key === 'Enter' && commitRename(b.id)}
                />
              ) : (
                <div className={styles.cardFootText} onClick={() => setOpenId(b.id)}>
                  <h3>{b.name}</h3>
                  <p>{b.items.length} saved</p>
                </div>
              )}

              <div className={styles.cardMenu}>
                <button type="button" title="Rename" onClick={() => startRename(b)}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z" />
                  </svg>
                </button>
                <button type="button" title="Delete" onClick={() => deleteBoard(b.id)}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 6h18M8 6V4a1 1 0 011-1h6a1 1 0 011 1v2m2 0-1 14a1 1 0 01-1 1H7a1 1 0 01-1-1L5 6" />
                  </svg>
                </button>
              </div>
            </div>
          </article>
        ))}

        {boards.length === 0 && !creating && (
          <div className={styles.empty}>No collections yet — create your first one.</div>
        )}
      </div>
    </div>
  );
}