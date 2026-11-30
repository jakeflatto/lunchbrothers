import { Box, CircularProgress, Typography } from '@mui/material';

export default function PunSection({ title, items, loading = false }) {
  if (loading) {
    return (
      <Box className="pun-section" aria-live="polite">
        <Typography variant="overline" className="section-label">{title}</Typography>
        <Box className="loading-row">
          <CircularProgress size={22} />
          <span>Searching for rhymes…</span>
        </Box>
      </Box>
    );
  }

  if (!items.length) return null;

  return (
    <Box className="pun-section">
      <Typography variant="overline" className="section-label">{title}</Typography>
      <Box component="ol" className="pun-list">
        {items.map((item) => <li key={item}>{item}</li>)}
      </Box>
    </Box>
  );
}
