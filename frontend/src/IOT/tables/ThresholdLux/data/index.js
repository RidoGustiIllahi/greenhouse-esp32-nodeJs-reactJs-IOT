import axios from "axios";

export const fetchDevices = async () => {
  const res = await axios.get("http://localhost:3001/threshold-lux/desc");
  return res.data;
};
