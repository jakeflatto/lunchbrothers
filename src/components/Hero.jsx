import { Box, Button, TextField, Typography } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import punchSliderImage from '../assets/punch_slider.jpg';

export function HeroImage() {
  return (
    <Box className="hero-image">
      <img src={punchSliderImage} alt="Punch Brothers Lunch Brothers banner" />
    </Box>
  );
}

export function SearchForm({ bandName, loading, onBandNameChange, onSubmit }) {
  return (
    <Box className="hero-copy">
      <Typography className="tagline">Bringing you the tastiest in musical puns.</Typography>

      <Box component="form" onSubmit={onSubmit} className="search-form">
        <TextField
          id="band-name"
          label="Enter Your Favorite Band"
          placeholder="Try 'Punch Brothers'"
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

export default function Hero({ bandName, loading, onBandNameChange, onSubmit }) {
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
