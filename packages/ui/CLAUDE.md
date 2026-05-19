# @shelfmarks/ui

Presentational React components. Data arrives via props; no direct API calls or cloud storage here.

## Styling Rules

Components use inline styles and `@cronocode/react-box` for layout primitives. Key constraints:

- **No CSS files** — zero stylesheet imports
- **No Tailwind** — no className strings
- **No `style={{}}` patterns on Box primitives** — use react-box props instead
- When using raw HTML elements (input, button, select), inline styles are acceptable
- Animations use Framer Motion `motion.div` with `layout` prop on list items; `AnimatePresence` wraps exit animations

## react-box Reference

```tsx
import Box, { Flex, Grid, Button, P, Span } from '@cronocode/react-box';

// Spacing — divide by 4 to get rem:
// p={4} → 1rem, p={2} → 0.5rem, p={8} → 2rem

// Use <Flex> not <Box display="flex">
<Flex alignItems="center" gap={2}>...</Flex>

// Use <Grid> not <Box display="grid">
<Grid columns="repeat(auto-fill, minmax(280px, 1fr))" gap={3}>...</Grid>
```

## Icons

Use `lucide-react` only. No other icon libraries.

## Components

- `TagBadge` — small inline tag chip with optional remove button
- `SearchBar` — controlled search input with icon
- `BookmarkCard` — single bookmark row/card with favicon, title, URL, tags, delete
- `BookmarkList` — animated list/grid of BookmarkCards
- `FolderTree` — recursive folder sidebar (recursive FolderNode within)
- `AddBookmarkModal` — glassmorphic modal with url/title/tags/folder form
- `AuthScreen` — full-page glassmorphic login with Google + OneDrive buttons
