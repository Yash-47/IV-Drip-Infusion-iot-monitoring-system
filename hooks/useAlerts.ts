import { useState, useEffect } from 'react';
import { Alert, SensorDataLatest } from '@/types';

export function useAlerts(latestData: SensorDataLatest | null) {
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    if (!latestData) return;

    const newAlerts: Alert[] = [];

    // Critical Alerts
    if (latestData.load_g < 100) {
      newAlerts.push({
        id: 'load_g',
        type: 'critical',
        message: 'Saline Nearly Empty',
        timestamp: new Date().toISOString(),
        metric: 'Saline Weight'
      });
    }
    if (latestData.flow_ml_min === 0) {
      newAlerts.push({
        id: 'flow_ml_min',
        type: 'critical',
        message: 'Flow Stopped',
        timestamp: new Date().toISOString(),
        metric: 'Flow Rate'
      });
    }
    if (latestData.blood_detected === true) {
      newAlerts.push({
        id: 'blood_detected',
        type: 'critical',
        message: 'Blood Detected in Line!',
        timestamp: new Date().toISOString(),
        metric: 'Blood Detection'
      });
    }

    // Vitals Alerts
    if (latestData.spo2 < 90) {
      newAlerts.push({
        id: 'spo2_low',
        type: 'critical',
        message: 'SpO2 Critically Low',
        timestamp: new Date().toISOString(),
        metric: 'SpO2'
      });
    }
    if (latestData.bpm < 50) {
      newAlerts.push({
        id: 'bpm_low',
        type: 'critical',
        message: 'Heart Rate Low',
        timestamp: new Date().toISOString(),
        metric: 'BPM'
      });
    }
    if (latestData.bpm > 120) {
      newAlerts.push({
        id: 'bpm_high',
        type: 'critical',
        message: 'Heart Rate High',
        timestamp: new Date().toISOString(),
        metric: 'BPM'
      });
    }

    // Temperature Alerts
    if (latestData.dht11_temperature > 40) {
      newAlerts.push({
        id: 'dht11_temp',
        type: 'warning',
        message: 'Room Temp Elevated',
        timestamp: new Date().toISOString(),
        metric: 'DHT11 Temp'
      });
    }
    if (latestData.ds18b20_temperature > 40) {
      newAlerts.push({
        id: 'ds18b20_temp',
        type: 'warning',
        message: 'Fluid Temp Elevated',
        timestamp: new Date().toISOString(),
        metric: 'DS18B20 Temp'
      });
    }

    setAlerts(newAlerts);
  }, [latestData]);

  return { alerts };
}
