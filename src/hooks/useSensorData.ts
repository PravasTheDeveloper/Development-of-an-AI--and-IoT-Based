import { useState, useEffect } from "react";

export interface SensorData {
  temperature: number;
  humidity: number;
  flame: boolean;
  gas: number;
  timestamp: string;
}

const SAFE_GAS_THRESHOLD = 400; // ppm

// Mock data generator for realistic sensor values
const generateMockData = (): SensorData => {
  return {
    temperature: parseFloat((20 + Math.random() * 15).toFixed(1)), // 20-35°C
    humidity: parseFloat((40 + Math.random() * 40).toFixed(1)), // 40-80%
    flame: Math.random() > 0.9, // 10% chance of flame detection
    gas: Math.floor(250 + Math.random() * 300), // 250-550 ppm
    timestamp: new Date().toISOString(),
  };
};

export const useSensorData = () => {
  const [data, setData] = useState<SensorData>(generateMockData());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initial load
    setIsLoading(true);
    setTimeout(() => {
      setData(generateMockData());
      setIsLoading(false);
    }, 1000);

    // Update data every 3 seconds
    const interval = setInterval(() => {
      setData(generateMockData());
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const isGasAlert = data.gas > SAFE_GAS_THRESHOLD;
  const isFlameAlert = data.flame;
  const isTemperatureAlert = data.temperature > 32;

  return {
    data,
    isLoading,
    isGasAlert,
    isFlameAlert,
    isTemperatureAlert,
    safeGasThreshold: SAFE_GAS_THRESHOLD,
  };
};
