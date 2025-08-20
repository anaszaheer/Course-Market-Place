import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light', // switch to 'dark' for dark mode
    primary: {
      main: '#355E3B',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#f4f6f8',
    },
  },
  typography: {
    fontFamily: 'Inter, Roboto, sans-serif',
    h4: {
      fontWeight: 600,
    }
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 20px',
        },
      },
    },
  },
  customComponents: {
    dashboardCard: {
      minWidth: 200,
      boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
      backgroundColor: '#355E3B',
      color: 'white',
      textAlign: 'center',
      padding: '24px 60px', // px: 6, py: 3 = 24px all around
      borderRadius: 2,
    },
  },
});

export default theme;