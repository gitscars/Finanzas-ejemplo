"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface Rate {
  name: string
  value: number
  variation: number
  type: "dollar" | "euro"
}

interface ChartSectionProps {
  rates: Rate[]
}

export default function ChartSection({ rates }: ChartSectionProps) {
  if (rates.length === 0) return null

  // Generar datos de ejemplo para la gráfica
  const mainRate = rates[0]
  const chartData = Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    value: mainRate.value + (Math.random() - 0.5) * 2,
  }))

  return (
    <div className="p-6 rounded-xl bg-card border border-border shadow-sm">
      <h4 className="text-lg font-semibold text-foreground mb-4">Evolución - {mainRate.name}</h4>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis dataKey="time" stroke="var(--color-muted-foreground)" style={{ fontSize: "0.875rem" }} />
          <YAxis stroke="var(--color-muted-foreground)" style={{ fontSize: "0.875rem" }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--color-card)",
              border: `1px solid var(--color-border)`,
              borderRadius: "0.5rem",
            }}
            formatter={(value: any) => `$${value.toFixed(2)}`}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="var(--color-primary)"
            strokeWidth={2}
            dot={false}
            isAnimationActive={true}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
