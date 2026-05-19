import Box from '@cronocode/react-box';

interface Props {
  tag: string;
  onRemove?: () => void;
}

export function TagBadge({ tag, onRemove }: Props) {
  return (
    <Box
      tag="span"
      px={2}
      py={1}
      style={{ backgroundColor: '#dbeafe', color: '#1e40af', borderRadius: 4, fontSize: 12, display: 'inline-flex', alignItems: 'center', gap: 4 }}
    >
      {tag}
      {onRemove && (
        <Box
          tag="span"
          style={{ cursor: 'pointer', marginLeft: 2, lineHeight: 1 }}
          onClick={onRemove}
        >
          ×
        </Box>
      )}
    </Box>
  );
}
