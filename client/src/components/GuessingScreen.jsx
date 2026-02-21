import React, { useEffect, useRef, useState } from "react";
import {
  Paper,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Typography,
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Button,
} from "@mui/material";
import "./DisguiseEditor.css";

// Assuming 'cv' is available globally from a script tag

export default function GuessingScreen({
  selectedImage,
  disguiseData,
  onGuessComplete, // Renamed from onGuessCorrect for clarity
}) {
  // Canvas refs
  const baseRef = useRef(null);
  const blurLayerRef = useRef(null);
  const scribbleRef = useRef(null);
  const fullColorRef = useRef(null);
  const pixelateRef = useRef(null);

  // OpenCV state
  const [mat, setMat] = useState(null);
  const [classifier, setClassifier] = useState(null);

  // Effects state
  const [effects, setEffects] = useState(() =>
    disguiseData.appliedEffects.reduce((acc, name) => {
      acc[name] = true;
      return acc;
    }, {})
  );
  const [hasUndone, setHasUndone] = useState(false);
  const [undoneEffect, setUndoneEffect] = useState(null);
  const [originalEffects] = useState([...disguiseData.appliedEffects]);

  // Game logic state
  const [guessToConfirm, setGuessToConfirm] = useState(null); // Holds src of clicked image for confirmation
  const [isGuessMade, setIsGuessMade] = useState(false); // Locks guessing after one attempt
  const [gameResult, setGameResult] = useState(null); // 'win', 'loss', or null

  const finalChoices = disguiseData.finalImageSet;

  // --- OpenCV and Image Loading Effects ---
  useEffect(() => {
    if (window.cv) {
      const newClassifier = new cv.CascadeClassifier();
      newClassifier.load("haarcascade_frontalface_default.xml");
      setClassifier(newClassifier);
      return () => newClassifier.delete();
    }
  }, []);

  useEffect(() => {
    if (!selectedImage) return;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = selectedImage.replace(
      "cherry_picked_pics_150",
      "cherry_picked_pics"
    );
    img.onload = () => {
      if (mat) mat.delete();
      if (window.cv) {
        const newMat = cv.imread(img);
        setMat(newMat);
      }
      const ctx = baseRef.current.getContext("2d");
      ctx.clearRect(0, 0, 600, 600);
      ctx.drawImage(img, 0, 0, 600, 600);
    };
  }, [selectedImage]);

  // --- Visual Effects ---
  // Scribble Effect
  useEffect(() => {
    const canvas = scribbleRef.current;
    if (!effects.scribble || !mat || !canvas || !window.cv) {
      if (canvas) {
        canvas.getContext("2d").clearRect(0, 0, 600, 600);
        canvas.style.visibility = "hidden";
      }
      return;
    }
    const dsize = new cv.Size(600, 600);
    let gray = new cv.Mat(), edges = new cv.Mat(), contours = new cv.MatVector(), hierarchy = new cv.Mat(), contourImg = new cv.Mat(), resized = new cv.Mat();
    try {
      cv.cvtColor(mat, gray, cv.COLOR_RGBA2GRAY);
      cv.Canny(gray, edges, 50, 100);
      cv.findContours(edges, contours, hierarchy, cv.RETR_CCOMP, cv.CHAIN_APPROX_SIMPLE);
      contourImg = cv.Mat.zeros(mat.rows, mat.cols, cv.CV_8UC3);
      for (let i = 0; i < contours.size(); ++i) {
        const color = new cv.Scalar(Math.random() * 255,Math.random() * 255,Math.random() * 255);
        cv.drawContours(contourImg, contours, i, color, 1, cv.LINE_8, hierarchy, 10);
      }
      cv.resize(contourImg, resized, dsize);
      cv.imshow(canvas, resized);
      canvas.style.visibility = "visible";
    } finally {
      gray.delete(); edges.delete(); contours.delete(); hierarchy.delete(); contourImg.delete(); resized.delete();
    }
  }, [effects.scribble, mat]);

  // Blur Face Effect
  useEffect(() => {
    const canvas = blurLayerRef.current;
    if (!effects.blurFace || !mat || !classifier || !canvas || !window.cv) {
      if (canvas) {
        canvas.getContext("2d").clearRect(0, 0, 600, 600);
        canvas.style.visibility = "hidden";
      }
      return;
    }
    const gray = new cv.Mat(), faces = new cv.RectVector();
    try {
      cv.cvtColor(mat, gray, cv.COLOR_RGBA2GRAY);
      classifier.detectMultiScale(gray, faces);
      if (faces.size() < 1) return;
      const face = faces.get(0);
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, 600, 600);
      const xScale = 600 / mat.size().width, yScale = 600 / mat.size().height;
      const w = face.width / 40, h = face.height / 40;
      for (let i = 0; i < 41; i++) {
        for (let j = 0; j < 41; j++) {
          ctx.fillStyle = `rgb(${Math.random() * 255},${Math.random() * 255},${Math.random() * 255})`;
          ctx.fillRect((face.x + j * w) * xScale, (face.y + i * h) * yScale, w * xScale, h * yScale);
        }
      }
      canvas.style.visibility = "visible";
    } finally {
      gray.delete(); faces.delete();
    }
  }, [effects.blurFace, mat, classifier]);

  // Pixelate Face Effect
  useEffect(() => {
    const canvas = pixelateRef.current;
    if (!effects.pixelate || !mat || !classifier || !canvas || !baseRef.current || !window.cv) {
        if(canvas) {
            canvas.getContext('2d').clearRect(0, 0, 600, 600);
            canvas.style.visibility = "hidden";
        }
        return;
    }
    const gray = new cv.Mat(), faces = new cv.RectVector();
    try {
      cv.cvtColor(mat, gray, cv.COLOR_RGBA2GRAY);
      classifier.detectMultiScale(gray, faces);
      if (faces.size() < 1) return;
      const face = faces.get(0);
      const ctx = canvas.getContext("2d");
      const xScale = 600 / mat.size().width, yScale = 600 / mat.size().height;
      const fx = face.x * xScale, fy = face.y * yScale, fw = face.width * xScale, fh = face.height * yScale;
      ctx.clearRect(0, 0, 600, 600);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(baseRef.current, face.x, face.y, face.width, face.height, fx, fy, 20, 20);
      ctx.drawImage(canvas, fx, fy, 20, 20, fx, fy, fw, fh);
      canvas.style.visibility = "visible";
    } finally {
      gray.delete(); faces.delete();
    }
  }, [effects.pixelate, mat, classifier]);

  // Full Color Overlay Effect
  useEffect(() => {
    const canvas = fullColorRef.current;
    if (!effects.fullColor || !canvas) {
        if(canvas) {
            canvas.getContext('2d').clearRect(0, 0, 600, 600);
            canvas.style.visibility = "hidden";
        }
        return;
    }
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, 600, 600);
    ctx.fillStyle = `rgba(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255}, 0.2)`;
    ctx.fillRect(0, 0, 600, 600);
    canvas.style.visibility = "visible";
  }, [effects.fullColor]);

  // Gaussian Blur Effect
  useEffect(() => {
    const blurValue = effects.gaussian ? "blur(5px)" : "";
    const refs = [baseRef, blurLayerRef, scribbleRef, fullColorRef, pixelateRef];
    refs.forEach((ref) => {
      if (ref.current) ref.current.style.filter = blurValue;
    });
  }, [effects.gaussian]);

  // --- Game Logic Handlers ---

  // Step 1: User clicks an image, triggering the confirmation modal
  const handleImageClick = (guessedSrc) => {
    if (isGuessMade) return; // Don't do anything if a guess has already been locked in
    setGuessToConfirm(guessedSrc);
  };

  // Step 2: User confirms their guess in the modal
  const handleConfirmGuess = () => {
    if (!guessToConfirm) return;

    setIsGuessMade(true); // Lock the ability to make more guesses
    const targetId = selectedImage.split("/").pop();
    const guessedId = guessToConfirm.split("/").pop();

    if (guessedId === targetId) {
      setGameResult("win");
      onGuessComplete(true); // Notify App.js of the win
    } else {
      setGameResult("loss");
      onGuessComplete(false); // Notify App.js of the loss
    }
    setGuessToConfirm(null); // Close the confirmation dialog
  };

  // User cancels the guess
  const handleCancelGuess = () => {
    setGuessToConfirm(null);
  };

  // Handle undoing a specific chosen effect
  const handleUndoEffect = (effectToUndo) => {
    if (hasUndone) return;
    setEffects((prev) => {
      const newEffects = { ...prev };
      delete newEffects[effectToUndo];
      return newEffects;
    });
    setUndoneEffect(effectToUndo);
    setHasUndone(true);
  };

  return (
    <>
      <div className="disguise-wrapper">
        <div className="disguise-editor-container">
          <div className="left-panel">
            <div style={{ position: "relative", width: 600, height: 600 }}>
              <canvas ref={baseRef} width={600} height={600} style={{ position: "absolute", zIndex: 0 }} />
              <canvas ref={blurLayerRef} width={600} height={600} style={{ position: "absolute", zIndex: 4, visibility: "hidden" }} />
              <canvas ref={scribbleRef} width={600} height={600} style={{ position: "absolute", zIndex: 3, visibility: "hidden" }} />
              <canvas ref={fullColorRef} width={600} height={600} style={{ position: "absolute", zIndex: 2, visibility: "hidden" }} />
              <canvas ref={pixelateRef} width={600} height={600} style={{ position: "absolute", zIndex: 2.5, visibility: "hidden" }} />
            </div>
          </div>

          <Paper elevation={4} className="right-panel" sx={{ p: 4, bgcolor: "#333", color: "#fff" }}>
            <Typography variant="h5" gutterBottom>Applied Effects</Typography>
            <Typography variant="body2" gutterBottom sx={{ mb: 2, color: "lightgray" }}>
              Click an applied effect to undo it (one time only).
            </Typography>
            <FormGroup row>
              {['scribble', 'blurFace', 'pixelate', 'fullColor', 'gaussian'].map((effect) => {
                const isApplied = !!effects[effect];
                const wasOriginallyApplied = originalEffects.includes(effect);
                const isDisabled = hasUndone || !wasOriginallyApplied;
                return (
                  <FormControlLabel
                    key={effect}
                    control={
                      <Checkbox
                        checked={isApplied}
                        onChange={() => handleUndoEffect(effect)}
                        disabled={isDisabled}
                        sx={{ color: "white", "&.Mui-disabled": { color: "grey" } }}
                      />
                    }
                    label={effect}
                    sx={{
                      color: isDisabled && !isApplied ? "grey" : "white",
                      cursor: isDisabled ? "not-allowed" : "pointer",
                      textDecoration: undoneEffect === effect ? "line-through" : "none",
                    }}
                  />
                );
              })}
            </FormGroup>

            <Typography variant="h5" gutterBottom mt={4}>Guess the Real Agent</Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
              {finalChoices.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`choice-${i}`}
                  onClick={() => handleImageClick(src)}
                  style={{
                    width: "90px",
                    height: "auto",
                    margin: "8px",
                    cursor: isGuessMade ? "not-allowed" : "pointer",
                    borderRadius: "4px",
                    border: "2px solid #888",
                    transition: "transform 0.2s, opacity 0.3s",
                    opacity: isGuessMade ? 0.5 : 1,
                  }}
                  onMouseOver={(e) => !isGuessMade && (e.currentTarget.style.transform = "scale(1.1)")}
                  onMouseOut={(e) => !isGuessMade && (e.currentTarget.style.transform = "scale(1)")}
                />
              ))}
            </Box>
          </Paper>
        </div>
      </div>

      {/* Confirmation Dialog */}
      <Dialog open={!!guessToConfirm} onClose={handleCancelGuess}>
        <DialogTitle>Confirm Your Guess</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to lock in this agent as your guess? This
            action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancelGuess}>Cancel</Button>
          <Button onClick={handleConfirmGuess} autoFocus>
            Lock In
          </Button>
        </DialogActions>
      </Dialog>

      {/* Winner Dialog */}
      <Dialog open={gameResult === "win"}>
        <DialogTitle sx={{ bgcolor: 'success.main', color: 'white' }}>Congratulations, Agent!</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ pt: 2 }}>
            Your guess was correct! You have successfully identified the target.
            Mission accomplished.
          </DialogContentText>
        </DialogContent>
      </Dialog>

      {/* Loser Dialog */}
      <Dialog open={gameResult === "loss"}>
        <DialogTitle sx={{ bgcolor: 'error.main', color: 'white' }}>Mission Failed</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ pt: 2 }}>
            That was not the correct agent. The target has escaped. Better luck
            next time.
          </DialogContentText>
        </DialogContent>
      </Dialog>
    </>
  );
}
