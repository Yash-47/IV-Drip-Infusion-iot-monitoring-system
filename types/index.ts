export interface SensorDataLatest {
  blood_detected: boolean;
  blood_logic: boolean;
  blood_threshold: number;
  bpm: number;
  buzzer: boolean;
  dht11_temperature: number;
  drop_factor: number;
  drops_min: number;
  ds18b20_temperature: number;
  flow_ml_min: number;
  humidity: number;
  ir_value: number;
  load_g: number;
  saline_status: string;
  spo2: number;
}

export interface HistoryDataPoint {
  timestamp: string;
  bpm: number;
  spo2: number;
  flow_ml_min: number;
  load_g: number;
  humidity: number;
  dht11_temperature: number;
  ds18b20_temperature: number;
  saline_status: string;
}

export interface SimulatorCurrent {
  temp: number;
  humidity: number;
  heatIndex: number;
  timestamp: string;
}

export interface SimulatorHistoryPoint {
  temp?: number;
  humidity?: number;
  heatIndex?: number;
  timestamp?: string;
  [key: string]: any;
}

export type AlertType = 'critical' | 'warning' | 'normal';

export interface Alert {
  id: string;
  type: AlertType;
  message: string;
  timestamp: string;
  metric: string;
}
