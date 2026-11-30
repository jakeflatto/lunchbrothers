import { Alert, Button } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';

export default function RhymeStatus({ bandName, rhymeError, onRetry }) {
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
