import { motion } from 'framer-motion';
import { ExternalLink, Trash2 } from 'lucide-react';
import type { Bookmark } from '@shelfmarks/shared';
import { TagBadge } from './TagBadge';

interface Props {
  bookmark: Bookmark;
  onDelete?: (id: string) => void;
  selected?: boolean;
  onSelect?: (id: string, checked: boolean) => void;
}

export function BookmarkCard({ bookmark, onDelete, selected, onSelect }: Props) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.18 }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: 12,
          padding: 12,
          borderRadius: 8,
          backgroundColor: selected ? '#eff6ff' : '#ffffff',
          boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.05)',
          transition: 'box-shadow 0.15s ease',
          border: `1px solid ${selected ? '#bfdbfe' : '#f0f0f0'}`,
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLDivElement).style.boxShadow =
            '0 4px 12px rgba(0,0,0,0.12), 0 2px 4px rgba(0,0,0,0.08)';
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLDivElement).style.boxShadow =
            '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.05)';
        }}
      >
        {onSelect && (
          <input
            type="checkbox"
            checked={!!selected}
            onChange={(e) => onSelect(bookmark.id, e.target.checked)}
            style={{ marginTop: 2, flexShrink: 0, cursor: 'pointer' }}
          />
        )}
        {bookmark.favicon && (
          <img
            src={bookmark.favicon}
            width={16}
            height={16}
            style={{ marginTop: 2, flexShrink: 0, borderRadius: 2 }}
            alt=""
          />
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
            <span
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: '#111827',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                flex: 1,
              }}
            >
              {bookmark.title}
            </span>
            <a
              href={bookmark.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#9ca3af', flexShrink: 0 }}
            >
              <ExternalLink size={12} />
            </a>
          </div>
          <span
            style={{
              fontSize: 12,
              color: '#6b7280',
              display: 'block',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {bookmark.url}
          </span>
          {bookmark.tags.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 6 }}>
              {bookmark.tags.map((tag) => (
                <TagBadge key={tag} tag={tag} />
              ))}
            </div>
          )}
        </div>
        {onDelete && (
          <button
            onClick={() => onDelete(bookmark.id)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#d1d5db',
              padding: 2,
              borderRadius: 4,
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = '#ef4444';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = '#d1d5db';
            }}
          >
            <Trash2 size={16} />
          </button>
        )}
      </div>
    </motion.div>
  );
}
