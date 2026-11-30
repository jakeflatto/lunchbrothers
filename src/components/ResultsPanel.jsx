import { Box, CircularProgress, Divider, Typography } from '@mui/material';
import PunSection from './PunSection.jsx';
import RhymeStatus from './RhymeStatus.jsx';

export default function ResultsPanel({
  bandName,
  homophonicPuns,
  compoundPuns,
  loading,
  rhymeError,
  noResults,
  onRetry,
}) {
  if (loading) {
    return (
      <Box component="section" className="results-panel results-loading" aria-live="polite">
        <CircularProgress size={36} aria-label="Loading pun results" />
        <Typography className="loading-label">Finding tasty puns…</Typography>
      </Box>
    );
  }

  return (
    <Box component="section" className="results-panel" aria-live="polite">
      <RhymeStatus bandName={bandName} rhymeError={rhymeError} onRetry={onRetry} />

      {!loading && (homophonicPuns.length > 0 || compoundPuns.length > 0) && (
        <Typography className="try-puns-copy">Try one of these tasty puns:</Typography>
      )}

      <PunSection title="Homophonic puns" items={homophonicPuns} loading={loading} />
      {loading && compoundPuns.length > 0 && <Divider className="result-divider" />}
      <PunSection title="Compound puns" items={compoundPuns} />

      {noResults && (
        <Box className="empty-state">
          <Typography>
            Sorry, we couldn't find any tasty puns. Please try another selection.
          </Typography>
        </Box>
      )}
    </Box>
  );
}
