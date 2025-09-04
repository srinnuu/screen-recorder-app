import React, { useEffect, useState } from "react";
import { fetchRecordings } from "../api";

const RecordingsList = () => {
  const [recordings, setRecordings] = useState([]);

  useEffect(() => {
    fetchRecordings().then(res => setRecordings(res.data));
  }, []);

  return (
    <div>
      <h3>Uploaded Recordings</h3>
      <ul>
        {recordings.map(r => (
          <li key={r.id}>
            <p>{r.filename} ({(r.size/1024).toFixed(1)} KB) - {r.createdAt}</p>
            <video src={r.url} controls width="300" />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecordingsList;