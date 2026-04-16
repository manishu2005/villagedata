import * as React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';

export default function AppTheme({ children }: { children: React.ReactNode }) {
  // This creates a basic theme that supports the new CSS variables
  const theme = React.useMemo(() => createTheme({
    colorSchemes: {
      dark: true, // Enables dark mode
    },
  }), []);

  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}