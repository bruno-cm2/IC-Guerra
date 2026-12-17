import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { DemandaSchema } from "../types";
import { useMemo } from "react";

interface Props {
  demanda: DemandaSchema | null
  min?: number
  max?: number
  className?: string
  width?: number | `${number}%`
}

export const Chart = ({demanda, width, min=30000, max=50000, className}: Props) => {
  
  const meses = [
    "Jan", "Fev", "Mar", "Abr", "Mai", "Jun",
    "Jul", "Ago", "Set", "Out", "Nov", "Dez",
  ]

  const dados = useMemo(() => {
    if (!demanda) return meses.map((periodo) => ({ periodo, valor: 30000 }));
    const inicio = Math.floor(Math.random() * 12)
    return demanda.dados.map((valor, i) => ({
      periodo: meses[(inicio + i) % 12],
      valor,
      }))
    }, [demanda])

  return (
    <ResponsiveContainer width={typeof width === 'number' ? `${width}%` : width ?? '100%'} aspect={3} className={className}>
      <LineChart data={dados}>
        <CartesianGrid strokeDasharray="2 2" />
        <XAxis dataKey={'periodo'}/>
        <YAxis
          type="number"
          domain={[min, max]}
          ticks={[30000, 35000, 40000, 45000, 50000]}
        />
        <Tooltip />
        <Line type="linear" dataKey="valor" name="Demanda" stroke="#0d6efd" strokeWidth={2} dot animationDuration={400} />
      </LineChart>
    </ResponsiveContainer>
  )
}