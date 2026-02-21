import React, { useEffect, useRef, useState } from "react";
import {
  Paper,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Typography,
  Box,
} from "@mui/material";
import "./DisguiseEditor.css";

// ---------------------------------------------------------------------------------------------------
const IMAGE_DIR_60 = "images/cherry_picked_pics_60";
const race_is_element_id_is_pos = [
  0, 1, 2, 1, 3, 0, 0, 2, 3, 1, 2, 1, 0, 3, 1, 0, 3, 1, 2, 3, 0, 2, 1, 2,
];

const getRandomInt = (max) => Math.floor(Math.random() * (max + 1));
const fileExists = (filename) => {
  // const missing_images = []; // Optional: your original missing_images list
  const missing_images = [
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
  ];
  return !missing_images.includes(filename);
};

function shuffle(array) {
  let currentIndex = array.length,
    randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex],
    ];
  }
  return array;
}
// ----------------------------------------------------------------------------------------------------

const IMAGE_DIR_150 = "images/cherry_picked_pics_150";
const IMAGE_DIR = "images/cherry_picked_pics";

export default function DisguiseEditor({ selectedImage, imageSet }) {
  const baseRef = useRef(null);
  const blurLayerRef = useRef(null);
  const scribbleRef = useRef(null);
  const recolorRef = useRef(null);
  const fullColorRef = useRef(null);
  const pixelateRef = useRef(null);

  const [highResSrc, setHighResSrc] = useState(null);
  const [mat, setMat] = useState(null);
  const [effects, setEffects] = useState({
    scribble: false,
    pixelate: false,
    blurFace: false,
    fullColor: false,
    gaussian: false,
  });

  // _______________________________________________________________
  const [doppelgangerSets, setDoppelgangerSets] = useState([]);
  const [finalChoices, setFinalChoices] = useState([]);
  const [sliderValue, setSliderValue] = useState(1);

  // _______________________________________________________________

  // Compute high-res path
  useEffect(() => {
    if (selectedImage) {
      setHighResSrc(selectedImage.replace(IMAGE_DIR_150, IMAGE_DIR));
    }
  }, [selectedImage]);

  // Draw base image + init mat
  useEffect(() => {
    if (highResSrc) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = highResSrc;
      img.onload = () => {
        const ctx = baseRef.current.getContext("2d");
        ctx.clearRect(0, 0, 600, 600);
        ctx.drawImage(img, 0, 0, 600, 600);
        const m = cv.imread(img);
        setMat(m);


        // const allSets = [2, 3, 4].map((val) =>
        //   getDoppelgangerImages(img.src, val)
        // );
        // setDoppelgangerSets(allSets);
        setFinalChoices(imageSet);
      };
    }
  }, [highResSrc]);

  // Apply or remove each effect on state change
  useEffect(() => {
    // Scribble
    if (effects.scribble) {
      drawScribble();
      scribbleRef.current.style.visibility = "visible";
    } else {
      scribbleRef.current.style.visibility = "hidden";
    }
    // Blur Face
    if (effects.blurFace) {
      drawBlurFace();
      blurLayerRef.current.style.visibility = "visible";
    } else {
      blurLayerRef.current.style.visibility = "hidden";
    }
    // Pixelate
    if (effects.pixelate) {
      drawPixelate();
      pixelateRef.current.style.visibility = "visible";
    } else {
      pixelateRef.current.style.visibility = "hidden";
    }

    // Full Color
    if (effects.fullColor) {
      drawFullColor();
      fullColorRef.current.style.visibility = "visible";
    } else {
      fullColorRef.current.style.visibility = "hidden";
    }
    // Gaussian
    const layers = [
      baseRef,
      blurLayerRef,
      scribbleRef,
      recolorRef,
      fullColorRef,
    ];
    layers.forEach((r) => {
      if (effects.gaussian) r.current.style.filter = "blur(5px)";
      else r.current.style.filter = "";
    });
  }, [effects]);

  const toggleEffect = (name) => {
    setEffects((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  // Effect draw functions
  const drawScribble = () => {
    var image = new cv.Mat();
    var cannyImage = new cv.Mat();
    if (!mat) return;

    const gray = new cv.Mat();
    const edges = new cv.Mat();
    cv.cvtColor(mat, gray, cv.COLOR_RGBA2GRAY, 0);
    cv.Canny(mat, edges, 50, 100, 3, false);

    var contours = new cv.MatVector();
    var hierarchy = new cv.Mat();
    var poly = new cv.MatVector();

    mat.convertTo(image, cv.CV_8UC3);
    cv.findContours(
      cannyImage,
      contours,
      hierarchy,
      cv.RETR_CCOMP,
      cv.CHAIN_APPROX_SIMPLE
    );
    var contour = new cv.Mat();
    contour = cv.Mat.zeros(mat.rows, mat.cols, cv.CV_8UC3);

    for (let i = 0; i < contours.size(); ++i) {
      var color = new cv.Scalar(
        Math.round(Math.random() * 255),
        Math.round(Math.random() * 255),
        Math.round(Math.random() * 255)
      );
      cv.drawContours(contour, contours, i, color, 1, 8, hierarchy, 10);
    }

    //Resize the created image and store it as a layer we can easily turn on and off later
    var contourScaled = new cv.Mat();
    console.log(contour.size());
    const dsize = new cv.Size(600, 600);
    cv.resize(contour, contourScaled, dsize, 0, 0, cv.INTER_AREA);
    cv.imshow(recolorRef.current, contourScaled);

    //This next bit of code isn't actually used. You will find a number of effects in this code that were started but never finished. This is one of them
    // Draw sth
    image = new cv.Mat();
    cannyImage = new cv.Mat();

    cv.cvtColor(mat, image, cv.COLOR_RGBA2GRAY, 0);
    cv.Canny(mat, cannyImage, 50, 100, 3, false);

    contours = new cv.MatVector();
    hierarchy = new cv.Mat();
    poly = new cv.MatVector();

    mat.convertTo(image, cv.CV_8UC3);
    cv.findContours(
      cannyImage,
      contours,
      hierarchy,
      cv.RETR_CCOMP,
      cv.CHAIN_APPROX_SIMPLE
    );

    contour = new cv.Mat();
    contour = cv.Mat.zeros(mat.rows, mat.cols, cv.CV_8UC3);

    for (let i = 0; i < contours.size(); ++i) {
      var color = new cv.Scalar(
        Math.round(Math.random() * 255),
        Math.round(Math.random() * 255),
        Math.round(Math.random() * 255)
      );
      cv.drawContours(contour, contours, i, color, 1, 8, hierarchy, -1);
    }
    contourScaled = new cv.Mat();
    console.log(contour.size());
    cv.resize(contour, contourScaled, dsize, 0, 0, cv.INTER_AREA);
    cv.imshow(scribbleRef.current, contourScaled);
    // cv.findContours(edges, contours, hierarchy, cv.RETR_CCOMP, cv.CHAIN_APPROX_SIMPLE);

    // const contourImg = cv.Mat.zeros(mat.rows, mat.cols, cv.CV_8UC4);

    // for (let i = 0; i < contours.size(); i++) {
    //   const color = new cv.Scalar(Math.random() * 255, Math.random() * 255, Math.random() * 255, 255);

    //   // FIX: Increase the line thickness from 1 to 3 to make the effect bolder.
    //   cv.drawContours(contourImg, contours, i, color, 3);
    // }

    // const resized = new cv.Mat();
    // cv.resize(contourImg, resized, new cv.Size(600, 600), 0, 0, cv.INTER_AREA);
    // cv.imshow(scribbleRef.current, resized);

    // // Clean up memory to prevent leaks
    // gray.delete();
    // edges.delete();
    // contours.delete();
    // hierarchy.delete();
    // contourImg.delete();
    // resized.delete();
  };

  const drawBlurFace = () => {
    if (!mat) return;
    const classifier = new cv.CascadeClassifier();
    classifier.load("haarcascade_frontalface_default.xml");
    const faces = new cv.RectVector();
    classifier.detectMultiScale(mat, faces);
    if (faces.size() < 1) return;
    const face = faces.get(0);
    const ctx = blurLayerRef.current.getContext("2d");
    ctx.clearRect(0, 0, 600, 600);
    const xScale = 600 / mat.size().width;
    const yScale = 600 / mat.size().height;
    const w = face.width / 40;
    const h = face.height / 40;
    for (let i = 0; i < 41; i++)
      for (let j = 0; j < 41; j++) {
        ctx.fillStyle = `rgb(${Math.floor(Math.random() * 256)},${Math.floor(
          Math.random() * 256
        )},${Math.floor(Math.random() * 256)})`;
        ctx.fillRect(
          (face.x + j * w) * xScale,
          (face.y + i * h) * yScale,
          w * xScale,
          h * yScale
        );
      }
  };

  const drawFullColor = () => {
    const ctx = fullColorRef.current.getContext("2d");
    ctx.clearRect(0, 0, 600, 600);
    ctx.fillStyle = `rgba(${Math.floor(Math.random() * 256)},${Math.floor(
      Math.random() * 256
    )},${Math.floor(Math.random() * 256)},0.2)`;
    ctx.fillRect(0, 0, 600, 600);
  };
  const drawPixelate = () => {
    if (!mat) return;
    const ctx = pixelateRef.current.getContext("2d");
    // detect face same as blurFace
    const classifier = new cv.CascadeClassifier();
    classifier.load("haarcascade_frontalface_default.xml");
    const faces = new cv.RectVector();
    classifier.detectMultiScale(mat, faces);
    if (faces.size() < 1) return;
    const face = faces.get(0);

    // compute scale factors
    const xScale = 600 / mat.size().width;
    const yScale = 600 / mat.size().height;
    const fx = face.x * xScale;
    const fy = face.y * yScale;
    const fw = face.width * xScale;
    const fh = face.height * yScale;

    // draw pixelated face
    ctx.clearRect(0, 0, 600, 600);
    // turn off smoothing
    ctx.imageSmoothingEnabled = false;
    // draw tiny face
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
    // scale it back up
    ctx.drawImage(pixelateRef.current, fx, fy, 20, 20, fx, fy, fw, fh);
  };
  // --------------------------------------------------------------------------------
  // once image loaded and mat is ready
  // useEffect(() => {
  //   if (highResSrc) {
  //     const img = new Image();
  //     img.crossOrigin = "anonymous";
  //     img.src = highResSrc;
  //     img.onload = () => {
  //       const ctx = baseRef.current.getContext("2d");
  //       ctx.clearRect(0, 0, 600, 600);
  //       ctx.drawImage(img, 0, 0, 600, 600);
  //       const m = cv.imread(img);
  //       setMat(m);

  //       // Now that the image is loaded and img is defined,
  //       // compute doppelgänger sets using img.src
  //       const allSets = [2, 3, 4].map((val) =>
  //         getDoppelgangerImages(img.src, val)
  //       );
  //       setDoppelgangerSets(allSets);
  //       setFinalChoices(imageSet);
  //     };
  //   }
  // }, [highResSrc]);
 
  
  

  // function getDoppelgangerImages(chosenSrc, value) {
  //   const directory = IMAGE_DIR_60;
  //   let chosenId = chosenSrc.slice(-14, -12);
  //   if (chosenId.startsWith("/")) chosenId = chosenId[1];

  //   let gender = chosenId < 12 ? "0" : "1";
  //   let genderOffset = gender === "0" ? 0 : 12;

  //   const race = chosenSrc.slice(-9, -8);
  //   const background = chosenSrc.slice(-7, -6);
  //   const costume = chosenSrc.slice(-5, -4);

  //   let idsToSkip = [];
  //   let file;

  //   do {
  //     const randId = (getRandomInt(11) + genderOffset).toString();
  //     if (randId !== chosenId) {
  //       idsToSkip.push(randId);
  //     }
  //   } while (idsToSkip.length < (gender === "0" ? 1 : 2));

  //   const images = [];
  //   for (let i = genderOffset; i < genderOffset + 12; i++) {
  //     const idStr = i.toString();
  //     if (idStr === chosenId || idsToSkip.includes(idStr)) continue;

  //     if (value === 2) {
  //       do {
  //         file = `${i}_${gender}_${race_is_element_id_is_pos[i]}_${getRandomInt(
  //           2
  //         )}_${getRandomInt(9)}`;
  //       } while (!fileExists(file));
  //     }
  //     if (value === 3) {
  //       do {
  //         file = `${i}_${gender}_${
  //           race_is_element_id_is_pos[i]
  //         }_${background}_${getRandomInt(9)}`;
  //       } while (!fileExists(file));
  //     }
  //     if (value === 4) {
  //       do {
  //         file = `${i}_${gender}_${race_is_element_id_is_pos[i]}_${background}_${costume}`;
  //         if (!fileExists(file)) {
  //           file = `${i}_${gender}_${
  //             race_is_element_id_is_pos[i]
  //           }_${background}_${getRandomInt(9)}`;
  //         }
  //       } while (!fileExists(file));
  //     }

  //     images.push(`${directory}/${file}.png`);
  //   }

  //   images.push(
  //     `${directory}/${chosenId}_${gender}_${race}_${background}_${costume}.png`
  //   );
  //   return shuffle(images);
  // }

  function getDoppelgangerImages(chosenSrc, value) {
    if (!chosenSrc) return []; // Guard clause if the image source isn't ready
  
    const directory = IMAGE_DIR_60;
    let chosenId = chosenSrc.slice(-14, -12);
    if (chosenId.startsWith("/")) chosenId = chosenId[1];
  
    let gender = parseInt(chosenId) < 12 ? "0" : "1";
    let genderOffset = gender === "0" ? 0 : 12;
  
    const race = chosenSrc.slice(-9, -8);
    const background = chosenSrc.slice(-7, -6);
    const costume = chosenSrc.slice(-5, -4);
  
    // This logic is okay, but can be slightly improved for clarity
    let idsToSkip = [chosenId];
    while (idsToSkip.length < (gender === "0" ? 2 : 3)) {
        const randId = (getRandomInt(11) + genderOffset).toString();
        if (!idsToSkip.includes(randId)) {
            idsToSkip.push(randId);
        }
    }
  
    const images = [];
    for (let i = genderOffset; i < genderOffset + 12; i++) {
      const idStr = i.toString();
      if (idsToSkip.includes(idStr)) continue;
  
      let foundFile = null;
  
      // A SAFE, FINITE a loop to find a file instead of a random do...while
      for (let costumeAttempt = 0; costumeAttempt < 10; costumeAttempt++) {
          let file;
          if (value === 2) {
               file = `${i}_${gender}_${race_is_element_id_is_pos[i]}_${getRandomInt(2)}_${getRandomInt(9)}`;
          } else if (value === 3) {
              file = `${i}_${gender}_${race_is_element_id_is_pos[i]}_${background}_${costumeAttempt}`;
          } else { // value === 4
              file = `${i}_${gender}_${race_is_element_id_is_pos[i]}_${background}_${costume}`;
              if (!fileExists(file)) { // fallback for value 4
                   file = `${i}_${gender}_${race_is_element_id_is_pos[i]}_${background}_${costumeAttempt}`;
              }
          }
          
          if (fileExists(file)) {
              foundFile = file;
              break; // Exit the inner loop once a file is found
          }
      }
      
      if (foundFile) {
          images.push(`${directory}/${foundFile}.png`);
      }
    }
  
    // Add the original agent back
    images.push(
      `${directory}/${chosenId}_${gender}_${race}_${background}_${costume}.png`
    );
  
    return shuffle(images);
  }





  const handleSliderChange = (e) => {
    const val = parseInt(e.target.value);
    setSliderValue(val);
    if (val === 1) {
      setFinalChoices(imageSet);
    } else {
      // setFinalChoices(doppelgangerSets[val - 2] || []);
      const doppelSet = getDoppelgangerImages(highResSrc, val);
      setFinalChoices(doppelSet);
    }
  };

  // --------------------------------------------------------------------------------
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
            style={{ position: "absolute", zIndex: 2.5, visibility: "hidden" }}
          />
        </div>
      </div>

      {/* 
      <div className="right-panel">
        <h2>Facial Modification</h2>

        <div className="effect-row">
          <label>
            <input
              type="checkbox"
              checked={effects.scribble}
              onChange={() => toggleEffect("scribble")}
            />
            Scribble
          </label>
          <label>
            <input
              type="checkbox"
              checked={effects.blurFace}
              onChange={() => toggleEffect("blurFace")}
            />
            Blur Face
          </label>
        </div>
        <h2>Full Modification</h2>

        <div className="effect-row">

          <label>
            <input
              type="checkbox"
              checked={effects.fullColor}
              onChange={() => toggleEffect("fullColor")}
            />
            Full Color
          </label>
          <label>
            <input
              type="checkbox"
              checked={effects.gaussian}
              onChange={() => toggleEffect("gaussian")}
            />
            Gaussian Blur
          </label>
        </div>
      </div> */}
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
            sx={{
              "&:hover": {
                bgcolor: "#222",
                cursor: "pointer",
                borderRadius: 1,
              },
              p: 1,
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
              "&:hover": {
                bgcolor: "#222",
                cursor: "pointer",
                borderRadius: 1,
              },
              p: 1,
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
              "&:hover": {
                bgcolor: "#222",
                cursor: "pointer",
                borderRadius: 1,
              },
              p: 1,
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
                "&:hover": {
                  bgcolor: "#222",
                  cursor: "pointer",
                  borderRadius: 1,
                },
                p: 1,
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
                "&:hover": {
                  bgcolor: "#222",
                  cursor: "pointer",
                  borderRadius: 1,
                },
                p: 1,
              }}
            />
          </FormGroup>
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
        </Box>
      </Paper>
    </div>
    </div>
  );
}
