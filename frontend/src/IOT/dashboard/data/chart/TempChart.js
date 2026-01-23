import { useEffect, useState } from "react";
import axios from "axios";

export default function tempChart() {
  const [temperature, setTemperature] = useState({
    labels: [],
    datasets: {
      label: "Temperature (°C)",
      data: [],
    },
  });

  const [humidity, setHumidity] = useState({
    labels: [],
    datasets: {
      label: "Humidity (%)",
      data: [],
    },
  });

  const [currentTemp, setCurrentTemp] = useState(null);
  const [currentHumi, setCurrentHumi] = useState(null);
  const [lastUpdate, setLastUpdated] = useState(null);

  const [loading, setLoading] = useState(true);

  const fetchDhtData = async () => {
    try {
      const res = await axios.get(`http://10.110.88.58:3001/sensor-dht/latest`);

      const labels = res.data.map((d) => d.createdAt.substring(11, 16));

      const tempData = res.data.map((d) => d.temperature);
      const humData = res.data.map((d) => d.humidity);

      setTemperature({
        labels,
        datasets: {
          label: "Temperature (°C)",
          data: tempData,
        },
      });

      setHumidity({
        labels,
        datasets: {
          label: "Humidity (%)",
          data: humData,
        },
      });
    } catch (err) {
      console.log("ERR FETCH:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCurrentDhtData = async () => {
    try {
      const res = await axios.get("http://10.110.88.58:3001/sensor-dht/now");
      const [latest] = res.data;
      if (latest) {
        setCurrentTemp(latest.temperature);
        setCurrentHumi(latest.humidity);
        setLastUpdated(latest.createdAt);
      }
    } catch (err) {
      console.log("ERR FETCH CURRENT:", err);
    }
  };

  useEffect(() => {
    fetchDhtData();
    fetchCurrentDhtData();
    const interval = setInterval(() => {
      fetchDhtData();
      fetchCurrentDhtData();
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  return { temperature, humidity, currentTemp, currentHumi, lastUpdate, loading };
}
