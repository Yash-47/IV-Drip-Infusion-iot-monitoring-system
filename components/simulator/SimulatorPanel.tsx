import { SimulatorCurrent } from "@/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Thermometer, Droplets, Sun } from "lucide-react"

export function SimulatorPanel({ data }: { data: SimulatorCurrent | null }) {
  if (!data) return null;

  return (
    <Card className="bg-slate-900/50">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-slate-400 flex items-center gap-2">
           <Sun className="w-4 h-4" /> Environment (Simulator)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-2">
          <div className="flex flex-col">
             <span className="text-xs text-slate-500 mb-1 flex items-center gap-1"><Thermometer className="w-3 h-3"/> Temp</span>
             <span className="font-mono text-lg">{data.temp.toFixed(1)}°C</span>
          </div>
          <div className="flex flex-col">
             <span className="text-xs text-slate-500 mb-1 flex items-center gap-1"><Droplets className="w-3 h-3"/> Humidity</span>
             <span className="font-mono text-lg">{data.humidity.toFixed(1)}%</span>
          </div>
          <div className="flex flex-col">
             <span className="text-xs text-slate-500 mb-1 flex items-center gap-1"><Sun className="w-3 h-3"/> Heat Idx</span>
             <span className="font-mono text-lg">{data.heatIndex.toFixed(1)}°C</span>
          </div>
        </div>
        <div className="mt-3 text-[10px] text-slate-600 font-mono flex justify-end">
          Updated: {data.timestamp ? new Date(data.timestamp).toLocaleTimeString() : 'N/A'}
        </div>
      </CardContent>
    </Card>
  )
}
