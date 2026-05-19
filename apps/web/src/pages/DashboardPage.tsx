import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, LayoutGrid, List, Trash2, RefreshCw } from 'lucide-react';
import { useBookmarks, activeFolders } from '@shelfmarks/shared';
import { BookmarkList, SearchBar, AddBookmarkModal } from '@shelfmarks/ui';

export function DashboardPage() {
  const { bookmarks, data, isLoading, isFetching, addBookmark, deleteBookmark, deleteManyBookmarks } =
    useBookmarks();
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [activeFolderId, setActiveFolderId] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [showAddModal, setShowAddModal] = useState(false);

  const folders = data ? activeFolders(data) : [];

  const filtered = useMemo(() => {
    let result = bookmarks;
    if (activeFolderId !== null) {
      result = result.filter((b) => b.folderId === activeFolderId);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.url.toLowerCase().includes(q) ||
          b.tags.some((t) => t.toLowerCase().includes(q)),
      );
    }
    return result;
  }, [bookmarks, search, activeFolderId]);

  function handleSelect(id: string, checked: boolean) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  function handleDeleteSelected() {
    deleteManyBookmarks.mutate([...selectedIds]);
    setSelectedIds(new Set());
  }

  const iconBtnStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 7,
    borderRadius: 6,
    border: '1px solid #e5e7eb',
    background: '#fff',
    cursor: 'pointer',
    color: '#374151',
  };

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <div style={{ flex: 1 }}>
          <SearchBar value={search} onChange={setSearch} />
        </div>

        <button style={iconBtnStyle} onClick={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')} title="Toggle view">
          {viewMode === 'list' ? <LayoutGrid size={18} /> : <List size={18} />}
        </button>

        {isFetching && (
          <span style={{ color: '#9ca3af', display: 'flex', alignItems: 'center' }}>
            <RefreshCw size={14} style={{ animation: 'spin 1s linear infinite' }} />
          </span>
        )}

        <button
          onClick={() => setShowAddModal(true)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 14px',
            borderRadius: 6,
            border: 'none',
            backgroundColor: '#2563eb',
            color: '#fff',
            cursor: 'pointer',
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          <Plus size={16} />
          Add
        </button>
      </div>

      {/* Folder tabs */}
      {folders.length > 0 && (
        <div style={{ display: 'flex', gap: 6, marginBottom: 16, flexWrap: 'wrap' }}>
          <FolderTab label="All" active={activeFolderId === null} onClick={() => setActiveFolderId(null)} />
          {folders.map((f) => (
            <FolderTab key={f.id} label={f.name} active={activeFolderId === f.id} onClick={() => setActiveFolderId(f.id)} />
          ))}
        </div>
      )}

      {/* Bulk action bar */}
      <AnimatePresence>
        {selectedIds.size > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '10px 14px',
              marginBottom: 12,
              borderRadius: 8,
              backgroundColor: '#eff6ff',
              border: '1px solid #bfdbfe',
            }}
          >
            <span style={{ fontSize: 13, color: '#1e40af', fontWeight: 500 }}>
              {selectedIds.size} selected
            </span>
            <button
              onClick={handleDeleteSelected}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                padding: '5px 10px',
                borderRadius: 5,
                border: 'none',
                backgroundColor: '#ef4444',
                color: '#fff',
                cursor: 'pointer',
                fontSize: 13,
              }}
            >
              <Trash2 size={13} />
              Delete
            </button>
            <button
              onClick={() => setSelectedIds(new Set())}
              style={{
                padding: '5px 10px',
                borderRadius: 5,
                border: '1px solid #bfdbfe',
                background: '#fff',
                cursor: 'pointer',
                fontSize: 13,
                color: '#374151',
              }}
            >
              Clear
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bookmark list */}
      {isLoading ? (
        <div style={{ textAlign: 'center', padding: '48px 24px', color: '#9ca3af', fontSize: 14 }}>
          Loading bookmarks…
        </div>
      ) : (
        <BookmarkList
          bookmarks={filtered}
          onDelete={(id) => deleteBookmark.mutate(id)}
          selectedIds={selectedIds}
          onSelect={handleSelect}
          gridView={viewMode === 'grid'}
        />
      )}

      <AddBookmarkModal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={(data) => addBookmark.mutate(data)}
        folders={folders}
      />

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

function FolderTab({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '4px 12px',
        borderRadius: 20,
        border: `1px solid ${active ? '#2563eb' : '#e5e7eb'}`,
        background: active ? '#2563eb' : '#fff',
        color: active ? '#fff' : '#374151',
        cursor: 'pointer',
        fontSize: 13,
        fontWeight: active ? 600 : 400,
      }}
    >
      {label}
    </button>
  );
}
