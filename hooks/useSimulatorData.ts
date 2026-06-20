import { useState, useEffect } from 'react';
import { ref, onValue, off } from 'firebase/database';
import { db } from '@/lib/firebase';
import { SimulatorCurrent, SimulatorHistoryPoint } from '@/types';

export function useSimulatorData() {
  const [currentSimulator, setCurrentSimulator] = useState<SimulatorCurrent | null>(null);
  const [simulatorHistory, setSimulatorHistory] = useState<SimulatorHistoryPoint[]>([]);

  useEffect(() => {
    const currentRef = ref(db, 'devices/simulator/current');
    const readingsRef = ref(db, 'devices/simulator/readings');

    const currentListener = onValue(currentRef, (snapshot) => {
      const data = snapshot.val();
      if (data) setCurrentSimulator(data);
    });

    const readingsListener = onValue(readingsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const historyArray = Object.values(data) as SimulatorHistoryPoint[];
        setSimulatorHistory(historyArray);
      }
    });

    return () => {
      off(currentRef, 'value', currentListener);
      off(readingsRef, 'value', readingsListener);
    };
  }, []);

  return { currentSimulator, simulatorHistory };
}
