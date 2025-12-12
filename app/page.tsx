"use client"

import { useEffect, useState } from "react"
import { RefreshCw } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import ExchangeCard from "@/components/exchange-card"
import ChartSection from "@/components/chart-section"
import Comparator from "@/components/comparator"
import ThemeToggle from "@/components/theme-toggle"

interface ExchangeRate {
  name: string
  value: number
  variation: number
  type: "dollar" | "euro"
}

interface ApiResponse {
  rates: ExchangeRate[]
  timestamp: string
}

export default function Home() {
  const [rates, setRates] = useState<ExchangeRate[]>([])
  const [loading, setLoading] = useState(true)
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const fetchRates = async () => {
    try {
      setError(null)
      const response = await fetch("/api/rates")

      if (!response.ok) {
        throw new Error("Error al obtener las cotizaciones")
      }

      const data: ApiResponse = await response.json()
      setRates(data.rates)
      setLastUpdate(new Date(data.timestamp))
      setLoading(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido")
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRates()
    const interval = setInterval(fetchRates, 5 * 60 * 1000) // Actualizar cada 5 minutos
    return () => clearInterval(interval)
  }, [])

  const handleCopy = (value: number, id: string) => {
    navigator.clipboard.writeText(value.toFixed(2))
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const dollarRates = rates.filter((r) => r.type === "dollar")
  const euroRates = rates.filter((r) => r.type === "euro")

  return (
    <div className="min-h-screen flex flex-col bg-background transition-colors duration-300">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <Header />

      <main className="flex-1 px-4 py-8 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Encabezado con último update */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Dashboard de Cotizaciones</h2>
            {lastUpdate && (
              <p className="text-sm text-muted-foreground">
                Última actualización: {lastUpdate.toLocaleString("es-AR")}
              </p>
            )}
          </div>
          <button
            onClick={fetchRates}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 disabled:opacity-50 transition-opacity"
          >
            <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
            Actualizar
          </button>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-lg bg-destructive/10 text-destructive border border-destructive/20">
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        {loading && rates.length === 0 ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="inline-block animate-spin mb-4">
                <RefreshCw size={32} className="text-primary" />
              </div>
              <p className="text-muted-foreground">Cargando cotizaciones...</p>
            </div>
          </div>
        ) : (
          <>
            {/* Sección Dólar */}
            <section className="mb-12">
              <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-primary rounded-full"></span>
                Dólar
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {dollarRates.map((rate) => (
                  <ExchangeCard key={rate.name} rate={rate} onCopy={handleCopy} isCopied={copiedId === rate.name} />
                ))}
              </div>
              {dollarRates.length > 0 && <ChartSection rates={dollarRates} />}
            </section>

            {/* Sección Euro */}
            <section className="mb-12">
              <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-secondary rounded-full"></span>
                Euro
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {euroRates.map((rate) => (
                  <ExchangeCard key={rate.name} rate={rate} onCopy={handleCopy} isCopied={copiedId === rate.name} />
                ))}
              </div>
            </section>

            {/* Comparador */}
            {dollarRates.length >= 2 && <Comparator rates={dollarRates} />}
          </>
        )}
      </main>

      <Footer />
    </div>
  )
}
