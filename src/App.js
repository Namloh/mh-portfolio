import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { useMediaQuery, Box, ToggleButton, ToggleButtonGroup } from '@mui/material';
import LanguageIcon from '@mui/icons-material/Language';
import About from './Components/About';
import { useTranslation } from 'react-i18next';
import Studies from './Components/Studies';
import Experience from './Components/Experience';
import Projects from './Components/Projects';
import Contact from './Components/Contact';
import AnimatedSection from './Components/AnimatedSection';
import ParticleBackground from './Components/ParticleBackground';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#3978D4',
      light: '#5A91E3',
      dark: '#285BA7',
      contrastText: '#F5F8FC',
    },
    background: {
      default: '#0A1018',
      paper: 'rgba(18, 28, 40, 0.9)',
    },
    text: {
      primary: '#E4EAF2',
      secondary: '#9AA9BA',
    },
    divider: 'rgba(154, 169, 186, 0.18)',
  },
});

function App() {
  const { i18n } = useTranslation();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', position: 'relative', isolation: 'isolate', minHeight: '100vh' }}>
        <ParticleBackground />
            <Box
              component="main"
              sx={{ flexGrow: 1, position: 'relative', zIndex: 1 }}
            >
            <Box sx={{ p: 3, pb: 0 }}>
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
                <Box
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 1,
                    p: 0.5,
                    border: 1,
                    borderColor: 'divider',
                    borderRadius: 2,
                    backgroundColor: 'background.paper',
                  }}
                >
                  <LanguageIcon aria-hidden="true" fontSize="small" sx={{ color: 'text.secondary', ml: 0.5 }} />
                  <ToggleButtonGroup
                    exclusive
                    size="small"
                    color="primary"
                    value={i18n.resolvedLanguage?.startsWith('cs') || i18n.language?.startsWith('cs') ? 'cs' : 'en'}
                    aria-label="Choose language"
                    onChange={(_, language) => {
                      if (language) changeLanguage(language);
                    }}
                    sx={{
                      '& .MuiToggleButtonGroup-grouped': { border: 0, borderRadius: '6px !important' },
                    }}
                  >
                    <ToggleButton value="en" aria-label="English" sx={{ px: 1.25, py: 0.5, fontWeight: 700 }}>
                      EN
                    </ToggleButton>
                    <ToggleButton value="cs" aria-label="Čeština" sx={{ px: 1.25, py: 0.5, fontWeight: 700 }}>
                      CS
                    </ToggleButton>
                  </ToggleButtonGroup>
                </Box>
              </Box>

              <Box pl={isMobile ? 0 : 8} pr={isMobile ? 0 : 8}>
                <About isMobile={isMobile} />

              <AnimatedSection>
                <Projects />
              </AnimatedSection>

              <Box
                sx={{
                  display: 'flex',
                  flexDirection: isMobile ? 'column' : 'row',
                  gap: isMobile ? 0 : 3,
                }}
              >
                <AnimatedSection>
                  <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <Experience />
                  </Box>
                </AnimatedSection>

                <AnimatedSection>
                  <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <Studies />
                  </Box>
                </AnimatedSection>
              </Box>
            </Box>
          </Box>  
          <Contact />
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
