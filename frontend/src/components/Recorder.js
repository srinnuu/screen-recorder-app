import React, { useState, useRef } from "react";
import { uploadRecording } from "../api";

const Recorder = ({ onUpload }) => {
  const [recording, setRecording] = useState(null);
  const [timer, setTimer] = useState(0);
  const [isRecording, setIsRecording] = useState(false);

  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getDisplayMedia({
      video: true,
      audio: true
    });

    const recorder = new MediaRecorder(stream);
    recorder.ondataavailable = (e) => chunksRef.current.push(e.data);

    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: "video/webm" });
      setRecording(blob);
      chunksRef.current = [];
    };

    recorder.start();
    mediaRecorderRef.current = recorder;
    setIsRecording(true);

    let seconds = 0;
    const interval = setInterval(() => {
      if (seconds >= 180) stopRecording();
      else setTimer(++seconds);
    }, 1000);

    recorder.onstop = () => clearInterval(interval);
  };

  const stopRecording = () => {
    mediaRecorderRef.current.stop();
    setIsRecording(false);
  };

  const handleUpload = async () => {
    if (!recording) return;
    const response = await uploadRecording(recording);
    onUpload(response.data);
    setRecording(null);
    setTimer(0);
  };

  return (
    <div>
      <button onClick={startRecording} disabled={isRecording}>Start</button>
      <button onClick={stopRecording} disabled={!isRecording}>Stop</button>
      <p>Timer: {timer}s</p>

      {recording && (
        <div>
          <video controls src={URL.createObjectURL(recording)} />
          <button onClick={handleUpload}>Upload</button>
          <a href={URL.createObjectURL(recording)} download="recording.webm">
            Download
          </a>
        </div>
      )}
    </div>
  );
};

export default Recorder;