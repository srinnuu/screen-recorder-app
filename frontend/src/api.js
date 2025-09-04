import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

export const uploadRecording = async (blob) => {
  const formData = new FormData();
  formData.append("recording", blob);
  return axios.post(`${API_URL}/recordings`, formData);
};

export const fetchRecordings = () => {
  return axios.get(`${API_URL}/recordings`);
};