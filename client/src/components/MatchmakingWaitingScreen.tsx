import React from "react";
import { Box, Paper, Typography, CircularProgress } from "@mui/material";

interface MatchmakingWaitingScreenProps {
  mode: "random" | "room" | null;
  roomCode?: string;
}

const MatchmakingWaitingScreen: React.FC<MatchmakingWaitingScreenProps> = ({
  mode,
  roomCode,
}) => {
  const isRoom = mode === "room";

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        width: "100vw",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 900,
        backgroundImage: 'url("/images/source.gif")',
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Paper
        elevation={8}
        sx={{
          p: 4,
          borderRadius: 4,
          textAlign: "center",
          width: { xs: "90%", sm: 420 },
          bgcolor: "rgba(20, 20, 20, 0.9)",
          color: "#fff",
          border: "1px solid #444",
          backdropFilter: "blur(4px)",
        }}
      >
        <CircularProgress sx={{ mb: 3 }} />

        <Typography variant="h6" sx={{ mb: 1 }}>
          Matching players…
        </Typography>

        {isRoom ? (
          <>
            <Typography variant="body2" sx={{ color: "lightgray" }}>
              Waiting for your friend to join room:
            </Typography>
            <Typography
              variant="h5"
              sx={{
                mt: 1,
                letterSpacing: "0.2em",
                fontWeight: "bold",
              }}
            >
              {roomCode || "-----"}
            </Typography>
          </>
        ) : (
          <Typography variant="body2" sx={{ color: "lightgray" }}>
            Waiting for another player to connect to the game.
          </Typography>
        )}
      </Paper>
    </Box>
  );
};

export default MatchmakingWaitingScreen;
