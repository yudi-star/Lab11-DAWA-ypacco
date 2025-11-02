"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { Switch } from "@/components/ui/switch"
import { Spinner } from "@/components/ui/spinner"
import { TeamMember, Project } from "@/app/dashboard/page"
import { CalendarIcon, PlusCircle, Edit } from "lucide-react"
import { format } from "date-fns"

interface TeamMemberFormProps {
  member?: TeamMember;
  projects: Project[];
  onSave: (member: Omit<TeamMember, 'userId'>, userId?: number) => void;
  triggerButton?: React.ReactNode;
}

export function TeamMemberForm({ member, projects, onSave, triggerButton }: TeamMemberFormProps) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: member?.name || "",
    email: member?.email || "",
    role: member?.role || "",
    position: member?.position || "",
    birthdate: member?.birthdate || new Date(),
    phone: member?.phone || "",
    projectId: member?.projectId || null,
    isActive: member?.isActive ?? true,
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      onSave(formData, member?.userId);
      setLoading(false);
      setOpen(false);
      if (!member) {
        setFormData({ name: "", email: "", role: "", position: "", birthdate: new Date(), phone: "", projectId: null, isActive: true });
      }
    }, 1000);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {triggerButton ? triggerButton : <Button><PlusCircle className="mr-2 h-4 w-4" />Añadir Miembro</Button>}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[525px] bg-card">
        <form onSubmit={handleSubmit}>
          <DialogHeader><DialogTitle>{member ? "Editar" : "Añadir"} Miembro</DialogTitle></DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2"><Label htmlFor="name">Nombre</Label><Input id="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} /></div>
                <div className="grid gap-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} /></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2"><Label htmlFor="role">Rol</Label><Input id="role" value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} /></div>
                <div className="grid gap-2"><Label htmlFor="position">Posición</Label><Input id="position" value={formData.position} onChange={(e) => setFormData({ ...formData, position: e.target.value })} /></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2"><Label htmlFor="phone">Teléfono</Label><Input id="phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} /></div>
                <div className="grid gap-2"><Label htmlFor="birthdate">Fecha Nacimiento</Label>
                    <Popover><PopoverTrigger asChild><Button variant={"outline"} className="w-full justify-start text-left font-normal"><CalendarIcon className="mr-2 h-4 w-4" />{formData.birthdate ? format(formData.birthdate, "PPP") : <span>Elige fecha</span>}</Button></PopoverTrigger><PopoverContent className="w-auto p-0 bg-card border"><Calendar mode="single" selected={formData.birthdate} onSelect={(date) => date && setFormData({ ...formData, birthdate: date })} /></PopoverContent></Popover>
                </div>
            </div>
             <div className="grid grid-cols-2 gap-4 items-end">
                <div className="grid gap-2"><Label htmlFor="projectId">Proyecto Asignado</Label>
                    <Select 
                      value={formData.projectId?.toString() ?? "none"} // CORREGIDO: Usar "none" si es null
                      onValueChange={(value) => setFormData({ ...formData, projectId: value === 'none' ? null : Number(value) })} // CORREGIDO: Manejar el valor "none"
                    >
                      <SelectTrigger><SelectValue placeholder="Seleccionar proyecto" /></SelectTrigger>
                      <SelectContent className="bg-card border">
                        <SelectItem value="none">Ninguno</SelectItem> {/* CORREGIDO: Usar "none" en lugar de "" */}
                        {projects.map(p => <SelectItem key={p.id} value={p.id.toString()}>{p.title}</SelectItem>)}
                      </SelectContent>
                    </Select>
                </div>
                <div className="flex items-center space-x-2"><Switch id="isActive" checked={formData.isActive} onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })} /><Label htmlFor="isActive">Activo</Label></div>
             </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
            <Button type="submit" disabled={loading}>{loading && <Spinner className="mr-2 h-4 w-4" />} Guardar</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}