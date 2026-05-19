import { useState } from 'react';
import { ChevronRight, ChevronDown, Folder, FolderOpen } from 'lucide-react';
import type { Folder as FolderType } from '@shelfmarks/shared';

interface Props {
  folders: FolderType[];
  activeFolderId: string | null;
  onSelect: (folderId: string | null) => void;
}

interface NodeProps {
  folder: FolderType;
  folders: FolderType[];
  depth: number;
  activeFolderId: string | null;
  onSelect: (folderId: string | null) => void;
}

function FolderNode({ folder, folders, depth, activeFolderId, onSelect }: NodeProps) {
  const children = folders.filter((f) => f.parentId === folder.id);
  const [expanded, setExpanded] = useState(false);
  const isActive = activeFolderId === folder.id;

  return (
    <div>
      <div
        onClick={() => onSelect(folder.id)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          paddingLeft: 8 + depth * 16,
          paddingRight: 8,
          paddingTop: 5,
          paddingBottom: 5,
          borderRadius: 6,
          cursor: 'pointer',
          backgroundColor: isActive ? '#eff6ff' : 'transparent',
          color: isActive ? '#2563eb' : '#374151',
          fontSize: 13,
        }}
      >
        {children.length > 0 ? (
          <span
            onClick={(e) => {
              e.stopPropagation();
              setExpanded((v) => !v);
            }}
            style={{ display: 'flex', alignItems: 'center', color: '#9ca3af' }}
          >
            {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </span>
        ) : (
          <span style={{ width: 14 }} />
        )}
        {isActive ? <FolderOpen size={14} /> : <Folder size={14} />}
        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {folder.name}
        </span>
      </div>
      {expanded &&
        children.map((child) => (
          <FolderNode
            key={child.id}
            folder={child}
            folders={folders}
            depth={depth + 1}
            activeFolderId={activeFolderId}
            onSelect={onSelect}
          />
        ))}
    </div>
  );
}

export function FolderTree({ folders, activeFolderId, onSelect }: Props) {
  const roots = folders.filter((f) => f.parentId === null);

  return (
    <div style={{ userSelect: 'none' }}>
      <div
        onClick={() => onSelect(null)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          padding: '5px 8px',
          borderRadius: 6,
          cursor: 'pointer',
          backgroundColor: activeFolderId === null ? '#eff6ff' : 'transparent',
          color: activeFolderId === null ? '#2563eb' : '#374151',
          fontSize: 13,
          marginBottom: 2,
        }}
      >
        <Folder size={14} />
        All Bookmarks
      </div>
      {roots.map((folder) => (
        <FolderNode
          key={folder.id}
          folder={folder}
          folders={folders}
          depth={0}
          activeFolderId={activeFolderId}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
