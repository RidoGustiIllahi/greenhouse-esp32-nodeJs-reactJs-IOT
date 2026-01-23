import axios from "axios";

export const fetchDevices = async () => {
  const res = await axios.get("http://10.110.88.58:3001/threshold-moisture/desc");
  return res.data;
};
