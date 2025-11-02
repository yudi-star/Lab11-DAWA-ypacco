"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { Spinner } from "@/components/ui/spinner"
import { Task, Project, TeamMember } from "@/app/dashboard/page"
import { CalendarIcon, PlusCircle, Edit } from "lucide-react"
import { format } from "date-fns"

interface TaskFormProps {
  task?: Task;
  projects: Project[];
  team: TeamMember[];
  onSave: (task: Omit<Task, 'id'>, id?: number) => void;
  triggerButton?: React.ReactNode;
}

export function TaskForm({ task, projects, team, onSave, triggerButton }: TaskFormProps) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    description: task?.description || "",
    projectId: task?.projectId || projects[0]?.id,
    status: task?.status || 'Pendiente',
    priority: task?.priority || 'Media',
    userId: task?.userId || null,
    dateline: task?.dateline || new Date(),
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      onSave(formData, task?.id);
      setLoading(false);
      setOpen(false);
      if (!task) {
        setFormData({ description: "", projectId: projects[0]?.id, status: 'Pendiente', priority: 'Media', userId: null, dateline: new Date() });
      }
    }, 1000);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {triggerButton ? triggerButton : <Button><PlusCircle className="mr-2 h-4 w-4" />Nueva Tarea</Button>}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[525px] bg-card">
        <form onSubmit={handleSubmit}>
          <DialogHeader><DialogTitle>{task ? "Editar" : "Crear"} Tarea</DialogTitle></DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2"><Label htmlFor="description">Descripción</Label><Input id="description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} /></div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2"><Label htmlFor="projectId">Proyecto</Label>
                <Select value={formData.projectId.toString()} onValueChange={(value) => setFormData({ ...formData, projectId: Number(value) })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent className="bg-card border">{projects.map(p => <SelectItem key={p.id} value={p.id.toString()}>{p.title}</SelectItem>)}</SelectContent></Select>
              </div>
              <div className="grid gap-2"><Label htmlFor="userId">Asignado a</Label>
                <Select value={formData.userId?.toString()} onValueChange={(value) => setFormData({ ...formData, userId: value ? Number(value) : null })}><SelectTrigger><SelectValue placeholder="Sin asignar" /></SelectTrigger><SelectContent className="bg-card border">{team.map(m => <SelectItem key={m.userId} value={m.userId.toString()}>{m.name}</SelectItem>)}</SelectContent></Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2"><Label htmlFor="status">Estado</Label>
                <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent className="bg-card border"><SelectItem value="Pendiente">Pendiente</SelectItem><SelectItem value="En progreso">En progreso</SelectItem><SelectItem value="Completado">Completado</SelectItem></SelectContent></Select>
              </div>
              <div className="grid gap-2"><Label htmlFor="priority">Prioridad</Label>
                <Select value={formData.priority} onValueChange={(value) => setFormData({ ...formData, priority: value })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent className="bg-card border"><SelectItem value="Baja">Baja</SelectItem><SelectItem value="Media">Media</SelectItem><SelectItem value="Alta">Alta</SelectItem><SelectItem value="Urgente">Urgente</SelectItem></SelectContent></Select>
              </div>
            </div>
            <div className="grid gap-2"><Label htmlFor="dateline">Fecha Límite</Label>
                <Popover><PopoverTrigger asChild><Button variant={"outline"} className="w-full justify-start text-left font-normal"><CalendarIcon className="mr-2 h-4 w-4" />{formData.dateline ? format(formData.dateline, "PPP") : <span>Elige fecha</span>}</Button></PopoverTrigger><PopoverContent className="w-auto p-0 bg-card border"><Calendar mode="single" selected={formData.dateline} onSelect={(date) => date && setFormData({ ...formData, dateline: date })} /></PopoverContent></Popover>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
            <Button type="submit" disabled={loading}>{loading && <Spinner className="mr-2 h-4 w-4" />} Guardar Tarea</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}