import { useEffect, useState } from "react";
import axios from "axios";
import { timeAgo } from "IOT/utils/timeAgo";

export default function statePump() {
  const [state, setState] = useState("--");
  const [since, setSince] = useState("--");
  const [threshold, setThreshold] = useState(null);

  const fetchData = async () => {
    try {
      // === STATE POMPA ===
      const pumpRes = await axios.get("http://10.110.88.58:3001/state-pompa/latest");

      if (pumpRes.data?.length > 0) {
        const pump = pumpRes.data[0];
        const pumpState = pump.state.toUpperCase();

        setState(pumpState);
        setSince(`${pumpState} from ${timeAgo(pump.createdAt)}`);
      }

      // === THRESHOLD MOISTURE ===
      const thresholdRes = await axios.get("http://10.110.88.58:3001/threshold-moisture/latest");

      if (thresholdRes.data?.length > 0) {
        setThreshold(Number(thresholdRes.data[0].value));
      }
    } catch (error) {
      console.error("Error fetching pump data:", error);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 1000);
    return () => clearInterval(interval);
  }, []);

  return {
    state,
    setState,
    since,
    threshold,
    setThreshold,
  };
}
