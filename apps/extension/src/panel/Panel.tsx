import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, LogOut, RefreshCw } from 'lucide-react';
import { useBookmarks, activeFolders } from '@shelfmarks/shared';
import type { CloudProvider } from '@shelfmarks/shared';
import { BookmarkList, SearchBar, AddBookmarkModal } from '@shelfmarks/ui';
import { useExtensionAuth } from './ExtensionAuthAdapter';

export function Panel() {
  const { isAuthenticated, login, logout, provider } = useExtensionAuth();

  if (!isAuthenticated) {
    return <LoginView onLogin={login} />;
  }

  return <BookmarkView onLogout={logout} provider={provider} />;
}

function LoginView({ onLogin }: { onLogin: (p: CloudProvider) => void }) {
  const [loading, setLoading] = useState<CloudProvider | null>(null);

  async function handle(p: CloudProvider) {
    setLoading(p);
    try {
      await onLogin(p);
    } finally {
      setLoading(null);
    }
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        padding: 24,
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ width: '100%', maxWidth: 320, textAlign: 'center' }}
      >
        <h1 style={{ margin: '0 0 6px', fontSize: 20, fontWeight: 800, color: '#111827' }}>Shelfmarks</h1>
        <p style={{ margin: '0 0 24px', fontSize: 13, color: '#6b7280' }}>Connect your cloud storage</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <LoginButton label="Google Drive" loading={loading === 'google'} onClick={() => handle('google')} />
          <LoginButton label="OneDrive" loading={loading === 'onedrive'} onClick={() => handle('onedrive')} />
        </div>
      </motion.div>
    </div>
  );
}

function LoginButton({ label, loading, onClick }: { label: string; loading: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      style={{
        padding: '10px 16px',
        borderRadius: 8,
        border: '1px solid #e5e7eb',
        background: '#fff',
        cursor: loading ? 'not-allowed' : 'pointer',
        fontSize: 13,
        fontWeight: 600,
        color: loading ? '#9ca3af' : '#374151',
      }}
    >
      {loading ? 'Connecting…' : label}
    </button>
  );
}

function BookmarkView({
  onLogout,
  provider,
}: {
  onLogout: () => void;
  provider: CloudProvider | null;
}) {
  const { bookmarks, data, isLoading, isFetching, addBookmark, deleteBookmark } = useBookmarks();
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [quickSaveLoading, setQuickSaveLoading] = useState(false);

  const folders = data ? activeFolders(data) : [];

  const filtered = useMemo(() => {
    if (!search.trim()) return bookmarks;
    const q = search.toLowerCase();
    return bookmarks.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.url.toLowerCase().includes(q) ||
        b.tags.some((t) => t.toLowerCase().includes(q)),
    );
  }, [bookmarks, search]);

  async function handleQuickSave() {
    setQuickSaveLoading(true);
    try {
      const tabs = await new Promise<chrome.tabs.Tab[]>((resolve) =>
        chrome.tabs.query({ active: true, currentWindow: true }, resolve),
      );
      const tab = tabs[0];
      if (!tab) return;
      addBookmark.mutate({
        url: tab.url ?? '',
        title: tab.title ?? tab.url ?? '',
        tags: [],
        folderId: null,
        favicon: tab.favIconUrl,
      });
    } finally {
      setQuickSaveLoading(false);
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ padding: '12px 12px 8px', borderBottom: '1px solid #f0f0f0', backgroundColor: '#fff', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: '#111827' }}>Shelfmarks</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            {isFetching && <RefreshCw size={12} color="#9ca3af" style={{ animation: 'spin 1s linear infinite' }} />}
            <button
              onClick={onLogout}
              title={`Disconnect ${provider === 'google' ? 'Google Drive' : 'OneDrive'}`}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af', padding: 2 }}
            >
              <LogOut size={14} />
            </button>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <div style={{ flex: 1 }}>
            <SearchBar value={search} onChange={setSearch} placeholder="Search…" />
          </div>
          <button
            onClick={handleQuickSave}
            disabled={quickSaveLoading}
            title="Save current tab"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 10px',
              borderRadius: 8,
              border: 'none',
              backgroundColor: '#2563eb',
              color: '#fff',
              cursor: quickSaveLoading ? 'not-allowed' : 'pointer',
              flexShrink: 0,
            }}
          >
            <Plus size={16} />
          </button>
        </div>
      </div>

      {/* Bookmark list */}
      <div style={{ flex: 1, overflow: 'auto', padding: '8px 8px' }}>
        {isLoading ? (
          <div style={{ textAlign: 'center', padding: '32px 16px', color: '#9ca3af', fontSize: 13 }}>
            Loading…
          </div>
        ) : (
          <BookmarkList
            bookmarks={filtered}
            onDelete={(id) => deleteBookmark.mutate(id)}
          />
        )}
      </div>

      <button
        onClick={() => setShowAdd(true)}
        style={{
          margin: '0 8px 8px',
          padding: '9px',
          borderRadius: 8,
          border: '1px dashed #d1d5db',
          background: 'transparent',
          color: '#6b7280',
          cursor: 'pointer',
          fontSize: 13,
          flexShrink: 0,
        }}
      >
        + Add bookmark manually
      </button>

      <AddBookmarkModal
        open={showAdd}
        onClose={() => setShowAdd(false)}
        onAdd={(data) => addBookmark.mutate(data)}
        folders={folders}
      />

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
