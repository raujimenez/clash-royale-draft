import axios from "axios";

const API_URL = (process.env.REACT_APP_API_URL || "http://localhost:8080").replace(/\/+$/, "");

export default function getPlayerCardInfo(playerId) {
  return axios.get(
      `${API_URL}/getPlayer/%23${playerId}`,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
}
