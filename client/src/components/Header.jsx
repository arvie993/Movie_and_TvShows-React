import React, { useContext } from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Container, IconButton, useTheme } from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import MovieIcon from '@mui/icons-material/Movie';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { ColorModeContext } from '../theme';

const Header = () => {
  const location = useLocation();
  const theme = useTheme();
  const colorMode = useContext(ColorModeContext);

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <AppBar position="sticky" color="transparent" elevation={0}>
      <Container maxWidth="lg">
        <Toolbar disableGutters>
          <MovieIcon sx={{ mr: 1, color: 'primary.main', fontSize: 32 }} />
          <Typography
            variant="h6"
            noWrap
            component={RouterLink}
            to="/"
            sx={{
              mr: 4,
              display: { xs: 'none', md: 'flex' },
              fontFamily: 'monospace',
              fontWeight: 700,
              letterSpacing: '.1rem',
              color: 'inherit',
              textDecoration: 'none',
              flexGrow: 1,
            }}
          >
            CINEMA<span style={{ color: '#E50914' }}>LOG</span>
          </Typography>

          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Button
              component={RouterLink}
              to="/"
              color={isActive('/') ? 'primary' : 'inherit'}
              sx={{ 
                fontWeight: isActive('/') ? 700 : 500,
                opacity: isActive('/') ? 1 : 0.7
              }}
            >
              Movies
            </Button>
            <Button
              component={RouterLink}
              to="/tvshows"
              color={isActive('/tvshows') ? 'primary' : 'inherit'}
              sx={{ 
                fontWeight: isActive('/tvshows') ? 700 : 500,
                opacity: isActive('/tvshows') ? 1 : 0.7
              }}
            >
              TV Shows
            </Button>
            <IconButton sx={{ ml: 1 }} onClick={colorMode.toggleColorMode} color="inherit">
              {theme.palette.mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
            </IconButton>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;
