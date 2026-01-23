import { useEffect, useState } from "react";
import axios from "axios";
import { timeAgo } from "IOT/utils/timeAgo";

export default function dataSystemMode() {
  const [mode, setMode] = useState("auto");
  const [since, setSince] = useState("");
  const [color, setColor] = useState("success");
  const [icon, setIcon] = useState("autorenew");

  const applyModeConfig = (mode) => {
    if (mode === "manual") {
      setColor("warning");
      setIcon("handyman");
    } else {
      setColor("success");
      setIcon("autorenew");
    }
  };

  const fetchData = async () => {
    try {
      const res = await axios.get("http://10.110.88.58:3001/system-type/latest");

      if (res.data?.length > 0) {
        const system = res.data[0];

        const systemMode = system.state?.toLowerCase() === "manual" ? "manual" : "auto";

        setMode(systemMode);
        setSince(`${systemMode} from ${timeAgo(system.createdAt)}`);
        applyModeConfig(systemMode);
      }
    } catch (error) {
      console.error("Error fetching system mode:", error);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 1000);
    return () => clearInterval(interval);
  }, []);

  return {
    mode,
    setMode,
    since,
    color,
    icon,
  };
}
