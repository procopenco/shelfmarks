import { AnimatePresence } from 'framer-motion';
import type { Bookmark } from '@shelfmarks/shared';
import { BookmarkCard } from './BookmarkCard';

interface Props {
  bookmarks: Bookmark[];
  onDelete?: (id: string) => void;
  selectedIds?: Set<string>;
  onSelect?: (id: string, checked: boolean) => void;
  gridView?: boolean;
}

export function BookmarkList({ bookmarks, onDelete, selectedIds, onSelect, gridView }: Props) {
  if (bookmarks.length === 0) {
    return (
      <div
        style={{
          textAlign: 'center',
          padding: '48px 24px',
          color: '#9ca3af',
          fontSize: 14,
        }}
      >
        No bookmarks yet. Add one to get started.
      </div>
    );
  }

  return (
    <div
      style={
        gridView
          ? {
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: 12,
            }
          : { display: 'flex', flexDirection: 'column', gap: 8 }
      }
    >
      <AnimatePresence>
        {bookmarks.map((b) => (
          <BookmarkCard
            key={b.id}
            bookmark={b}
            onDelete={onDelete}
            selected={selectedIds?.has(b.id)}
            onSelect={onSelect}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
