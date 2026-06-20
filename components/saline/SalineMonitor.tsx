import { SensorDataLatest } from "@/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Droplets, Clock, Timer, Bell } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"

export function SalineMonitor({ data }: { data: SensorDataLatest | null }) {
  if (!data) return (
    <Card className="animate-pulse bg-slate-900/50 min-h-[300px]">
      <CardHeader><div className="h-6 w-1/3 bg-slate-800 rounded"></div></CardHeader>
      <CardContent><div className="h-48 w-full bg-slate-800 rounded"></div></CardContent>
    </Card>
  );

  const maxLoad = 500; // Assuming 500ml/g standard IV bag
  const currentLoad = Math.max(0, data.load_g);
  const percentage = Math.min(100, Math.max(0, (currentLoad / maxLoad) * 100));
  
  // Estimate time remaining (mins) = current volume / flow rate
  const estTimeMins = data.flow_ml_min > 0 ? Math.round(currentLoad / data.flow_ml_min) : 0;

  const isCritical = percentage < 10;
  const isWarning = percentage < 25;

  return (
    <Card className="h-full flex flex-col relative overflow-hidden">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center justify-between">
          <span className="flex items-center gap-2"><Droplets className="w-5 h-5 text-cyan-400" /> IV Bottle Monitor</span>
          <Badge variant={isCritical ? 'destructive' : isWarning ? 'warning' : 'outline'} className={!isCritical && !isWarning ? 'text-cyan-400 border-cyan-500/30' : ''}>
            {data.saline_status.toUpperCase()}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
        
        {/* Animated Bottle Visualization */}
        <div className="relative flex justify-center items-center h-48">
           <div className="w-24 h-40 border-4 border-slate-700 rounded-t-3xl rounded-b-xl relative overflow-hidden bg-slate-900 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
             {/* Fluid Fill */}
             <motion.div 
               className={`absolute bottom-0 left-0 right-0 opacity-80 ${isCritical ? 'bg-red-500' : isWarning ? 'bg-yellow-500' : 'bg-cyan-400'}`}
               initial={{ height: 0 }}
               animate={{ height: `${percentage}%` }}
               transition={{ type: "spring", bounce: 0.2, duration: 1 }}
               style={{
                 boxShadow: `0 0 15px ${isCritical ? 'rgba(239,68,68,0.5)' : isWarning ? 'rgba(234,179,8,0.5)' : 'rgba(34,211,238,0.5)'}`
               }}
             >
                {/* Surface Wave Animation */}
                <div className="absolute top-0 left-0 right-0 h-2 bg-white/20 animate-pulse"></div>
             </motion.div>
             {/* Volume Text Overlay */}
             <div className="absolute inset-0 flex items-center justify-center mix-blend-difference">
               <span className="text-white font-bold text-xl">{Math.round(currentLoad)}<span className="text-sm">g</span></span>
             </div>
           </div>
           {/* IV Drip Line */}
           <div className="absolute -bottom-6 w-1 h-8 bg-slate-700">
             <motion.div 
               className="w-2 h-2 bg-cyan-400 rounded-full mx-auto -ml-[2px]"
               animate={{ y: [0, 30], opacity: [1, 0] }}
               transition={{ repeat: Infinity, duration: data.drops_min > 0 ? 60 / data.drops_min : 2 }}
               style={{ display: data.flow_ml_min > 0 ? 'block' : 'none' }}
             />
           </div>
        </div>

        {/* Stats Grid */}
        <div className="flex flex-col justify-center space-y-4">
          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Remaining</span>
              <span className="font-semibold text-slate-200">{percentage.toFixed(1)}%</span>
            </div>
            <Progress value={percentage} indicatorColor={isCritical ? 'bg-red-500' : isWarning ? 'bg-yellow-500' : 'bg-cyan-500'} />
          </div>

          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="bg-slate-950/50 p-3 rounded-lg border border-slate-800/50">
               <div className="text-xs text-slate-400 flex items-center gap-1 mb-1"><Timer className="w-3 h-3"/> Flow Rate</div>
               <div className="font-mono text-lg font-bold text-slate-200">{data.flow_ml_min} <span className="text-xs font-sans text-slate-500">mL/m</span></div>
            </div>
            <div className="bg-slate-950/50 p-3 rounded-lg border border-slate-800/50">
               <div className="text-xs text-slate-400 flex items-center gap-1 mb-1"><Clock className="w-3 h-3"/> Est. Time</div>
               <div className="font-mono text-lg font-bold text-slate-200">{estTimeMins > 0 ? `${estTimeMins}m` : '--'}</div>
            </div>
            <div className="col-span-2 bg-slate-950/50 p-3 rounded-lg border border-slate-800/50 flex justify-between items-center">
               <div className="text-xs text-slate-400 flex items-center gap-1"><Bell className="w-3 h-3"/> Buzzer State</div>
               <Badge variant={data.buzzer ? 'destructive' : 'outline'} className={!data.buzzer ? 'text-slate-500 border-slate-700' : ''}>
                  {data.buzzer ? 'ACTIVE' : 'SILENT'}
               </Badge>
            </div>
          </div>
        </div>

      </CardContent>
    </Card>
  )
}
