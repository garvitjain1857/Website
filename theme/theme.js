import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#90caf9' },
    secondary: { main: '#80cbc4' },
    background: { default: '#0b0f19', paper: '#101623' },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
    h1: { fontWeight: 800 },
    h2: { fontWeight: 800 },
    h3: { fontWeight: 800 },
  },
  components: {
    MuiCard: { styleOverrides: { root: { borderRadius: 14 } } },
    MuiAppBar: { styleOverrides: { root: { backgroundColor: 'rgba(16,22,35,0.6)' } } },
    MuiButton: { defaultProps: { disableElevation: true } },
  },
});

export default theme;

