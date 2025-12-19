import { CheckCircle2 } from 'lucide-react'

const items = [
  'Defensa gremial y asesoramiento legal',
  'Capacitación docente permanente',
  'Convenios y beneficios exclusivos',
  'Representación provincial y nacional',
]

export default function AfiliacionInfo() {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">
        ¿Por qué afiliarse?
      </h3>

      <ul className="space-y-3 text-sm text-muted-foreground">
        {items.map((i) => (
          <li key={i} className="flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 text-primary mt-0.5" />
            <span>{i}</span>
          </li>
        ))}
      </ul>

      <p className="text-xs text-muted-foreground">
        ADF es el gremio docente oficial de la provincia de Formosa,
        afiliado a CTERA.
      </p>
    </div>
  )
}
