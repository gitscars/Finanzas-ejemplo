export const dynamic = "force-dynamic"

interface ExchangeRate {
  name: string
  value: number
  variation: number
  type: "dollar" | "euro"
}

// Datos simulados - en producción usarías una API real
const generateMockRates = (): ExchangeRate[] => {
  const baseRates = {
    "Dólar Oficial": 950,
    "Dólar Blue": 1020,
    "Dólar MEP": 1005,
    "Dólar CCL": 1010,
    "Euro Oficial": 1050,
    "Euro Blue": 1120,
  }

  return Object.entries(baseRates).map(([name, baseValue]) => ({
    name,
    value: baseValue + (Math.random() - 0.5) * 10,
    variation: (Math.random() - 0.5) * 3,
    type: name.includes("Euro") ? "euro" : "dollar",
  }))
}

export async function GET() {
  try {
    // Aquí puedes integrar una API real como:
    // - https://dolarapi.com/ (API pública de cotizaciones argentinas)
    // - https://api.bluelytics.com.ar/ (API de Bluelytics)
    // - Otra API confiable

    const rates = generateMockRates()

    return Response.json({
      rates,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Error fetching rates:", error)
    return Response.json({ error: "Error al obtener las cotizaciones" }, { status: 500 })
  }
}
