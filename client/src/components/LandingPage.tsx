import React from 'react';
import { Button, Typography, Box } from '@mui/material';

function LandingPage({ onStart }) {
  return (
    <Box
      sx={{
        backgroundImage: 'url("/images/source.gif")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '100vh',
        width: '100vw',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: 4,
      }}
    >
      <Typography
        variant="h2"
        sx={{
          color: 'white',
          fontWeight: 'bold',
          textShadow: '2px 2px 10px black',
          textAlign: 'center',
        }}
      >
        Visual Privacy Education Game
      </Typography>

      <Button
        variant="contained"
        size="large"
        onClick={onStart}
        sx={{
          backgroundColor: '#00e676',
          color: 'black',
          fontWeight: 'bold',
          '&:hover': {
            backgroundColor: '#00c853',
          },
        }}
      >
        Start Game
      </Button>
    </Box>
  );
}

export default LandingPage;
