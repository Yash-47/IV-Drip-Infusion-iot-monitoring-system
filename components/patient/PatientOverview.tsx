import { SensorDataLatest } from "@/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, Heart, Wind, AlertCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"

export function PatientOverview({ data }: { data: SensorDataLatest | null }) {
  if (!data) return (
    <Card className="animate-pulse bg-slate-900/50 min-h-[200px]">
      <CardHeader><div className="h-6 w-1/3 bg-slate-800 rounded"></div></CardHeader>
      <CardContent><div className="h-24 w-full bg-slate-800 rounded"></div></CardContent>
    </Card>
  );

  const getStatus = () => {
    if (data.blood_detected || data.bpm < 50 || data.bpm > 120 || data.spo2 < 90) return 'Emergency';
    if (data.bpm < 60 || data.bpm > 100 || data.spo2 < 95) return 'Observation Needed';
    return 'Healthy';
  }
  const status = getStatus();

  return (
    <Card className="h-full flex flex-col relative overflow-hidden">
       {/* Background subtle gradient based on status */}
       <div className={`absolute inset-0 opacity-5 pointer-events-none ${
         status === 'Emergency' ? 'bg-gradient-to-br from-red-500 to-transparent' :
         status === 'Observation Needed' ? 'bg-gradient-to-br from-yellow-500 to-transparent' :
         'bg-gradient-to-br from-emerald-500 to-transparent'
       }`} />
       
      <CardHeader className="pb-2 relative z-10">
        <CardTitle className="text-lg flex items-center justify-between">
          <span className="flex items-center gap-2"><Activity className="w-5 h-5 text-blue-400" /> Patient Status Overview</span>
          <Badge variant={status === 'Healthy' ? 'success' : status === 'Observation Needed' ? 'warning' : 'destructive'} className="uppercase tracking-wider text-[10px]">
            {status}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-4 flex-1 relative z-10 pt-4">
        <div className="flex flex-col items-center justify-center p-4 bg-slate-950/50 rounded-lg border border-slate-800/50">
          <Heart className={`w-8 h-8 mb-2 ${data.bpm < 60 || data.bpm > 100 ? 'text-red-400 animate-pulse' : 'text-rose-400'}`} />
          <div className="text-sm text-slate-400">Heart Rate</div>
          <div className="text-3xl font-bold text-slate-100 flex items-baseline gap-1">
             <motion.span key={data.bpm} initial={{scale:1.2}} animate={{scale:1}}>{data.bpm}</motion.span>
             <span className="text-xs font-normal text-slate-500">BPM</span>
          </div>
        </div>
        
        <div className="flex flex-col items-center justify-center p-4 bg-slate-950/50 rounded-lg border border-slate-800/50">
          <Wind className={`w-8 h-8 mb-2 ${data.spo2 < 95 ? 'text-red-400 animate-pulse' : 'text-sky-400'}`} />
          <div className="text-sm text-slate-400">Oxygen (SpO₂)</div>
          <div className="text-3xl font-bold text-slate-100 flex items-baseline gap-1">
             <motion.span key={data.spo2} initial={{scale:1.2}} animate={{scale:1}}>{data.spo2}</motion.span>
             <span className="text-xs font-normal text-slate-500">%</span>
          </div>
        </div>

        <div className="col-span-2 flex items-center justify-between p-3 bg-slate-950/50 rounded-lg border border-slate-800/50 mt-2">
            <div className="flex items-center gap-2">
                <AlertCircle className={`w-5 h-5 ${data.blood_detected ? 'text-red-500' : 'text-emerald-500'}`} />
                <span className="text-sm font-medium text-slate-300">Blood Re-flow Risk</span>
            </div>
            <Badge variant={data.blood_detected ? 'destructive' : 'outline'} className={!data.blood_detected ? 'text-emerald-400 border-emerald-500/30' : ''}>
                {data.blood_detected ? 'DETECTED' : 'CLEAR'}
            </Badge>
        </div>
      </CardContent>
    </Card>
  )
}
