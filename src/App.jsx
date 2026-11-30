import { useState } from 'react';
import { Container } from '@mui/material';
import usePunSearch from './hooks/usePunSearch.js';
import { generateCompoundPuns } from './puns/generatePuns.js';
import punchSliderImage from './assets/punch_slider.jpg';
import Hero from './components/Hero.jsx';
import ResultsPanel from './components/ResultsPanel.jsx';
import Footer from './components/Footer.jsx';
import './App.css';


export default function App() {
  const [bandName, setBandName] = useState('');
  const [searched, setSearched] = useState(false);
  const [homophonicPuns, setHomophonicPuns] = useState([]);
  const [compoundPuns, setCompoundPuns] = useState([]);
  const [loading, setLoading] = useState(false);
  const [rhymeError, setRhymeError] = useState('');

  const handleSearch = async (event) => {
    event?.preventDefault();

    setSearched(true);

    if (!bandName.trim()) {
      setHomophonicPuns([]);
      setCompoundPuns([]);
      setLoading(false);
      setRhymeError('Enter a band name to get started.');
      return;
    }

    setLoading(true);
    setRhymeError('');
    setHomophonicPuns([]);

    const compoundPuns = generateCompoundPuns(bandName);
    setCompoundPuns(compoundPuns);

    const result = await usePunSearch(bandName);
    setHomophonicPuns(result.homophonicPuns);
    setCompoundPuns(result.compoundPuns);
    setRhymeError(result.rhymeError);
    setLoading(false);
  };

  const noResults = searched
    && !loading
    && compoundPuns.length === 0
    && homophonicPuns.length === 0
    && !rhymeError;

  return (
    <>
    <main
      className="app-shell"
      style={{ '--banner-image': `url("${punchSliderImage}")` }}
    >
      <Container maxWidth={false} className="app-container">
        <Hero
          bandName={bandName}
          loading={loading}
          onBandNameChange={(event) => setBandName(event.target.value)}
          onSubmit={handleSearch}
        />

        {searched && (
          <ResultsPanel
            bandName={bandName}
            homophonicPuns={homophonicPuns}
            compoundPuns={compoundPuns}
            loading={loading}
            rhymeError={rhymeError}
            noResults={noResults}
            onRetry={handleSearch}
          />
        )}
      </Container>
    </main>
    <Footer />
    </>
  );
}
