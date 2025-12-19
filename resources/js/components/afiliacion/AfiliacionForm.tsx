import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function AfiliacionForm() {
  return (
    <div className="rounded-2xl border bg-white shadow-xl p-8 space-y-6">
      <div className="space-y-2">
        <h2 className="text-xl font-semibold">
          Solicitud de afiliación
        </h2>
        <p className="text-sm text-muted-foreground">
          Completá el formulario y nuestro equipo se pondrá en contacto.
        </p>
      </div>

      <form className="space-y-5">
        <div>
          <Label>Nombre completo</Label>
          <Input placeholder="Apellido y nombre" />
        </div>

        <div>
          <Label>DNI</Label>
          <Input placeholder="00.000.000" />
        </div>

        <div>
          <Label>Email</Label>
          <Input type="email" placeholder="correo@ejemplo.com" />
        </div>

        <div>
          <Label>Teléfono</Label>
          <Input placeholder="+54 3704…" />
        </div>

        <Button className="w-full text-base py-6">
          Solicitar afiliación
        </Button>

        <p className="text-xs text-muted-foreground text-center">
          La afiliación será evaluada conforme al estatuto sindical vigente.
        </p>
      </form>
    </div>
  )
}
