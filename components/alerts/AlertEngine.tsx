import { Alert } from "@/types"
import { AlertCircle, AlertTriangle, BellRing } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export function AlertEngine({ alerts }: { alerts: Alert[] }) {
  if (alerts.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 text-slate-500 bg-slate-900/30 rounded-xl border border-slate-800/50">
        <BellRing className="w-8 h-8 mb-2 opacity-50" />
        <p className="text-sm">No active alerts</p>
        <p className="text-xs opacity-70">All systems normal</p>
      </div>
    )
  }

  return (
    <div className="h-full bg-slate-900/30 rounded-xl border border-slate-800/50 overflow-hidden flex flex-col">
      <div className="p-4 border-b border-slate-800 bg-slate-900/80 flex items-center justify-between">
        <h3 className="font-semibold flex items-center gap-2">
          <BellRing className="w-4 h-4 text-red-400" /> Active Alerts
        </h3>
        <span className="bg-red-500/20 text-red-400 text-xs px-2 py-1 rounded-full font-bold">
          {alerts.length}
        </span>
      </div>
      <div className="p-2 overflow-y-auto flex-1 space-y-2">
        <AnimatePresence>
          {alerts.map((alert) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`p-3 rounded-lg border flex gap-3 ${
                alert.type === 'critical' 
                  ? 'bg-red-950/30 border-red-900/50' 
                  : 'bg-yellow-950/30 border-yellow-900/50'
              }`}
            >
              <div className="mt-0.5">
                {alert.type === 'critical' ? (
                  <AlertCircle className="w-5 h-5 text-red-500" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-yellow-500" />
                )}
              </div>
              <div className="flex-1">
                <div className={`font-semibold text-sm ${
                  alert.type === 'critical' ? 'text-red-400' : 'text-yellow-400'
                }`}>
                  {alert.message}
                </div>
                <div className="text-xs text-slate-400 mt-1 flex justify-between">
                   <span>{alert.metric}</span>
                   <span>{new Date(alert.timestamp).toLocaleTimeString()}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
