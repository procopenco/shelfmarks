import Box from '@cronocode/react-box';
import { Search } from 'lucide-react';

interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChange, placeholder = 'Search bookmarks…' }: Props) {
  return (
    <Box
      tag="div"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        backgroundColor: '#f3f4f6',
        borderRadius: 8,
        padding: '8px 12px',
      }}
    >
      <Search size={16} color="#9ca3af" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          border: 'none',
          background: 'transparent',
          outline: 'none',
          fontSize: 14,
          flex: 1,
          color: '#111827',
        }}
      />
    </Box>
  );
}
