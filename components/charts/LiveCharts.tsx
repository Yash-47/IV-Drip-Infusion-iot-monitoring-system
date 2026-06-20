import { HistoryDataPoint } from "@/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { format } from 'date-fns'

export function LiveCharts({ data }: { data: HistoryDataPoint[] }) {
  // Limit to last 30 data points to avoid chart clutter
  const chartData = data.slice(-30).map(point => ({
    ...point,
    timeLabel: point.timestamp ? format(new Date(point.timestamp), 'HH:mm:ss') : ''
  }));

  if (!chartData || chartData.length === 0) {
    return (
      <Card className="col-span-full h-[400px] flex items-center justify-center bg-slate-900/50">
        <div className="text-slate-400">Waiting for historical data...</div>
      </Card>
    )
  }

  return (
    <Card className="col-span-full bg-slate-900/50 border-slate-800">
      <CardHeader>
        <CardTitle className="text-lg">Real-Time Trends</CardTitle>
      </CardHeader>
      <CardContent className="h-[400px] w-full pt-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
            <XAxis 
              dataKey="timeLabel" 
              stroke="#64748b" 
              fontSize={12} 
              tickMargin={10}
            />
            <YAxis 
              yAxisId="left" 
              stroke="#64748b" 
              fontSize={12} 
              tickMargin={10} 
            />
            <YAxis 
              yAxisId="right" 
              orientation="right" 
              stroke="#64748b" 
              fontSize={12} 
              tickMargin={10} 
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
              itemStyle={{ color: '#f8fafc' }}
            />
            <Legend wrapperStyle={{ paddingTop: '20px' }}/>
            
            {/* Vitals */}
            <Line yAxisId="left" type="monotone" dataKey="bpm" stroke="#fb7185" strokeWidth={2} dot={false} name="BPM" />
            <Line yAxisId="left" type="monotone" dataKey="spo2" stroke="#38bdf8" strokeWidth={2} dot={false} name="SpO2 (%)" />
            
            {/* Saline */}
            <Line yAxisId="right" type="monotone" dataKey="load_g" stroke="#22d3ee" strokeWidth={2} dot={false} name="Saline (g)" />
            <Line yAxisId="right" type="step" dataKey="flow_ml_min" stroke="#a78bfa" strokeWidth={2} dot={false} name="Flow (mL/m)" />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
