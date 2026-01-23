import { useEffect, useState } from "react";
import axios from "axios";
import { timeAgo } from "IOT/utils/timeAgo";

export default function stateServo() {
  const [state, setState] = useState("--");
  const [since, setSince] = useState("--");
  const [threshold, setThreshold] = useState(null); // NUMBER

  const fetchData = async () => {
    try {
      // === SERVO STATE ===
      const servoRes = await axios.get("http://10.110.88.58:3001/state-servo/latest");

      if (servoRes.data?.length > 0) {
        const servo = servoRes.data[0];
        const servoState = servo.state.toUpperCase();

        setState(servoState);
        setSince(`${servoState} from ${timeAgo(servo.createdAt)}`);
      }

      // === THRESHOLD TEMPERATURE ===
      const thresholdRes = await axios.get("http://10.110.88.58:3001/threshold-temperature/latest");

      if (thresholdRes.data?.length > 0) {
        setThreshold(Number(thresholdRes.data[0].value));
      }
    } catch (error) {
      console.error("Error fetching servo data:", error);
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
