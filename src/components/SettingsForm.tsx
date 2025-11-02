"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { useState } from "react"
import { Alert, AlertDescription, AlertTitle } from "./ui/alert"
import { CheckCircle } from "lucide-react"

export function SettingsForm() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault(); 
    setLoading(true); 
    setMessage("");
    setTimeout(() => {
      setLoading(false); 
      setMessage("¡Configuración guardada con éxito!");
      setTimeout(() => setMessage(""), 3000);
    }, 1500);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Configuración</CardTitle>
        <CardDescription>Administra las preferencias de tu cuenta y notificaciones.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSave} className="space-y-6">
          {message && <Alert><CheckCircle className="h-4 w-4" /><AlertTitle>Éxito</AlertTitle><AlertDescription>{message}</AlertDescription></Alert>}
          <div className="space-y-2">
            <Label htmlFor="username">Nombre de Usuario</Label>
            <Input id="username" defaultValue="Admin" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email de notificaciones</Label>
            <Input id="email" type="email" defaultValue="admin@example.com" />
          </div>
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <Label>Notificaciones de tareas</Label>
              <p className="text-sm text-muted-foreground">Recibir correos cuando se te asigne una tarea.</p>
            </div>
            <Switch defaultChecked />
          </div>
           <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <Label>Resumen semanal</Label>
              <p className="text-sm text-muted-foreground">Recibir un resumen de la actividad cada lunes.</p>
            </div>
            <Switch />
          </div>
          <div className="flex justify-end">
            <Button type="submit" disabled={loading}>
              {loading && <Spinner className="mr-2 h-4 w-4" />} Guardar Cambios
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}