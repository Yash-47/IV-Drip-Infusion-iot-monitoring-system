import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface LiveMonitoringCardProps {
  title: string;
  value: string | number;
  unit: string;
  icon: LucideIcon;
  status: 'normal' | 'warning' | 'critical';
  trend?: 'up' | 'down' | 'stable';
}

export function LiveMonitoringCard({ title, value, unit, icon: Icon, status, trend }: LiveMonitoringCardProps) {
  const statusColors = {
    normal: "border-emerald-500/20 bg-slate-900/40",
    warning: "border-yellow-500/40 bg-slate-900/60",
    critical: "border-red-500/50 bg-red-950/20 shadow-[0_0_15px_rgba(248,113,113,0.15)]"
  }

  const textColors = {
    normal: "text-emerald-400",
    warning: "text-yellow-400",
    critical: "text-red-400"
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="h-full"
    >
      <Card className={cn("relative overflow-hidden h-full transition-all duration-300", statusColors[status])}>
        <div className={cn("absolute -right-6 -top-6 h-24 w-24 rounded-full blur-2xl opacity-20 transition-colors duration-500", 
          status === 'critical' ? 'bg-red-500' : status === 'warning' ? 'bg-yellow-500' : 'bg-emerald-500'
        )} />
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
          <CardTitle className="text-sm font-medium text-slate-300">
            {title}
          </CardTitle>
          <Icon className={cn("h-4 w-4 transition-colors duration-300", textColors[status])} />
        </CardHeader>
        <CardContent className="relative z-10">
          <div className="text-3xl font-bold text-slate-100 flex items-baseline gap-1">
            <motion.span
              key={value}
              initial={{ opacity: 0.5, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              {value}
            </motion.span>
            <span className="text-sm font-normal text-slate-400 ml-1">{unit}</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
