"use client"

import { Header } from "@/components/layout/Header"
import { LiveMonitoringCard } from "@/components/dashboard/LiveMonitoringCard"
import { PatientOverview } from "@/components/patient/PatientOverview"
import { SalineMonitor } from "@/components/saline/SalineMonitor"
import { AlertEngine } from "@/components/alerts/AlertEngine"
import { LiveCharts } from "@/components/charts/LiveCharts"
import { SimulatorPanel } from "@/components/simulator/SimulatorPanel"
import { AIInsights } from "@/components/dashboard/AIInsights"

import { useRealtimeSensorData } from "@/hooks/useRealtimeSensorData"
import { useSimulatorData } from "@/hooks/useSimulatorData"
import { useAlerts } from "@/hooks/useAlerts"

import { Heart, Activity, Thermometer, Wind } from "lucide-react"

export default function Home() {
  const { latestData, historyData, isConnected } = useRealtimeSensorData()
  const { currentSimulator } = useSimulatorData()
  const { alerts } = useAlerts(latestData)

  const bpmStatus = latestData && (latestData.bpm < 50 || latestData.bpm > 120) ? 'critical' : (latestData && (latestData.bpm < 60 || latestData.bpm > 100) ? 'warning' : 'normal');
  const spo2Status = latestData && latestData.spo2 < 90 ? 'critical' : (latestData && latestData.spo2 < 95 ? 'warning' : 'normal');
  
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 relative overflow-x-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-500/5 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-500/5 blur-[120px]"></div>
      </div>

      <div className="relative z-10">
        <Header isConnected={isConnected} />

        <main className="container mx-auto p-4 md:p-6 lg:p-8 space-y-6 max-w-[1600px]">
          {/* Top Section - Key Vitals Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            <div className="xl:col-span-1">
               <LiveMonitoringCard 
                  title="Heart Rate" 
                  value={latestData?.bpm || '--'} 
                  unit="BPM" 
                  icon={Heart} 
                  status={latestData ? bpmStatus : 'normal'} 
               />
            </div>
            <div className="xl:col-span-1">
               <LiveMonitoringCard 
                  title="Oxygen (SpO₂)" 
                  value={latestData?.spo2 || '--'} 
                  unit="%" 
                  icon={Wind} 
                  status={latestData ? spo2Status : 'normal'} 
               />
            </div>
            <div className="xl:col-span-1">
               <LiveMonitoringCard 
                  title="Saline Flow" 
                  value={latestData?.flow_ml_min || '--'} 
                  unit="mL/m" 
                  icon={Activity} 
                  status={latestData && latestData.flow_ml_min === 0 ? 'critical' : 'normal'} 
               />
            </div>
            <div className="xl:col-span-1">
               <LiveMonitoringCard 
                  title="Fluid Temp" 
                  value={latestData?.ds18b20_temperature || '--'} 
                  unit="°C" 
                  icon={Thermometer} 
                  status={latestData && latestData.ds18b20_temperature > 40 ? 'warning' : 'normal'} 
               />
            </div>
            <div className="md:col-span-2 lg:col-span-4 xl:col-span-1 h-full min-h-[140px]">
               <AIInsights data={latestData} />
            </div>
          </div>

          {/* Middle Section - Monitors & Alerts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <div className="lg:col-span-1 xl:col-span-1 flex flex-col gap-6">
              <PatientOverview data={latestData} />
              <SimulatorPanel data={currentSimulator} />
            </div>
            
            <div className="lg:col-span-1 xl:col-span-2 min-h-[300px]">
              <SalineMonitor data={latestData} />
            </div>

            <div className="lg:col-span-1 xl:col-span-1 h-[400px] lg:h-auto">
              <AlertEngine alerts={alerts} />
            </div>
          </div>

          {/* Bottom Section - Charts */}
          <div className="w-full">
            <LiveCharts data={historyData} />
          </div>
        </main>
      </div>
    </div>
  )
}
