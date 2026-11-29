import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Divider,
  TextField,
  Typography,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import RefreshIcon from '@mui/icons-material/Refresh';
import { generateCompoundPuns, generateHomophonicPuns, normalizeBandName } from './puns/generatePuns.js';
import { getRhymesForBand } from './puns/rhymeService.js';
import './App.css';

function HeroImage() {
  return (
    <Box className="hero-image">
      <img
        src="/punch_slider.jpg"
        alt="Punch Brothers Lunch Brothers banner"
      />
    </Box>
  );
}

function SearchForm({ bandName, loading, onBandNameChange, onSubmit }) {
  return (
    <Box className="hero-copy">
      <Typography className="tagline">Bringing you the tastiest in musical puns.</Typography>

      <Box component="form" onSubmit={onSubmit} className="search-form">
        <TextField
          id="band-name"
          label="Enter Your Favorite Band"
          placeholder="Try Punch Brothers"
          value={bandName}
          onChange={onBandNameChange}
          fullWidth
          variant="outlined"
          disabled={loading}
        />
        <Button
          type="submit"
          variant="contained"
          size="large"
          startIcon={<SearchIcon />}
          disabled={loading}
          className="search-button"
        >
          Pun-ch it up!
        </Button>
      </Box>
    </Box>
  );
}

function Hero({ bandName, loading, onBandNameChange, onSubmit }) {
  return (
    <Box component="section" className="hero-panel">
      <HeroImage />
      <SearchForm
        bandName={bandName}
        loading={loading}
        onBandNameChange={onBandNameChange}
        onSubmit={onSubmit}
      />
    </Box>
  );
}

function PunSection({ title, items, loading = false }) {
  if (loading) {
    return (
      <Box className="pun-section" aria-live="polite">
        <Typography variant="overline" className="section-label">{title}</Typography>
        <Box className="loading-row"><CircularProgress size={22} /><span>Searching for rhymes…</span></Box>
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

function RhymeStatus({ bandName, rhymeError, onRetry }) {
  if (!rhymeError) return null;

  return (
    <Alert
      severity={bandName.trim() ? 'warning' : 'info'}
      action={bandName.trim() ? (
        <Button color="inherit" size="small" startIcon={<RefreshIcon />} onClick={onRetry}>
          Retry
        </Button>
      ) : null}
      className="status-alert"
    >
      {rhymeError}
    </Alert>
  );
}

function ResultsPanel({ bandName, homophonicPuns, compoundPuns, loading, rhymeError, noResults, onRetry }) {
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

export default function App() {
  const [bandName, setBandName] = useState('');
  const [homophonicPuns, setHomophonicPuns] = useState([]);
  const [compoundPuns, setCompoundPuns] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [rhymeError, setRhymeError] = useState('');

  const search = async (event) => {
    event?.preventDefault();
    const normalized = normalizeBandName(bandName);

    setSearched(true);

    if (!normalized) {
      setLoading(false);
      setHomophonicPuns([]);
      setCompoundPuns([]);
      setRhymeError('Enter a band name to get started.');
      return;
    }

    setLoading(true);
    setRhymeError('');
    setHomophonicPuns([]);
    setCompoundPuns(generateCompoundPuns(normalized));

    try {
      const rhymeGroups = await getRhymesForBand(normalized);
      setHomophonicPuns(generateHomophonicPuns(normalized, rhymeGroups));
      if (Object.keys(rhymeGroups).length === 0) {
        setRhymeError('Rhyme results are unavailable right now. Your compound puns are still ready.');
      }
    } catch {
      setRhymeError('Could not reach the rhyme service. Your compound puns are still ready.');
    } finally {
      setLoading(false);
    }
  };

  const noResults = searched && !loading && compoundPuns.length === 0 && homophonicPuns.length === 0 && !rhymeError;

  return (
    <main className="app-shell">
      <Container maxWidth={false} className="app-container">
        <Hero
          bandName={bandName}
          loading={loading}
          onBandNameChange={(event) => setBandName(event.target.value)}
          onSubmit={search}
        />

        {searched && (
          <ResultsPanel
            bandName={bandName}
            homophonicPuns={homophonicPuns}
            compoundPuns={compoundPuns}
            loading={loading}
            rhymeError={rhymeError}
            noResults={noResults}
            onRetry={search}
          />
        )}
      </Container>
    </main>
  );
}
