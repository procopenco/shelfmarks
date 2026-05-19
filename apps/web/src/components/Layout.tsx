import { type ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { Bookmark, Settings } from 'lucide-react';
import { useBookmarks } from '@shelfmarks/shared';
import { FolderTree } from '@shelfmarks/ui';
import { activeFolders } from '@shelfmarks/shared';

interface Props {
  children: ReactNode;
}

const navLinkStyle = (isActive: boolean): React.CSSProperties => ({
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  padding: '8px 12px',
  borderRadius: 6,
  textDecoration: 'none',
  fontSize: 14,
  fontWeight: 500,
  color: isActive ? '#2563eb' : '#374151',
  backgroundColor: isActive ? '#eff6ff' : 'transparent',
});

export function Layout({ children }: Props) {
  const { data } = useBookmarks();
  const folders = data ? activeFolders(data) : [];

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', backgroundColor: '#f9fafb' }}>
      {/* Sidebar */}
      <aside
        style={{
          width: 240,
          flexShrink: 0,
          backgroundColor: '#fff',
          borderRight: '1px solid #f0f0f0',
          display: 'flex',
          flexDirection: 'column',
          padding: '20px 12px',
          gap: 4,
          overflowY: 'auto',
        }}
      >
        <div style={{ marginBottom: 20, paddingLeft: 8 }}>
          <span style={{ fontSize: 18, fontWeight: 800, color: '#111827', letterSpacing: -0.5 }}>
            Shelfmarks
          </span>
        </div>

        <NavLink to="/bookmarks" style={({ isActive }) => navLinkStyle(isActive)}>
          <Bookmark size={16} />
          Bookmarks
        </NavLink>

        <NavLink to="/settings" style={({ isActive }) => navLinkStyle(isActive)}>
          <Settings size={16} />
          Settings
        </NavLink>

        {folders.length > 0 && (
          <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid #f0f0f0' }}>
            <span style={{ fontSize: 11, fontWeight: 600, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: 0.5, paddingLeft: 8, display: 'block', marginBottom: 6 }}>
              Folders
            </span>
            <FolderTree
              folders={folders}
              activeFolderId={null}
              onSelect={() => {}}
            />
          </div>
        )}
      </aside>

      {/* Main content */}
      <main style={{ flex: 1, overflow: 'auto', padding: '24px 28px' }}>
        {children}
      </main>
    </div>
  );
}
