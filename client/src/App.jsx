import React, { useState, useEffect } from "react";
import { io } from "socket.io-client";
import LandingPage from "./components/LandingPage";
import ModeSel from "./components/ModeSel";
import RandomImageSelector from "./components/RandomImageSelector";
import DisguiseEditor from "./components/DisguiseEditor";
import EncryptionScreen from "./components/EncryptionScreen";
import PasswordScreen from "./components/PasswordScreen";
import WaitingScreen from "./components/WaitingScreen";
import GuessingScreen from "./components/GuessingScreen";
import WelcomeScreen from "./components/WelcomeScreen";
import BountyHunterScreen from "./components/BountyHunterScreen";
import MatchmakingWaitingScreen from "./components/MatchmakingWaitingScreen";
import Player1StatusScreen from "./components/Player1StatusScreen";



const socket = io("http://localhost:3000");

const App = () => {
  const [started, setStarted] = useState(true); 
  const [modeSelPage, setModeSelPage] = useState(false);

  const [selectedImage, setSelectedImage] = useState(null);
  const [imageSet, setImageSet] = useState([]);

  const [editingStarted, setEditingStarted] = useState(false);

  const [showEncryptionScreen, setShowEncryptionScreen] = useState(false);
  const [showPasswordScreen, setShowPasswordScreen] = useState(false);

  const [disguiseDataa, setDisguiseDataa] = useState(null);
  const [password, setPassword] = useState("");

  const [showWaitingScreen, setShowWaitingScreen] = useState(false);

  const [showBountyHunterScreen, setShowBountyHunterScreen] = useState(false);

  const [showGuessingScreen, setShowGuessingScreen] = useState(false);
  const [show_firstplayer_view, setShow_firstplayer_view] = useState(false);

  const [showWelcomeScreen, setShowWelcomeScreen] = useState(false);
  const [palyer_one_server_responce, setpalyer_one_server_responce] =
    useState(false);

  const [mode, setMode] = useState(null);
  const [roomCode, setRoomCode] = useState(""); // the user typed 5 letter code



  // at top of App()
const [roomId, setRoomId] = useState(null);
const [player1DataReceived, setPlayer1DataReceived] = useState(false);
const [playerRole, setPlayerRole] = useState(null); // "player1" | "player2" | null


// NEW
const [showPlayer1Status, setShowPlayer1Status] = useState(false);
const [player1Status, setPlayer1Status] = useState("waiting"); 
// "waiting" | "win" | "lose"

const [player2Result, setPlayer2Result] = useState(null); 
// "win" | "lose" | null



  useEffect(() => {
    socket.on("assign-role", ({ role, roomId }) => {
      setRoomId(roomId); 
      setPlayerRole(role);  // <--- new
      console.log("Assigned as:", role, "with room id ", roomId);
      if (role === "player1") {
        console.log("player oneeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee");
        setpalyer_one_server_responce(true); 
        setShowWelcomeScreen(true);      // show only after role confirmed
      } else if (role === "player2") {
        console.log("player2222222222222222222222222222222222222222222");
        setShowBountyHunterScreen(true); 
        setShowWaitingScreen(true);      // this is your P2 waiting-for-disguise screen
      }
      // You can also store roomId in state if needed
    });
  }, []);



  useEffect(() => {
    socket.on("player1-data", ({ selectedImage, disguiseDataa }) => {
      setSelectedImage(selectedImage);
      setDisguiseDataa(disguiseDataa);
      setPlayer1DataReceived(true);
    });
    
  }, []);

  // Listen for final guess results coming from Player 2 (via server)
useEffect(() => {
  const handleGuessResult = ({ isCorrect }) => {
    if (playerRole === "player1") {
      if (isCorrect) {
        setPlayer1Status("lose");
      } else {
        setPlayer1Status("win");
      }
      setShowPlayer1Status(true);
    }
  };

  socket.on("guess-result", handleGuessResult);
  return () => socket.off("guess-result", handleGuessResult);
}, [playerRole]);

  

  const handleStart = () => {
    setStarted(false);
    setModeSelPage(true);
  };
  const handlenext = () => {
    setEditingStarted(true);
    // setStarted(true);
    setShow_firstplayer_view(false);
  };

  const handleDisguiseComplete = (disguiseData) => {
    setDisguiseDataa(disguiseData);
    console.log("Disguise data received in App.jsx:", disguiseDataa);
   
    setEditingStarted(false);
    setShowEncryptionScreen(true);
  };

  const handleServerConnectt = (selectedMode, selectedRoomCode = "") => {
    console.log("Player is Ready! Connecting to the game...");
    console.log("Player selected mode:", selectedMode, "roomCode:", selectedRoomCode);
    setMode(selectedMode);


    if (selectedMode === "room") {
      const normalizedCode = selectedRoomCode.trim().toUpperCase();
      setRoomCode(normalizedCode);
      socket.emit("join-room", normalizedCode);
      console.log("Emitted join-room with code:", normalizedCode);
    }
  
    if (selectedMode === "random") {
      socket.emit("join-random");
      console.log("Emitted join-random");
    }
  
    if (selectedMode === "single") {
      // no need to talk to server
      // setpalyer_one_server_responce(true);   // treat as player1 locally
      // setShowWelcomeScreen(true);
      // setShowWaitingScreen(false);
    }
  
    // In all cases, hide mode selection
    setModeSelPage(false);
  
    // // For random and room we show a generic waiting state
    // if (selectedMode === "random" || selectedMode === "room") {
    //   setShowWaitingScreen(true);
    // }
   





    // setShowWelcomeScreen(true);
    // setModeSelPage(false);
    // setShowWaitingScreen(true)
  };


  const handleEncryptChoice = () => {
    console.log("User chose to encrypt.");
   
    // We will add the logic for the next screen here later
    setShowEncryptionScreen(false); // Hide the screen for now
    setShowPasswordScreen(true);
  };

  const handleSkipEncryptChoice = () => {
    console.log("User chose NOT to encrypt.");
    // We will add the logic for the next screen here later
    setShowEncryptionScreen(false); // Hide the screen for now
    // setShowWaitingScreen(true)
    // setShowGuessingScreen(true); // <-- CHANGE HERE
    {console.log("player one emitted", roomId, selectedImage, disguiseDataa )}
    socket.emit("player1-data", {
      roomId,
      selectedImage,
      disguiseDataa
    }); 
    
    setPlayer1Status("waiting");
  setShowPlayer1Status(true);
  };

  const handlePasswordSubmit = (password) => {
    console.log("Password received in App.jsx:", password);
    setPassword(password);
    
    setShowPasswordScreen(false);
   
    // setShowGuessingScreen(true); 

    socket.emit("player1-data", {
      roomId,
      selectedImage,
      disguiseDataa
    }); 
    setPlayer1Status("waiting");
  setShowPlayer1Status(true);
  };

  // In App.jsx...
  const onGuessComplete = (isCorrect) => {
    // if (isCorrect) {
    //   console.log("Player 2 won the game!");
    
    // } else {
    //   console.log("Player 2 lost the game!");
     
    // }

    // Only Player 2 should be calling this
  if (playerRole === "player2") {
    if (isCorrect) {
      console.log("Player 2 won the game!");
      setPlayer2Result("win");
    } else {
      console.log("Player 2 lost the game!");
      setPlayer2Result("lose");
    }

    // 🔥 Tell server the result so it can notify Player 1
    socket.emit("guess-result", {
      roomId,
      isCorrect,
    });
  } else {
    console.log("onGuessComplete called, but role is:", playerRole);
  }
   
  };
  const handlepalyer_one = () => {
    console.log("player 1 is now moving toward  radomimage slector ");
    setShow_firstplayer_view(true);
    setShowWelcomeScreen(false);
  };

  // In App.js
  const handleStartBountyHunt = () => {
    console.log("Bounty hunt is starting!");
    setShowBountyHunterScreen(false);
    
    setShowGuessingScreen(true);
  };

  return (
    <>
      {started && <LandingPage onStart={handleStart} />}
      {modeSelPage && <ModeSel handleServer={handleServerConnectt} />}

      {(mode === "random" || mode === "room") &&
  playerRole === null && (   // only before we know if we're p1/p2
    <MatchmakingWaitingScreen mode={mode} roomCode={roomCode} />
)}


      

      

      {/* {-----------------------------------------player 1 starts  ------------------------------------} */}
      {/* {player1starting page } needs to be ctreated  */}

      {showWelcomeScreen && palyer_one_server_responce && (
        <WelcomeScreen handleServerConnect={handlepalyer_one} />
      )}

      {show_firstplayer_view && (
        <RandomImageSelector
          onImageSelect={setSelectedImage}
          onImageSet={setImageSet}
          onNext={handlenext}
        />
      )}

      {editingStarted && (
        <DisguiseEditor
          selectedImage={selectedImage}
          imageSet={imageSet}
          onComplete={handleDisguiseComplete}
        />
      )}

      {showEncryptionScreen && (
        <EncryptionScreen
          onEncrypt={handleEncryptChoice}
          onSkip={handleSkipEncryptChoice}
        />
      )}
      {showPasswordScreen && (
        <PasswordScreen onSubmitPassword={handlePasswordSubmit} />
      )}

{playerRole === "player1" && showPlayer1Status && (
  <Player1StatusScreen status={player1Status} />
)}

      {console.log("hih, this disguis dtauwa", disguiseDataa, selectedImage)}
      {/* {-----------------------------------------player 1 ends ------------------------------------} */}

      {/* {-----------------------------------------player 2 syarts  ------------------------------------} */}
      {/* {player21starting page } needs to be ctreated  */}
      {showBountyHunterScreen && showWaitingScreen && (
        <BountyHunterScreen onStart={handleStartBountyHunt}   disabled={!player1DataReceived} />
      )}
      {showGuessingScreen && (
        <GuessingScreen
          selectedImage={selectedImage}
          disguiseData={disguiseDataa}
          onGuessComplete={onGuessComplete}
         
        />
      )}
      {/* {-----------------------------------------player 2 ends  ------------------------------------} */}
      {/* {showWinnerScreen && <WinnerScreen />} */}
    </>
  );
};

export default App;
