import GitHubIcon from '@mui/icons-material/GitHub';
import { Box, Button, Typography } from '@mui/material';

export default function Footer() {
  return (
    <Box component="footer" className="site-footer">
      <Box className="footer-inner">
        <Box className="footer-author" component="nav" aria-label="Author links">
          <Typography component="span" className="footer-copyright">
            © {new Date().getFullYear()} Jake Flatto
          </Typography>
          <Button
            href="https://github.com/jakeflatto"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="social-link"
          >
            <GitHubIcon />
          </Button>
        </Box>

        <Typography component="p" className="footer-credit">
          Powered by{' '}
          <a href="https://react.dev/" target="_blank" rel="noreferrer">React</a>{', '}
          <a href="https://mui.com" target="_blank" rel="noreferrer">MUI</a>{', '}
          <a href="https://vite.dev/" target="_blank" rel="noreferrer">Vite</a>{', '}
          <a href="https://vercel.com/" target="_blank" rel="noreferrer">Vercel</a>, and{' '}
          <a href="https://datamuse.com/api/" target="_blank" rel="noreferrer">Datamuse</a>
        </Typography>
      </Box>
    </Box>
  );
}
