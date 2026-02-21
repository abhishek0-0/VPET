import React from "react";
import {
  Box,
  Paper,
  Typography,
  CircularProgress,
  Button,
} from "@mui/material";

interface Player1StatusScreenProps {
  // "waiting"  -> waiting for player 2's guess
  // "win"      -> player 2 failed, player 1 wins
  // "lose"     -> player 2 succeeded, player 1 loses
  status: "waiting" | "win" | "lose";
  onBackHome?: () => void; // optional button for later
}

const Player1StatusScreen: React.FC<Player1StatusScreenProps> = ({
  status,
  onBackHome,
}) => {
  const isWaiting = status === "waiting";
  const isWin = status === "win";
  const isLose = status === "lose";

  let title = "";
  let message = "";

  if (isWaiting) {
    title = "Waiting for Player 2...";
    message = "Player 2 is trying to identify you. Sit tight while they make their move.";
  } else if (isWin) {
    title = "You Escaped!";
    message = "Player 2 failed to correctly identify you. Your disguise worked.";
  } else if (isLose) {
    title = "You Were Caught!";
    message = "Player 2 correctly identified you. Your disguise was not enough this time.";
  }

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
        zIndex: 950,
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
          width: { xs: "90%", sm: 480 },
          bgcolor: "rgba(15, 15, 15, 0.9)",
          color: "#fff",
          border: "1px solid #444",
          backdropFilter: "blur(4px)",
        }}
      >
        {isWaiting && <CircularProgress sx={{ mb: 3 }} />}

        <Typography variant="h5" sx={{ mb: 1 }}>
          {title}
        </Typography>

        <Typography
          variant="body2"
          sx={{ mb: isWin || isLose ? 3 : 1.5, color: "lightgray" }}
        >
          {message}
        </Typography>

        {(isWin || isLose) && onBackHome && (
          <Button
            variant="contained"
            size="medium"
            onClick={onBackHome}
            sx={{ mt: 1 }}
          >
            Back to main menu
          </Button>
        )}
      </Paper>
    </Box>
  );
};

export default Player1StatusScreen;
