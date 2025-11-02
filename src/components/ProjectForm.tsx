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
import { Project, TeamMember } from "@/app/dashboard/page"
import { CalendarIcon, PlusCircle, Edit } from "lucide-react"
import { format } from "date-fns"
import { Checkbox } from "./ui/checkbox"
import { Alert, AlertDescription, AlertTitle } from "./ui/alert"
import { Terminal } from "lucide-react"

interface ProjectFormProps {
  project?: Project;
  teamMembers: TeamMember[];
  onSave: (project: Omit<Project, 'id'>, id?: number) => void;
  triggerButton?: React.ReactNode;
}

export function ProjectForm({ project, teamMembers, onSave, triggerButton }: ProjectFormProps) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    title: project?.title || "",
    description: project?.description || "",
    status: project?.status || 'Planificado',
    dateline: project?.dateline || new Date(),
    team: project?.team || [],
    progress: project?.progress || 0,
  });
  const [loading, setLoading] = useState(false);

  const handleTeamChange = (memberId: number, checked: boolean) => {
    setFormData(prev => ({
        ...prev,
        team: checked ? [...prev.team, memberId] : prev.team.filter(id => id !== memberId)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) {
        setError("El nombre del proyecto es obligatorio.");
        return;
    }
    setError("");
    setLoading(true);
    setTimeout(() => {
      onSave(formData, project?.id);
      setLoading(false);
      setOpen(false);
      if (!project) {
        setFormData({ title: "", description: "", status: 'Planificado', dateline: new Date(), team: [], progress: 0 });
      }
    }, 1000);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {triggerButton ? triggerButton : <Button><PlusCircle className="mr-2 h-4 w-4" />Nuevo Proyecto</Button>}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[525px] bg-card">
        <form onSubmit={handleSubmit}>
          <DialogHeader><DialogTitle>{project ? "Ver/Editar" : "Crear"} Proyecto</DialogTitle></DialogHeader>
          <div className="grid gap-4 py-4">
            {error && <Alert variant="destructive"><Terminal className="h-4 w-4" /><AlertTitle>Error</AlertTitle><AlertDescription>{error}</AlertDescription></Alert>}
            <div className="grid gap-2"><Label htmlFor="title">Nombre del Proyecto</Label><Input id="title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} /></div>
            <div className="grid gap-2"><Label htmlFor="description">Descripción</Label><Input id="description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} /></div>
            <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2"><Label htmlFor="status">Estado</Label>
                    <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent className="bg-card border"><SelectItem value="Planificado">Planificado</SelectItem><SelectItem value="En progreso">En progreso</SelectItem><SelectItem value="En revisión">En revisión</SelectItem><SelectItem value="Completado">Completado</SelectItem></SelectContent></Select>
                </div>
                <div className="grid gap-2"><Label htmlFor="dateline">Fecha Límite</Label>
                    <Popover><PopoverTrigger asChild><Button variant={"outline"} className="w-full justify-start text-left font-normal"><CalendarIcon className="mr-2 h-4 w-4" />{formData.dateline ? format(formData.dateline, "PPP") : <span>Elige fecha</span>}</Button></PopoverTrigger><PopoverContent className="w-auto p-0 bg-card border"><Calendar mode="single" selected={formData.dateline} onSelect={(date) => date && setFormData({ ...formData, dateline: date })} /></PopoverContent></Popover>
                </div>
            </div>
             <div className="grid gap-2"><Label htmlFor="progress">Progreso (%)</Label><Input id="progress" type="number" min="0" max="100" value={formData.progress} onChange={(e) => setFormData({ ...formData, progress: Number(e.target.value) })} /></div>
            
             <div className="grid gap-2">
                <Label>Miembros del Equipo</Label>
                <div className="p-3 border rounded-md max-h-32 overflow-y-auto space-y-2">
                    {teamMembers.map(member => (
                        <div key={member.userId} className="flex items-center space-x-2">
                            <Checkbox id={`member-${member.userId}`} checked={formData.team.includes(member.userId)} onCheckedChange={(checked) => handleTeamChange(member.userId, !!checked)} />
                            <label htmlFor={`member-${member.userId}`} className="text-sm font-medium leading-none">{member.name}</label>
                        </div>
                    ))}
                </div>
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