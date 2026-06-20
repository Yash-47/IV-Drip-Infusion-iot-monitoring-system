import { useState, useEffect } from 'react';
import { ref, onValue, off } from 'firebase/database';
import { db } from '@/lib/firebase';
import { SensorDataLatest, HistoryDataPoint } from '@/types';

export function useRealtimeSensorData() {
  const [latestData, setLatestData] = useState<SensorDataLatest | null>(null);
  const [historyData, setHistoryData] = useState<HistoryDataPoint[]>([]);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const connectedRef = ref(db, '.info/connected');
    const latestRef = ref(db, 'sensorData/latest');
    const historyRef = ref(db, 'sensorData/history');

    const connectedListener = onValue(connectedRef, (snap) => {
      setIsConnected(snap.val() === true);
    });

    const latestListener = onValue(latestRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setLatestData(data);
      }
    });

    const historyListener = onValue(historyRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const historyArray = Object.values(data) as HistoryDataPoint[];
        // Sort by timestamp if available
        historyArray.sort((a, b) => new Date(a.timestamp || 0).getTime() - new Date(b.timestamp || 0).getTime());
        setHistoryData(historyArray);
      }
    });

    return () => {
      off(connectedRef, 'value', connectedListener);
      off(latestRef, 'value', latestListener);
      off(historyRef, 'value', historyListener);
    };
  }, []);

  return { latestData, historyData, isConnected };
}
