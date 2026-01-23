import { useEffect, useState } from "react";
import axios from "axios";
import { timeAgo } from "IOT/utils/timeAgo";

export default function stateLed() {
  const [state, setState] = useState("--");
  const [since, setSince] = useState("--");
  const [threshold, setThreshold] = useState("null");

  const fetchData = async () => {
    try {
      // === STATE LED ===
      const ledRes = await axios.get("http://10.110.88.58:3001/state-led/latest");

      if (ledRes.data?.length > 0) {
        const led = ledRes.data[0];
        const ledState = led.state.toUpperCase();

        setState(ledState);
        setSince(`${ledState} from ${timeAgo(led.createdAt)}`);
      }

      // === THRESHOLD LUX ===
      const thresholdRes = await axios.get("http://10.110.88.58:3001/threshold-lux/latest");

      if (thresholdRes.data?.length > 0) {
        setThreshold(Number(thresholdRes.data[0].value));
      }
    } catch (error) {
      console.error("Error fetching LED data:", error);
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
