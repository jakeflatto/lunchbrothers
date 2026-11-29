import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import App from './App.jsx';
import '@fontsource/rye/400.css';
import './index.css';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#f6c453' },
    secondary: { main: '#72a98f' },
    background: { default: '#171a16', paper: '#232820' },
  },
  typography: {
    fontFamily: 'Rye, Georgia, serif',
  },
  shape: { borderRadius: 8 },
  components: {
    MuiButton: { styleOverrides: { root: { textTransform: 'none', fontWeight: 800 } } },
  },
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </StrictMode>,
);
