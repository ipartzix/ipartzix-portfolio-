import { useState, useEffect, useRef } from 'react';
import { Search } from 'lucide-react';
import { SEARCH_ITEMS } from '../data/portfolioData';

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef(null);

  const filtered = SEARCH_ITEMS.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase().trim()) ||
      item.category.toLowerCase().includes(query.toLowerCase().trim())
  );

  useEffect(() => {
    if (open) {
      document.body.classList.add('modal-open');
      setQuery('');
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    } else {
      document.body.classList.remove('modal-open');
    }
    return () => document.body.classList.remove('modal-open');
  }, [open]);

  if (!open) return null;

  const executeLink = (link) => {
    onClose();
    if (link.startsWith('#')) {
      document.querySelector(link)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.open(link, '_blank', 'noreferrer');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowDown' && filtered.length) {
      e.preventDefault();
      setSelectedIdx((prev) => (prev + 1) % filtered.length);
    } else if (e.key === 'ArrowUp' && filtered.length) {
      e.preventDefault();
      setSelectedIdx((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter' && filtered[selectedIdx]) {
      e.preventDefault();
      executeLink(filtered[selectedIdx].link);
    }
  };

  return (
    <div
      className="cmd-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Quick Search Modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="cmd-modal-box" onKeyDown={handleKeyDown}>
        <div className="cmd-input-wrapper">
          <Search size={18} color="var(--accent-cyan)" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIdx(0);
            }}
            placeholder="Search Banking Intent, LoRA, LeafScanAI, VoidChat, Publications..."
          />
          <span className="kbd-badge">ESC</span>
        </div>

        <div className="cmd-results">
          {filtered.length === 0 ? (
            <div style={{ padding: '1rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              No matching results found
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                type="button"
                key={item.title}
                className={`cmd-item ${idx === selectedIdx ? 'selected' : ''}`}
                onClick={() => executeLink(item.link)}
              >
                <span>{item.title}</span>
                <span className="cmd-item-badge">{item.category}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
