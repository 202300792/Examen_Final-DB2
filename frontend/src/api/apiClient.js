import axios from "axios";

const API_BASE_URL = "http://localhost:3000/api";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

export const getArtists = () => apiClient.get("/artists");
export const getSongs = () => apiClient.get("/songs");
export const getStreams = () => apiClient.get("/streams");
export const getTopStreams = () => apiClient.get("/streams/top");
export const getUsers = () => apiClient.get("/users");
export const getZombies = () => apiClient.get("/users/zombies");

export default apiClient;
