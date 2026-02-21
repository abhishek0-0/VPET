import React from "react";
import {
  Box,
  Typography,
  Button,
  Fade,
  Container,
} from "@mui/material";
import TrackChangesIcon from '@mui/icons-material/TrackChanges';

/**
 * BountyHunterScreen Component: A full-screen component to start the "Bounty Hunter" mode.
 *
 * @param {object} props - The component props.
 * @param {function} props.onStart - The function to call when the "Start Hunting" button is clicked.
 */
export default function BountyHunterScreen({ onStart, disabled  }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        width: "100vw",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 998,
        color: "#fff",
        // Background image styles
        backgroundImage: 'url("/images/source.gif")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        textAlign: 'center',
      }}
    >
      <Fade in={true} timeout={1000}>
        <Container maxWidth="md">
          <Typography
            variant="h1"
            component="h1"
            sx={{
              fontWeight: 'bold',
              letterSpacing: '2px',
              textShadow: '0 0 15px rgba(255, 255, 255, 0.5), 0 0 25px rgba(255, 105, 180, 0.4)',
              fontSize: { xs: '4rem', md: '6rem' },
            }}
          >
            Bounty Hunter
          </Typography>

          <Typography
            variant="h6"
            component="p"
            sx={{
              mt: 2,
              mb: 5,
              color: 'rgba(255, 255, 255, 0.8)',
              maxWidth: '600px',
              mx: 'auto',
            }}
          >
            The target has been disguised. It's your job to analyze the evidence, see through the deception, and capture the correct agent.
          </Typography>

          <Button
            variant="contained"
            color="secondary"
            size="large"
            onClick={onStart}
            disabled={disabled}
            startIcon={<TrackChangesIcon />}
            sx={{
              minWidth: "250px",
              p: '15px 30px',
              fontSize: '1.2rem',
              fontWeight: 'bold',
              borderRadius: '50px',
              border: '2px solid #fff',
              transition: "background-color 0.3s, transform 0.2s",
              boxShadow: '0 0 20px rgba(255, 0, 0, 0.6)',
              '&:hover': {
                backgroundColor: 'secondary.dark',
                transform: 'scale(1.05)',
                boxShadow: '0 0 30px rgba(255, 0, 0, 0.8)',
              },
            }}
          >
            Start Game
          </Button>
        </Container>
      </Fade>
    </Box>
  );
}
