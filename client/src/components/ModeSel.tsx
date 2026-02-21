import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  TextField,
} from "@mui/material";

interface ModeSelProps {
  // parent can receive mode and optional roomCode
  handleServer: (mode: "room" | "random" | "single", roomCode?: string) => void;
}

const ModeSel: React.FC<ModeSelProps> = ({ handleServer }) => {
  const [showRoomInput, setShowRoomInput] = useState(false);
  const [roomCode, setRoomCode] = useState("");

  const handleRoomClick = () => {
    setShowRoomInput(true);
  };

  const handleJoinRoom = () => {
    const trimmed = roomCode.trim();
    if (!trimmed) {
      return;
    }
    // send to parent and let parent close this screen
    handleServer("room", trimmed.toUpperCase());
  };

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
        zIndex: 1000,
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
          width: { xs: "90%", sm: 450 },
          bgcolor: "rgba(44, 44, 44, 0.9)",
          color: "#fff",
          border: "1px solid #444",
          backdropFilter: "blur(4px)",
          position: "relative",
        }}
      >
        <Typography variant="h5" gutterBottom sx={{ mb: 1 }}>
          Choose how you want to play
        </Typography>

        <Typography
          variant="body2"
          sx={{ mb: 3, color: "lightgray" }}
        >
          Select a mode below. You will be connected based on your choice.
        </Typography>

        {/* ROOM MODE - Play with a friend */}
        <Button
          variant="contained"
          fullWidth
          size="large"
          sx={{
            mb: 2,
            transition: "transform 0.2s",
            "&:hover": { transform: "scale(1.03)" },
          }}
          onClick={handleRoomClick}
        >
          Room - Play with a friend
        </Button>
        <Typography
          variant="caption"
          sx={{ display: "block", mb: 2, color: "lightgray" }}
        >
          Create or join a 5 letter room code and share it with your friend.
        </Typography>

        {/* RANDOM MODE - Match with anyone */}
        <Button
          variant="contained"
          fullWidth
          size="large"
          sx={{
            mb: 2,
            transition: "transform 0.2s",
            "&:hover": { transform: "scale(1.03)" },
          }}
          onClick={() => handleServer("random")}
        >
          Random - Match with anyone
        </Button>
        <Typography
          variant="caption"
          sx={{ display: "block", mb: 2, color: "lightgray" }}
        >
          We will find another player online and pair you automatically.
        </Typography>

        {/* SINGLE MODE - Solo play */}
        <Button
          variant="outlined"
          fullWidth
          size="large"
          sx={{
            mt: 1,
            borderColor: "lightgray",
            color: "white",
            transition: "transform 0.2s, background-color 0.2s",
            "&:hover": {
              transform: "scale(1.03)",
              backgroundColor: "rgba(255, 255, 255, 0.08)",
            },
          }}
          onClick={() => handleServer("single")}
        >
          Single player
        </Button>
        <Typography
          variant="caption"
          sx={{ display: "block", mt: 2, color: "lightgray" }}
        >
          Practice the full game flow alone on one device.
        </Typography>

        {/* Small "popup" inside the card for room code */}
        {showRoomInput && (
          <Box
            sx={{
              mt: 3,
              p: 2,
              borderRadius: 3,
              bgcolor: "rgba(0, 0, 0, 0.6)",
              border: "1px solid #555",
            }}
          >
            <Typography variant="subtitle1" sx={{ mb: 1 }}>
              Enter room code
            </Typography>
            <TextField
              fullWidth
              size="small"
              variant="outlined"
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value)}
              placeholder="Example: ABCDE"
              inputProps={{ maxLength: 10, style: { color: "white" } }}
              sx={{
                mb: 2,
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "#777" },
                  "&:hover fieldset": { borderColor: "#aaa" },
                },
                "& .MuiInputBase-input": {
                  color: "white",
                },
              }}
            />
            <Button
              variant="contained"
              fullWidth
              size="medium"
              onClick={handleJoinRoom}
            >
              Join room
            </Button>
          </Box>
        )}
      </Paper>
    </Box>
  );
};

export default ModeSel;
