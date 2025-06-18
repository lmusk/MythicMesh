import { ThemeProvider, CssBaseline } from '@mui/material';
import { createAppTheme } from './components/common/theme';
import Router from './routes/mainRoute';

function App() {
  const theme = createAppTheme();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router />
    </ThemeProvider>
  )
}

export default App