import React, { useEffect, useRef, useState } from "react";
import {
  Paper,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Typography,
  Box,
  Chip,
  Dialog, // <-- ADD THIS
  DialogActions, // <-- ADD THIS
  DialogContent, // <-- ADD THIS
  DialogContentText, // <-- ADD THIS
  DialogTitle, // <-- ADD THIS
  Button, // <-- ADD THIS
} from "@mui/material";
import AutoFixHighIcon from "@mui/icons-material/AutoFixHigh";
import "./DisguiseEditor.css";

// ==================================================================================
// CONSTANTS & HELPERS (Moved outside the component for performance and clarity)
// ==================================================================================

const IMAGE_DIR_150 = "images/cherry_picked_pics_150";
const IMAGE_DIR_60 = "images/cherry_picked_pics_60";
const IMAGE_DIR = "images/cherry_picked_pics";
const CASCADE_FILE = "haarcascade_frontalface_default.xml";

const RACE_POS_MAP = [
  0, 1, 2, 1, 3, 0, 0, 2, 3, 1, 2, 1, 0, 3, 1, 0, 3, 1, 2, 3, 0, 2, 1, 2,
];
const MISSING_IMAGES = new Set([
  "9_0_1_2_9",
  "0_0_0_2_4",
  "2_0_2_0_1",
  "2_0_2_0_2",
  "2_0_2_1_3",
  "2_0_2_1_7",
  "2_0_2_2_7",
  "3_0_1_1_3",
  "3_0_1_1_7",
  "3_0_1_1_9",
  "4_0_3_0_0",
  "4_0_3_0_1",
  "4_0_3_0_2",
  "4_0_3_0_3",
  "4_0_3_0_4",
  "4_0_3_0_5",
  "4_0_3_0_6",
  "4_0_3_0_7",
  "4_0_3_0_8",
  "4_0_3_0_9",
  "4_0_3_1_0",
  "4_0_3_1_1",
  "4_0_3_1_2",
  "4_0_3_1_3",
  "4_0_3_1_4",
  "4_0_3_1_5",
  "4_0_3_1_6",
  "4_0_3_1_7",
  "4_0_3_1_8",
  "4_0_3_1_9",
  "4_0_3_2_0",
  "4_0_3_2_1",
  "4_0_3_2_2",
  "4_0_3_2_3",
  "4_0_3_2_4",
  "4_0_3_2_5",
  "4_0_3_2_6",
  "4_0_3_2_7",
  "4_0_3_2_8",
  "4_0_3_2_9",
  "5_0_0_2_9",
  "6_0_0_0_4",
  "6_0_0_0_6",
  "6_0_0_0_7",
  "6_0_0_0_8",
  "6_0_0_1_4",
  "6_0_0_1_6",
  "6_0_0_1_7",
  "6_0_0_2_1",
  "6_0_0_2_2",
  "6_0_0_2_3",
  "6_0_0_2_4",
  "6_0_0_2_6",
  "6_0_0_2_7",
  "6_0_0_2_9",
  "7_0_2_1_7",
  "7_0_2_2_2",
  "7_0_2_2_3",
  "7_0_2_2_6",
  "7_0_2_2_7",
  "7_0_2_2_9",
  "8_0_3_0_7",
  "8_0_3_0_9",
  "9_0_1_1_1",
  "9_0_1_1_5",
  "9_0_1_1_7",
  "9_0_1_1_9",
  "10_0_2_0_3",
  "10_0_2_0_6",
  "10_0_2_1_2",
  "11_0_1_1_4",
  "11_0_1_1_5",
  "11_0_1_1_7",
  "11_0_1_1_9",
  "12_1_0_0_4",
  "12_1_0_0_7",
  "12_1_0_1_6",
  "12_1_0_1_7",
  "12_1_0_1_8",
  "12_1_0_2_0",
  "12_1_0_2_2",
  "12_1_0_2_4",
  "12_1_0_2_5",
  "12_1_0_2_6",
  "12_1_0_2_7",
  "12_1_0_2_8",
  "13_1_3_0_2",
  "13_1_3_0_3",
  "13_1_3_0_6",
  "13_1_3_1_4",
  "14_1_1_0_4",
  "14_1_1_0_6",
  "14_1_1_1_1",
  "14_1_1_1_4",
  "14_1_1_1_6",
  "14_1_1_1_7",
  "14_1_1_1_9",
  "14_1_1_2_7",
  "14_1_1_2_9",
  "15_1_0_0_4",
  "15_1_0_0_5",
  "15_1_0_0_9",
  "15_1_0_1_6",
  "15_1_0_1_7",
  "15_1_0_1_9",
  "16_1_3_0_9",
  "16_1_3_1_2",
  "16_1_3_2_4",
  "17_1_1_0_3",
  "17_1_1_1_3",
  "17_1_1_1_4",
  "17_1_1_1_5",
  "17_1_1_1_6",
  "17_1_1_1_8",
  "17_1_1_1_9",
  "18_1_2_0_4",
  "18_1_2_0_6",
  "18_1_2_0_7",
  "18_1_2_0_9",
  "18_1_2_1_0",
  "18_1_2_1_4",
  "18_1_2_1_5",
  "18_1_2_1_6",
  "18_1_2_1_7",
  "18_1_2_1_8",
  "18_1_2_1_9",
  "18_1_2_2_4",
  "18_1_2_2_7",
  "18_1_2_2_9",
  "19_1_3_0_8",
  "19_1_3_1_0",
  "21_1_2_0_4",
  "22_1_1_1_2",
  "22_1_1_1_5",
  "22_1_1_1_6",
  "22_1_1_1_7",
  "22_1_1_1_9",
  "22_1_1_2_4",
  "22_1_1_2_9",
  "23_1_2_0_4",
  "23_1_2_0_7",
  "23_1_2_2_4",
]);

const getRandomInt = (max) => Math.floor(Math.random() * (max + 1));
const fileExists = (filename) => !MISSING_IMAGES.has(filename);

function shuffle(array) {
  let currentIndex = array.length;
  while (currentIndex !== 0) {
    const randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex],
    ];
  }
  return array;
}

function getDoppelgangerImages(chosenSrc, value) {
  if (!chosenSrc) return [];
  const directory = IMAGE_DIR_60;
  let chosenId = chosenSrc.slice(chosenSrc.lastIndexOf("/") + 1, -12);

  const gender = parseInt(chosenId, 10) < 12 ? "0" : "1";
  const genderOffset = gender === "0" ? 0 : 12;

  const [_, __, race, background, costume] = chosenSrc
    .slice(chosenSrc.lastIndexOf("/") + 1, -4)
    .split("_");
  if (!race || !background || !costume) return []; // Defensive check

  let idsToSkip = [chosenId];
  while (idsToSkip.length < (gender === "0" ? 2 : 3)) {
    const randId = (getRandomInt(11) + genderOffset).toString();
    if (!idsToSkip.includes(randId)) idsToSkip.push(randId);
  }

  const images = [];
  for (let i = genderOffset; i < genderOffset + 12; i++) {
    const idStr = i.toString();
    if (idsToSkip.includes(idStr)) continue;

    let foundFile = null;
    for (let attempt = 0; attempt < 10; attempt++) {
      let file;
      const raceId = RACE_POS_MAP[i];
      if (value === 2) {
        file = `${i}_${gender}_${raceId}_${getRandomInt(2)}_${getRandomInt(9)}`;
      } else if (value === 3) {
        file = `${i}_${gender}_${raceId}_${background}_${getRandomInt(9)}`;
      } else {
        file = `${i}_${gender}_${raceId}_${background}_${costume}`;
        if (!fileExists(file))
          file = `${i}_${gender}_${raceId}_${background}_${getRandomInt(9)}`;
      }
      if (fileExists(file)) {
        foundFile = file;
        break;
      }
    }
    if (foundFile) images.push(`${directory}/${foundFile}.png`);
  }

  const originalFile = `${chosenId}_${gender}_${race}_${background}_${costume}`;
  if (fileExists(originalFile)) images.push(`${directory}/${originalFile}.png`);

  return shuffle(images);
}

// ==================================================================================
// REACT COMPONENT
// ==================================================================================

export default function DisguiseEditor({ selectedImage, imageSet, onComplete }) {
  const baseRef = useRef(null);
  const blurLayerRef = useRef(null);
  const scribbleRef = useRef(null);
  const recolorRef = useRef(null); // Note: This ref is unused but kept for structure
  const fullColorRef = useRef(null);
  const pixelateRef = useRef(null);

  const [highResSrc, setHighResSrc] = useState(null);
  const [mat, setMat] = useState(null);
  const [classifier, setClassifier] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [effects, setEffects] = useState({
    scribble: false,
    pixelate: false,
    blurFace: false,
    fullColor: false,
    gaussian: false,
  });
  const [sliderValue, setSliderValue] = useState(1);
  const [finalChoices, setFinalChoices] = useState(imageSet || []);

  const [editLimit, setEditLimit] = useState(4);
  const [sliderCost, setSliderCost] = useState(0);
  const [isLimitDialogOpen, setIsLimitDialogOpen] = useState(false);

  // 1. Load Classifier ONCE
  useEffect(() => {
    setIsLoading(true);
    const faceClassifier = new cv.CascadeClassifier();
    try {
      faceClassifier.load(CASCADE_FILE);
      setClassifier(faceClassifier);
    } catch (e) {
      console.error("Failed to load Cascade Classifier:", e);
      setError("Could not load image processing tools.");
    } finally {
      setIsLoading(false);
    }
    return () => {
      if (faceClassifier) faceClassifier.delete();
    };
  }, []);

  // 2. Load High-Res Image
  useEffect(() => {
    if (selectedImage)
      setHighResSrc(selectedImage.replace(IMAGE_DIR_150, IMAGE_DIR));
  }, [selectedImage]);

  // 3. Draw Base Image & Create Mat
  useEffect(() => {
    if (!highResSrc) return;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = highResSrc;
    img.onload = () => {
      if (mat) mat.delete();
      const newMat = cv.imread(img);
      setMat(newMat);
      if (baseRef.current) {
        const ctx = baseRef.current.getContext("2d");
        ctx.clearRect(0, 0, 600, 600);
        ctx.drawImage(img, 0, 0, 600, 600);
      }
    };
    img.onerror = () => setError("Failed to load selected agent image.");
  }, [highResSrc]);

  // 4. Handle Doppelganger Logic
  useEffect(() => {
    if (sliderValue === 1) {
      setFinalChoices(imageSet);
      return;
    }
    const doppelSet = getDoppelgangerImages(highResSrc, sliderValue);
    setFinalChoices(doppelSet);
  }, [sliderValue, highResSrc, imageSet]);

  // --- 5. ISOLATED useEffects for each visual effect ---

  // Scribble Effect
  useEffect(() => {
    if (!effects.scribble) {
      if (scribbleRef.current) scribbleRef.current.style.visibility = "hidden";
      return;
    }
    if (!mat || !scribbleRef.current) return;

    const dsize = new cv.Size(600, 600);
    let gray = new cv.Mat();
    let edges = new cv.Mat();
    let contours = new cv.MatVector();
    let hierarchy = new cv.Mat();
    let contourImg = new cv.Mat();
    let resized = new cv.Mat();
    try {
      cv.cvtColor(mat, gray, cv.COLOR_RGBA2GRAY, 0);
      cv.Canny(gray, edges, 50, 100);
      cv.findContours(
        edges,
        contours,
        hierarchy,
        cv.RETR_CCOMP,
        cv.CHAIN_APPROX_SIMPLE
      );
      contourImg = cv.Mat.zeros(mat.rows, mat.cols, cv.CV_8UC3);
      for (let i = 0; i < contours.size(); ++i) {
        const color = new cv.Scalar(
          Math.random() * 255,
          Math.random() * 255,
          Math.random() * 255
        );
        cv.drawContours(
          contourImg,
          contours,
          i,
          color,
          1,
          cv.LINE_8,
          hierarchy,
          10
        );
      }
      cv.resize(contourImg, resized, dsize, 0, 0, cv.INTER_AREA);
      cv.imshow(scribbleRef.current, resized);
      scribbleRef.current.style.visibility = "visible";
    } finally {
      gray.delete();
      edges.delete();
      contours.delete();
      hierarchy.delete();
      contourImg.delete();
      resized.delete();
    }
  }, [effects.scribble, mat]);

  // Blur Face Effect
  useEffect(() => {
    if (!effects.blurFace) {
      if (blurLayerRef.current)
        blurLayerRef.current.style.visibility = "hidden";
      return;
    }
    if (!mat || !classifier || !blurLayerRef.current) return;

    let faces = new cv.RectVector();
    let gray = new cv.Mat();
    try {
      cv.cvtColor(mat, gray, cv.COLOR_RGBA2GRAY, 0);
      classifier.detectMultiScale(gray, faces);
      if (faces.size() < 1) return;

      const face = faces.get(0);
      const ctx = blurLayerRef.current.getContext("2d");
      ctx.clearRect(0, 0, 600, 600);
      const xScale = 600 / mat.size().width;
      const yScale = 600 / mat.size().height;
      const w = face.width / 40;
      const h = face.height / 40;
      for (let i = 0; i < 41; i++) {
        for (let j = 0; j < 41; j++) {
          ctx.fillStyle = `rgb(${getRandomInt(255)},${getRandomInt(
            255
          )},${getRandomInt(255)})`;
          ctx.fillRect(
            (face.x + j * w) * xScale,
            (face.y + i * h) * yScale,
            w * xScale,
            h * yScale
          );
        }
      }
      blurLayerRef.current.style.visibility = "visible";
    } finally {
      faces.delete();
      gray.delete();
    }
  }, [effects.blurFace, mat, classifier]);

  // **** THIS IS THE NEWLY ADDED BLOCK ****
  // Pixelate Effect
  useEffect(() => {
    if (!effects.pixelate) {
      if (pixelateRef.current) pixelateRef.current.style.visibility = "hidden";
      return;
    }
    if (!mat || !classifier || !pixelateRef.current || !baseRef.current) return;

    let faces = new cv.RectVector();
    let gray = new cv.Mat();
    try {
      cv.cvtColor(mat, gray, cv.COLOR_RGBA2GRAY, 0);
      classifier.detectMultiScale(gray, faces);
      if (faces.size() < 1) return;

      const face = faces.get(0);
      const ctx = pixelateRef.current.getContext("2d");
      const xScale = 600 / mat.size().width;
      const yScale = 600 / mat.size().height;
      const fx = face.x * xScale;
      const fy = face.y * yScale;
      const fw = face.width * xScale;
      const fh = face.height * yScale;

      ctx.clearRect(0, 0, 600, 600);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        baseRef.current,
        face.x,
        face.y,
        face.width,
        face.height,
        fx,
        fy,
        20,
        20
      );
      ctx.drawImage(pixelateRef.current, fx, fy, 20, 20, fx, fy, fw, fh);
      pixelateRef.current.style.visibility = "visible";
    } finally {
      faces.delete();
      gray.delete();
    }
  }, [effects.pixelate, mat, classifier]);

  // Full Color Effect
  useEffect(() => {
    if (!effects.fullColor) {
      if (fullColorRef.current)
        fullColorRef.current.style.visibility = "hidden";
      return;
    }
    if (!fullColorRef.current) return;
    const ctx = fullColorRef.current.getContext("2d");
    ctx.clearRect(0, 0, 600, 600);
    ctx.fillStyle = `rgba(${getRandomInt(255)},${getRandomInt(
      255
    )},${getRandomInt(255)},0.2)`;
    ctx.fillRect(0, 0, 600, 600);
    fullColorRef.current.style.visibility = "visible";
  }, [effects.fullColor]);

  // Gaussian Blur Effect
  useEffect(() => {
    const blurValue = effects.gaussian ? "blur(5px)" : "";
    const refs = [
      baseRef,
      blurLayerRef,
      scribbleRef,
      recolorRef,
      fullColorRef,
      pixelateRef,
    ];
    refs.forEach((ref) => {
      if (ref.current) {
        // Safe check
        ref.current.style.filter = blurValue;
      }
    });
  }, [effects.gaussian]);

  // --- Handlers ---
  // const toggleEffect = (name) =>
  //   setEffects((prev) => ({ ...prev, [name]: !prev[name] }));
  // const handleSliderChange = (e) =>
  //   setSliderValue(parseInt(e.target.value, 10));

  // --- Handlers ---

  const toggleEffect = (name) => {
    const isAddingEffect = !effects[name];

    if (isAddingEffect) {
      // PREVENT a new effect if the limit is 0
      if (editLimit <= 0) {
        // alert("You have no effect points left!");
        setIsLimitDialogOpen(true);
        return;
      }
      // Decrease the limit when adding an effect
      setEditLimit((prev) => prev - 1);
    } else {
      // Increase the limit when removing an effect
      setEditLimit((prev) => prev + 1);
    }

    // Set the effect state as before
    setEffects((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleSliderChange = (e) => {
    const newSliderValue = parseInt(e.target.value, 10);

    // The "cost" of the slider is its level (1-4) minus 1. Level 1 is free.
    const newSliderCost = newSliderValue - 1;

    // Calculate the difference in cost from the last change
    const costDifference = newSliderCost - sliderCost;

    // Check if we have enough points for this change
    if (editLimit - costDifference < 0) {
      // alert("Not enough effect points to increase doppelgangers!");
      // IMPORTANT: We do not update the slider value, effectively blocking the change
      setIsLimitDialogOpen(true);
      return;
    }

    // If the change is valid, update all relevant states
    setSliderValue(newSliderValue);
    setSliderCost(newSliderCost);
    setEditLimit((prev) => prev - costDifference);
  };

  const handleFinishEditing = () => {
    // 1. Find which effects are currently active
    const activeEffects = Object.keys(effects).filter(key => effects[key]);
  
    // 2. Bundle all the data into a single object
    const disguiseData = {
      appliedEffects: activeEffects,
      finalImageSet: finalChoices,
      sliderLevel: sliderValue,
    };
  
    // 3. Call the function passed down from the parent, sending the data up
    if (onComplete) {
      onComplete(disguiseData);
    }
  };


  if (isLoading)
    return (
      <div className="disguise-wrapper">Loading Agent Disguise Kit...</div>
    );
  if (error) return <div className="disguise-wrapper">{error}</div>;

  return (
    <div className="disguise-wrapper">
      <div className="disguise-editor-container">
        <div className="left-panel">
          <div style={{ position: "relative", width: 600, height: 600 }}>
            <canvas
              ref={baseRef}
              width={600}
              height={600}
              style={{ position: "absolute", zIndex: 0 }}
            />
            <canvas
              ref={blurLayerRef}
              width={600}
              height={600}
              style={{ position: "absolute", zIndex: 4, visibility: "hidden" }}
            />
            <canvas
              ref={recolorRef}
              width={600}
              height={600}
              style={{ position: "absolute", zIndex: 2, visibility: "hidden" }}
            />
            <canvas
              ref={scribbleRef}
              width={600}
              height={600}
              style={{ position: "absolute", zIndex: 3, visibility: "hidden" }}
            />
            <canvas
              ref={fullColorRef}
              width={600}
              height={600}
              style={{ position: "absolute", zIndex: 1, visibility: "hidden" }}
            />
            <canvas
              ref={pixelateRef}
              width={600}
              height={600}
              style={{
                position: "absolute",
                zIndex: 2.5,
                visibility: "hidden",
              }}
            />
          </div>
        </div>

        {/* <Paper
          elevation={4}
          className="right-panel"
          sx={{
            p: 4,
            bgcolor: "#333",
            color: "#fff",
            borderLeft: "4px solid #333",
            boxShadow: "-4px 0 8px rgba(0,0,0,0.5)",
          }}
        >
          <Typography variant="h5" gutterBottom>
            Facial Modification
          </Typography>
          <FormGroup row>
            <FormControlLabel
              control={
                <Checkbox
                  checked={effects.scribble}
                  onChange={() => toggleEffect("scribble")}
                />
              }
              label="Scribble"
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={effects.blurFace}
                  onChange={() => toggleEffect("blurFace")}
                />
              }
              label="Blur Face"
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={effects.pixelate}
                  onChange={() => toggleEffect("pixelate")}
                />
              }
              label="Pixelate"
            />
          </FormGroup>

          <Box mt={4}>
            <Typography variant="h5" gutterBottom>
              Full Modification
            </Typography>
            <FormGroup row>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={effects.fullColor}
                    onChange={() => toggleEffect("fullColor")}
                  />
                }
                label="Full Color"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={effects.gaussian}
                    onChange={() => toggleEffect("gaussian")}
                  />
                }
                label="Gaussian Blur"
              />
            </FormGroup>
          </Box>

          <Box mt={4}>
            <Typography variant="h5" gutterBottom>
              Insert Doppelgangers!
            </Typography>
            <input
              type="range"
              min={1}
              max={4}
              value={sliderValue}
              onChange={handleSliderChange}
              className="slider"
              aria-label="Doppelganger similarity slider"
              style={{ width: "50%", marginBottom: "1rem" }}
            />
            <div className="doppelganger-preview">
              {finalChoices.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`doppelganger-${i}`}
                  width="60px"
                  style={{
                    height: "auto",
                    margin: "5px",
                    borderRadius: "4px",
                    border: "1px solid #888",
                  }}
                />
              ))}
            </div>
          </Box>
        </Paper> */}
        <Paper
          elevation={4}
          className="right-panel"
          sx={{
            p: 4,
            bgcolor: "#333",
            color: "#fff",
            borderLeft: "4px solid #333",
            boxShadow: "-4px 0 8px rgba(0,0,0,0.5)",
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
            {/* ...AND REPLACE THE <Chip> INSIDE IT WITH THIS ONE: */}
            <Chip
              icon={<AutoFixHighIcon />}
              label={`Effect Limit: ${editLimit}`}
              color={editLimit > 0 ? "success" : "error"}
              variant="filled"
              sx={{
                // Add these properties to make the chip bigger
                height: "50px", // Set a taller height
                borderRadius: "80px", // Make the border radius proportional
                fontSize: "1.5rem", // Increase the text size

                // Target the internal MUI classes to resize the icon and label
                "& .MuiChip-icon": {
                  fontSize: "29px", // Make the icon larger
                },
                "& .MuiChip-label": {
                  padding: "0 12px", // Add more space around the text
                },
              }}
            />
          </Box>

          <Typography variant="h5" gutterBottom>
            Facial Modification
          </Typography>
          <FormGroup row>
            {/* Applying the new hover effect styles to each label */}
            <FormControlLabel
              control={
                <Checkbox
                  checked={effects.scribble}
                  onChange={() => toggleEffect("scribble")}
                />
              }
              label="Scribble"
              sx={{
                transition: "transform 0.2s ease-in-out",
                borderRadius: 1,
                p: 1,
                "&:hover": {
                  bgcolor: "rgba(255, 255, 255, 0.1)",
                  transform: "scale(1.05)",
                  cursor: "pointer",
                },
              }}
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={effects.blurFace}
                  onChange={() => toggleEffect("blurFace")}
                />
              }
              label="Blur Face"
              sx={{
                transition: "transform 0.2s ease-in-out",
                borderRadius: 1,
                p: 1,
                "&:hover": {
                  bgcolor: "rgba(255, 255, 255, 0.1)",
                  transform: "scale(1.05)",
                  cursor: "pointer",
                },
              }}
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={effects.pixelate}
                  onChange={() => toggleEffect("pixelate")}
                />
              }
              label="Pixelate"
              sx={{
                transition: "transform 0.2s ease-in-out",
                borderRadius: 1,
                p: 1,
                "&:hover": {
                  bgcolor: "rgba(255, 255, 255, 0.1)",
                  transform: "scale(1.05)",
                  cursor: "pointer",
                },
              }}
            />
          </FormGroup>

          <Box mt={4}>
            <Typography variant="h5" gutterBottom>
              Full Modification
            </Typography>
            <FormGroup row>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={effects.fullColor}
                    onChange={() => toggleEffect("fullColor")}
                  />
                }
                label="Full Color"
                sx={{
                  transition: "transform 0.2s ease-in-out",
                  borderRadius: 1,
                  p: 1,
                  "&:hover": {
                    bgcolor: "rgba(255, 255, 255, 0.1)",
                    transform: "scale(1.05)",
                    cursor: "pointer",
                  },
                }}
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={effects.gaussian}
                    onChange={() => toggleEffect("gaussian")}
                  />
                }
                label="Gaussian Blur"
                sx={{
                  transition: "transform 0.2s ease-in-out",
                  borderRadius: 1,
                  p: 1,
                  "&:hover": {
                    bgcolor: "rgba(255, 255, 255, 0.1)",
                    transform: "scale(1.05)",
                    cursor: "pointer",
                  },
                }}
              />
            </FormGroup>
          </Box>

          <Box mt={4}>
            <Typography variant="h5" gutterBottom>
              Insert Doppelgangers!
            </Typography>
            <input
              type="range"
              min={1}
              max={4}
              value={sliderValue}
              onChange={handleSliderChange}
              className="slider"
              aria-label="Doppelganger similarity slider"
              style={{ width: "50%", marginBottom: "1rem" }}
            />
            <div className="doppelganger-preview">
              {finalChoices.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`doppelganger-${i}`}
                  width="60px"
                  style={{
                    height: "auto",
                    margin: "5px",
                    borderRadius: "4px",
                    border: "1px solid #888",
                  }}
                />
              ))}
            </div>
          </Box>

          <Box mt={4} sx={{ display: 'flex', justifyContent: 'center' }}>
    <Button 
      variant="contained" 
      color="primary" 
      onClick={handleFinishEditing}
      sx={{ width: '50%', p: 1, fontWeight: 'bold' }}
    >
      Next
    </Button>
  </Box>
        </Paper>
      </div>

      <Dialog
      open={isLimitDialogOpen}
      onClose={() => setIsLimitDialogOpen(false)}
      aria-labelledby="effect-limit-dialog-title"
    >
      <DialogTitle id="effect-limit-dialog-title">
        {"Effect Limit Reached"}
      </DialogTitle>
      <DialogContent>
        <DialogContentText>
          You have no effect points left. Please undo a previous effect to add a new one.
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setIsLimitDialogOpen(false)} autoFocus>
          OK
        </Button>
      </DialogActions>
    </Dialog>






    </div>
    
  );
}
