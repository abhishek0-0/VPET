import React, { useEffect, useState } from "react";
import { Grow, Tooltip, Zoom } from "@mui/material";
import "./RandomImageSelector.css";
import {
  Grid,
  Typography,
  Button,
  Card,
  CardContent,
  Box,
} from "@mui/material";

// STATIC DATA
const race_is_element_id_is_pos = [
  0, 1, 2, 1, 3, 0, 0, 2, 3, 1, 2, 1, 0, 3, 1, 0, 3, 1, 2, 3, 0, 2, 1, 2,
];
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

const fileExists = (filename) => !missing_images.includes(filename);
const getRandomInt = (max) => Math.floor(Math.random() * (max + 1));

const getRandomFile = (repetitionArrayIn = []) => {
  let id;
  do {
    id = getRandomInt(23);
  } while (repetitionArrayIn.includes(id.toString()));

  let gender = id >= 12 ? 1 : 0;
  let file = `${id}_${gender}_${race_is_element_id_is_pos[id]}_${getRandomInt(
    2
  )}_${getRandomInt(9)}`;
  return fileExists(file) ? file : getRandomFile(repetitionArrayIn);
};

const getRandomImages = (directory, count) => {
  const og_images = [];
  const ids = [];
  for (let i = 0; i < count; i++) {
    const image = getRandomFile(ids);
    og_images.push(`${directory}/${image}.png`);
    let prefix = image.substring(0, 2);
    if (prefix[1] === "_") prefix = prefix[0];
    ids.push(prefix);
  }
  return og_images;
};

const RandomImageSelector = ({
  directory = "images/cherry_picked_pics_150",
  count = 10,
  onImageSelect, onImageSet, onNext 
}) => {
  const [imageSet, setImageSet] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const images = getRandomImages(directory, count);
    setImageSet(images);
     if (onImageSet) onImageSet(images);  // send to parent
  }, [directory, count]);

  // useEffect(() => {
  //   console.log("Selected Image:", selectedImage);
  // }, [selectedImage]);

  return (
    <Box
      className="main"
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        padding: 2,
      }}
    >
      <Grid container className="selector-container">
        {/* Left Panel */}
        <Grid item xs={12} md={6} className="image-scroll-area">
          <Box display="grid" gridTemplateColumns="repeat(2, 1fr)" gap={2}>
            {imageSet.map((src, idx) => (
              //<Grow in timeout={400 + idx * 100} key={idx}>
              <img
                key={idx}
                src={src}
                alt={`Agent ${idx}`}
                className="agent-image"
                onClick={() => {
                  setSelectedImage(src);
                  if (onImageSelect) onImageSelect(src);  // send to parent
                }}
              />

              //</Grow>
            ))}
          </Box>
        </Grid>

        {/* Right Panel */}
        <Grid>
          <Card
            className="card"
            sx={{
              boxShadow: 6,
              color: "white",
              bgcolor: "#000", // manually set background color here
            }}
          >
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography
                variant="h4"
                align="center"
                gutterBottom
                sx={{
                  fontWeight: "bold", // <-- Font styling
                  fontSize: "32px", // <-- Title font size
                }}
              >
                Pick Your Agent
              </Typography>

              <Box sx={{ textAlign: "center", marginBottom: 2 }}>
                <img
                  src={selectedImage || "images/black.png"}
                  alt="Selected Agent"
                  className={`agent-preview ${
                    !selectedImage ? "placeholder" : ""
                  }`}
                />
              </Box>

              <textarea
                readOnly
                value="You will be responsible for this agent safety!"
                className="agent-text"
              />
            </CardContent>

            <Tooltip title="Lock in your agent!" arrow>
              <Zoom in style={{ transitionDelay: "300ms" }}>
              <Button
  variant="contained"
  fullWidth
  disabled={!selectedImage} // 🚫 disables button until image is selected
  sx={{
    bgcolor: "#e57373",
    fontSize: "20px",
    padding: "16px 0",
    borderRadius: 1,
    transition: "transform 0.2s ease",
    "&:hover": {
      bgcolor: "#ef5350",
      transform: "scale(1.05)",
    },
    "&.Mui-disabled": {
      bgcolor: "#9e9e9e", // Optional: gray out disabled button
      color: "#fff",
      cursor: "not-allowed",
    },
  }}
  onClick={onNext} // 👈 trigger transition
>
  NEXT
</Button>

              </Zoom>
            </Tooltip>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default RandomImageSelector;
