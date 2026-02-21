import React from 'react';
import {
  Paper,
  Box,
  Typography,
  Button,
  Stack,
  Divider,
} from '@mui/material';
import LockIcon from '@mui/icons-material/Lock';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import './EncryptionScreen.css'; // We will create this file next

// This component receives two functions from its parent (App.jsx)
// to handle the user's choice.
export default function EncryptionScreen({ onEncrypt, onSkip }) {
  return (
    // This wrapper provides the dark, full-screen background
    <div className="encryption-wrapper">
      <Paper 
        elevation={12} 
        className="encryption-container"
      >
        {/* Main Title */}
        <Typography 
          variant="h3" 
          component="h1" 
          gutterBottom 
          sx={{ fontWeight: 'bold', color: 'var(--color-primary)' }}
        >
          Encryption
        </Typography>

        <Divider sx={{ mb: 4, bgcolor: 'rgba(255, 255, 255, 0.2)' }} />

        {/* The main question */}
        <Typography 
          variant="h5" 
          component="h2" 
          sx={{ mb: 4 }}
        >
          Do you want to encrypt your modification?
        </Typography>

        {/* Yes/No Buttons */}
        <Stack direction="row" spacing={4} justifyContent="center" sx={{ mb: 4 }}>
          <Button
            variant="contained"
            color="success"
            size="large"
            startIcon={<LockIcon />}
            onClick={onEncrypt}
            sx={{ px: 5, py: 1, fontWeight: 'bold' }}
          >
            Yes
          </Button>
          <Button
            variant="contained"
            color="error"
            size="large"
            startIcon={<LockOpenIcon />}
            onClick={onSkip}
            sx={{ px: 5, py: 1, fontWeight: 'bold' }}
          >
            No
          </Button>
        </Stack>

        {/* Informational Box */}
        <Box 
          sx={{ 
            p: 2, 
            mt: 4, 
            borderTop: '1px solid rgba(255, 255, 255, 0.2)', 
            bgcolor: 'rgba(0, 0, 0, 0.2)',
            borderRadius: '4px' 
          }}
        >
          <Typography 
            variant="body1" 
            sx={{ color: 'rgba(255, 255, 255, 0.7)', fontStyle: 'italic' }}
          >
            Cryptography is the art of protecting information by transforming it into an unreadable format, called cipher text. Only those who possess a secret key can decipher the message into plain text. Encrypted messages can sometimes be broken by cryptanalysis, also called code-breaking, although modern cryptography techniques are virtually unbreakable.
          </Typography>
        </Box>
      </Paper>
    </div>
  );
}
