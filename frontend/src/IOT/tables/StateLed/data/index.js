import axios from "axios";

export const fetchDevices = async () => {
  const res = await axios.get("http://localhost:3001/state-led/desc");
  return res.data;
};
