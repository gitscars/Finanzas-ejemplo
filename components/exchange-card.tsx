"use client"

import { TrendingUp, TrendingDown, Copy, Check } from "lucide-react"

interface Rate {
  name: string
  value: number
  variation: number
  type: "dollar" | "euro"
}

interface ExchangeCardProps {
  rate: Rate
  onCopy: (value: number, id: string) => void
  isCopied: boolean
}

export default function ExchangeCard({ rate, onCopy, isCopied }: ExchangeCardProps) {
  const isPositive = rate.variation >= 0

  return (
    <div className="group relative p-6 rounded-xl bg-card border border-border shadow-sm hover:shadow-md hover:border-primary/50 transition-all duration-300">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">{rate.name}</p>
          <p className="text-3xl font-bold text-foreground">${rate.value.toFixed(2)}</p>
        </div>
        <button
          onClick={() => onCopy(rate.value, rate.name)}
          className="p-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors opacity-0 group-hover:opacity-100"
          title="Copiar valor"
        >
          {isCopied ? (
            <Check size={18} className="text-success" />
          ) : (
            <Copy size={18} className="text-muted-foreground" />
          )}
        </button>
      </div>

      <div
        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full ${
          isPositive ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
        }`}
      >
        {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
        <span className="text-sm font-semibold">
          {isPositive ? "+" : ""}
          {rate.variation.toFixed(2)}%
        </span>
      </div>
    </div>
  )
}
