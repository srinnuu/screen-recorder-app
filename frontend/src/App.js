import React, { useState } from "react";
import Recorder from "./components/Recorder";
import RecordingsList from "./components/RecordingsList";
import "./App.css";

function App() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div>
      <h1>Screen Recorder App</h1>
      <Recorder onUpload={() => setRefresh(!refresh)} />
      <RecordingsList key={refresh} />
    </div>
  );
}

export default App;