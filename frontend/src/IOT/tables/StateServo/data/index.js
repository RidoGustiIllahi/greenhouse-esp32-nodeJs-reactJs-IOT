import axios from "axios";

export const fetchDevices = async () => {
  const res = await axios.get("http://localhost:3001/state-servo/desc");
  return res.data;
};
