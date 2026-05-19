import { useQueryClient } from '@tanstack/react-query';
import { LogOut, Database, RefreshCw } from 'lucide-react';
import { useAuth, BOOKMARKS_QUERY_KEY } from '@shelfmarks/shared';

export function SettingsPage() {
  const { provider, logout } = useAuth();
  const qc = useQueryClient();

  function handlePurgeTombstones() {
    // Force a fresh fetch which runs mergeFn and purges expired tombstones
    qc.invalidateQueries({ queryKey: BOOKMARKS_QUERY_KEY });
  }

  const cardStyle: React.CSSProperties = {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: '20px 24px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
    border: '1px solid #f0f0f0',
    marginBottom: 16,
  };

  return (
    <div style={{ maxWidth: 560 }}>
      <h1 style={{ margin: '0 0 24px', fontSize: 22, fontWeight: 800, color: '#111827' }}>Settings</h1>

      <div style={cardStyle}>
        <h2 style={{ margin: '0 0 12px', fontSize: 15, fontWeight: 700, color: '#111827' }}>
          Cloud Storage
        </h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <Database size={16} color="#6b7280" />
          <span style={{ fontSize: 14, color: '#374151' }}>
            Connected to:{' '}
            <strong>
              {provider === 'google' ? 'Google Drive' : provider === 'onedrive' ? 'Microsoft OneDrive' : 'None'}
            </strong>
          </span>
        </div>
        <button
          onClick={() => logout()}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 14px',
            borderRadius: 6,
            border: '1px solid #fca5a5',
            backgroundColor: '#fff5f5',
            color: '#dc2626',
            cursor: 'pointer',
            fontSize: 14,
            fontWeight: 500,
          }}
        >
          <LogOut size={15} />
          Disconnect
        </button>
      </div>

      <div style={cardStyle}>
        <h2 style={{ margin: '0 0 8px', fontSize: 15, fontWeight: 700, color: '#111827' }}>
          Sync
        </h2>
        <p style={{ margin: '0 0 16px', fontSize: 13, color: '#6b7280' }}>
          Bookmarks sync every 30 seconds. Deleted bookmarks are kept as tombstones for 7 days
          before being purged automatically.
        </p>
        <button
          onClick={handlePurgeTombstones}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 14px',
            borderRadius: 6,
            border: '1px solid #e5e7eb',
            backgroundColor: '#fff',
            color: '#374151',
            cursor: 'pointer',
            fontSize: 14,
          }}
        >
          <RefreshCw size={15} />
          Force sync now
        </button>
      </div>

      <div style={cardStyle}>
        <h2 style={{ margin: '0 0 8px', fontSize: 15, fontWeight: 700, color: '#111827' }}>About</h2>
        <p style={{ margin: 0, fontSize: 13, color: '#6b7280', lineHeight: 1.6 }}>
          Shelfmarks v0.1.0 — Bring Your Own Cloud bookmark manager.
          <br />
          Data is stored in your personal cloud storage. Shelfmarks never sees your bookmarks.
        </p>
      </div>
    </div>
  );
}
