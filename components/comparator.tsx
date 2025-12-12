interface Rate {
  name: string
  value: number
  variation: number
  type: "dollar" | "euro"
}

interface ComparatorProps {
  rates: Rate[]
}

export default function Comparator({ rates }: ComparatorProps) {
  const oficial = rates.find((r) => r.name.toLowerCase().includes("oficial"))
  const blue = rates.find((r) => r.name.toLowerCase().includes("blue"))

  if (!oficial || !blue) return null

  const difference = blue.value - oficial.value
  const percentageDifference = ((difference / oficial.value) * 100).toFixed(2)

  return (
    <section className="mt-12 p-6 rounded-xl bg-card border border-border shadow-sm">
      <h3 className="text-lg font-semibold text-foreground mb-4">Comparador: Dólar Oficial vs Blue</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-lg bg-muted/50">
          <p className="text-sm text-muted-foreground mb-2">Dólar Oficial</p>
          <p className="text-2xl font-bold text-foreground">${oficial.value.toFixed(2)}</p>
        </div>
        <div className="p-4 rounded-lg bg-muted/50">
          <p className="text-sm text-muted-foreground mb-2">Dólar Blue</p>
          <p className="text-2xl font-bold text-foreground">${blue.value.toFixed(2)}</p>
        </div>
        <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
          <p className="text-sm text-muted-foreground mb-2">Diferencia</p>
          <p className="text-2xl font-bold text-primary">
            ${difference.toFixed(2)} ({percentageDifference}%)
          </p>
        </div>
      </div>
    </section>
  )
}
