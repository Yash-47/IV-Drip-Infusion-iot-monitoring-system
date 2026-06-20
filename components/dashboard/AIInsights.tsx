import { SensorDataLatest } from "@/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkles, CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

export function AIInsights({ data }: { data: SensorDataLatest | null }) {
  if (!data) return null;

  const insights = [];

  // Logic to generate insights
  if (data.flow_ml_min > 0) {
    insights.push({ text: "Flow rate is stable", type: "positive" });
  } else {
    insights.push({ text: "Flow is currently stopped", type: "warning" });
  }

  if (data.load_g < 50) {
    insights.push({ text: "Saline nearly empty, prepare replacement", type: "critical" });
  }

  if (data.bpm >= 60 && data.bpm <= 100 && data.spo2 >= 95) {
    insights.push({ text: "Patient vitals are stable", type: "positive" });
  } else if (data.spo2 < 95) {
    insights.push({ text: "Oxygen levels are suboptimal", type: "warning" });
  }

  if (data.blood_detected) {
    insights.push({ text: "Blood re-flow detected in the IV line!", type: "critical" });
  }

  if (data.dht11_temperature > 30) {
    insights.push({ text: "Room temperature is elevated", type: "warning" });
  }

  return (
    <Card className="h-full bg-gradient-to-br from-indigo-950/40 to-slate-900/40 border-indigo-900/30">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium text-indigo-300 flex items-center gap-2">
          <Sparkles className="w-4 h-4" /> AI Smart Insights
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {insights.map((insight, idx) => (
            <motion.li 
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-start gap-2 text-sm"
            >
              {insight.type === 'positive' && <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />}
              {insight.type === 'warning' && <AlertTriangle className="w-4 h-4 text-yellow-500 mt-0.5 shrink-0" />}
              {insight.type === 'critical' && <ArrowRight className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />}
              <span className={
                insight.type === 'positive' ? 'text-slate-300' :
                insight.type === 'warning' ? 'text-yellow-200' : 'text-red-300 font-semibold'
              }>{insight.text}</span>
            </motion.li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
