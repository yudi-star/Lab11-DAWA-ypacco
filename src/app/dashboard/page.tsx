"use client"
import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ProjectForm } from "@/components/ProjectForm"
import { TasksTable } from "@/components/TaskTable"
import { TeamTable } from "@/components/TeamTable"
import { SettingsForm } from "@/components/SettingsForm"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { CheckCircle, Users, Activity, Clock, Trash2, Edit, FolderPlus, UserPlus, FileCheck, MessageSquare, Trash } from "lucide-react"

// Tipos de Datos 
export type TeamMember = { userId: number; name: string; email: string; role: string; position: string; birthdate: Date; phone: string; projectId: number | null; isActive: boolean; };
export type Project = { id: number; title: string; description: string; status: string; dateline: Date; team: number[]; progress: number; };
export type Task = { id: number; description: string; projectId: number; status: string; priority: string; userId: number | null; dateline: Date; };


export type ActivityLog = { id: number; user: string; action: string; target: string; timestamp: Date; userInitial: string; };

//  Datos Iniciales 
const initialTeam: TeamMember[] = [ { userId: 1, name: "Ana López", email: "ana@example.com", role: 'UI/UX Designer', position: 'Lead', birthdate: new Date("1995-03-12"), phone: "123-456-7890", projectId: 1, isActive: true }, { userId: 2, name: "Carlos Ruiz", email: "carlos@example.com", role: 'DevOps Engineer', position: 'Senior', birthdate: new Date("1990-11-20"), phone: "123-456-7891", projectId: 1, isActive: true }, { userId: 3, name: "Maria Garcia", email: "maria@example.com", role: 'Frontend Developer', position: 'Junior', birthdate: new Date("1998-07-05"), phone: "123-456-7892", projectId: 2, isActive: false }, ];
const initialProjects: Project[] = [ { id: 1, title: "E-commerce Platform", description: "Plataforma de comercio con Next.js", status: 'En progreso', dateline: new Date("2025-12-31"), team: [1, 2], progress: 65 }, { id: 2, title: "Mobile App", description: "Aplicación móvil con React Native", status: 'En revisión', dateline: new Date("2026-06-30"), team: [3], progress: 90 }, { id: 3, title: "Dashboard Analytics", description: "Panel de análisis con visualizaciones", status: 'Planificado', dateline: new Date("2026-03-31"), team: [], progress: 20 }, ];
const initialTasks: Task[] = [ { id: 1, description: "Diseñar flujo de checkout", projectId: 1, status: 'Completado', priority: 'Alta', userId: 1, dateline: new Date("2025-10-15") }, { id: 2, description: "Implementar autenticación", projectId: 1, status: 'En progreso', priority: 'Urgente', userId: 2, dateline: new Date("2025-09-30") }, { id: 3, description: "Crear mockups de la pantalla principal", projectId: 2, status: 'Pendiente', priority: 'Media', userId: 3, dateline: new Date("2025-11-01") }, ];


const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('');

export default function DashboardPage() {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [team, setTeam] = useState<TeamMember[]>(initialTeam);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [deleteConfirmation, setDeleteConfirmation] = useState<{ type: string; id: number; } | null>(null);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

 
  const [activityLog, setActivityLog] = useState<ActivityLog[]>([
    { id: 1, user: "Admin", action: "inicializó el", target: "Dashboard", timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), userInitial: "AD" },
  ]);

 
  const addActivity = (user: string, action: string, target: string) => {
    const newActivity: ActivityLog = {
      id: Date.now(),
      user,
      action,
      target,
      timestamp: new Date(),
      userInitial: getInitials(user),
    };
    setActivityLog(prev => [newActivity, ...prev]);
  };

  useEffect(() => { if (notification) { const timer = setTimeout(() => setNotification(null), 4000); return () => clearTimeout(timer); } }, [notification]);

 
  const onSaveProject = (project: Omit<Project, 'id'>, id?: number) => { 
    if (id) { 
      setProjects(projects.map(p => p.id === id ? { ...project, id } : p)); 
      addActivity("Admin", "actualizó el proyecto", project.title);
    } else { 
      const newId = projects.length > 0 ? Math.max(...projects.map(p => p.id)) + 1 : 1; 
      setProjects([...projects, { ...project, id: newId }]); 
      addActivity("Admin", "creó el proyecto", project.title);
    } 
    setNotification({ type: 'success', message: `Proyecto "${project.title}" guardado.` }); 
  };
  const onDeleteProject = (id: number) => { 
    const projectTitle = projects.find(p => p.id === id)?.title || "desconocido";
    setProjects(projects.filter(p => p.id !== id)); 
    setTasks(tasks.filter(t => t.projectId !== id)); 
    setDeleteConfirmation(null); 
    addActivity("Admin", "eliminó el proyecto", projectTitle);
    setNotification({ type: 'success', message: 'Proyecto eliminado.' }); 
  };
  
  const onSaveTeamMember = (member: Omit<TeamMember, 'userId'>, userId?: number) => { 
    if (userId) { 
      setTeam(team.map(m => m.userId === userId ? { ...member, userId } : m)); 
      addActivity("Admin", "actualizó al miembro", member.name);
    } else { 
      const newId = team.length > 0 ? Math.max(...team.map(m => m.userId)) + 1 : 1; 
      setTeam([...team, { ...member, userId: newId }]); 
      addActivity("Admin", "añadió al miembro", member.name);
    } 
    setNotification({ type: 'success', message: `Miembro "${member.name}" guardado.` }); 
  };
  const onDeleteTeamMember = (userId: number) => { 
    const memberName = team.find(m => m.userId === userId)?.name || "desconocido";
    setTeam(team.filter(m => m.userId !== userId)); 
    setTasks(tasks.map(t => t.userId === userId ? { ...t, userId: null } : t)); 
    setDeleteConfirmation(null); 
    addActivity("Admin", "eliminó al miembro", memberName);
    setNotification({ type: 'success', message: 'Miembro eliminado.' }); 
  };
  
  const onSaveTask = (task: Omit<Task, 'id'>, id?: number) => { 
    if (id) { 
      setTasks(tasks.map(t => t.id === id ? { ...task, id } : t)); 
      addActivity("Admin", "actualizó la tarea", task.description);
    } else { 
      const newId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1; 
      setProjects(projects.map(p => p.id === task.projectId ? {...p, progress: Math.min(100, p.progress + 5)} : p)); 
      setTasks([...tasks, { ...task, id: newId }]); 
      addActivity("Admin", "creó la tarea", task.description);
    } 
    setNotification({ type: 'success', message: `Tarea guardada.` }); 
  };
  const onDeleteTask = (id: number) => { 
    const taskDesc = tasks.find(t => t.id === id)?.description || "desconocida";
    setTasks(tasks.filter(t => t.id !== id)); 
    setDeleteConfirmation(null); 
    addActivity("Admin", "eliminó la tarea", taskDesc);
    setNotification({ type: 'success', message: 'Tarea eliminada.' }); 
  };
  
  //  Métricas para el Resumen 
  const totalProjects = projects.length;
  const completedTasks = tasks.filter(t => t.status === 'Completado').length;
  const activeMembers = team.filter(m => m.isActive).length;

  const handleDeleteClick = (type: 'project' | 'team' | 'task', id: number) => {
      setDeleteConfirmation({ type, id });
  };

  const executeDelete = () => {
    if (!deleteConfirmation) return;
    const { type, id } = deleteConfirmation;
    if (type === 'project') onDeleteProject(id);
    if (type === 'team') onDeleteTeamMember(id);
    if (type === 'task') onDeleteTask(id);
  };


  const formatTimeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return `Hace ${Math.floor(interval)} años`;
    interval = seconds / 2592000;
    if (interval > 1) return `Hace ${Math.floor(interval)} meses`;
    interval = seconds / 86400;
    if (interval > 1) return `Hace ${Math.floor(interval)} días`;
    interval = seconds / 3600;
    if (interval > 1) return `Hace ${Math.floor(interval)} horas`;
    interval = seconds / 60;
    if (interval > 1) return `Hace ${Math.floor(interval)} min`;
    return "Hace instantes";
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
        <div className="max-w-7xl mx-auto">
          <header className="mb-8"><h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-1">Dashboard de Proyectos</h1><p className="text-gray-600">Gestiona tus proyectos, equipo y tareas.</p></header>
          <div className="flex justify-start mb-4"><ProjectForm teamMembers={team} onSave={onSaveProject} /></div>
          {notification && (<Alert className="mb-4"><CheckCircle className="h-4 w-4" /><AlertTitle>Éxito</AlertTitle><AlertDescription>{notification.message}</AlertDescription></Alert>)}
          <Tabs defaultValue="overview" className="space-y-4">
            <TabsList><TabsTrigger value="overview">Resumen</TabsTrigger><TabsTrigger value="projects">Proyectos</TabsTrigger><TabsTrigger value="team">Equipo</TabsTrigger><TabsTrigger value="tasks">Tareas</TabsTrigger><TabsTrigger value="settings">Configuración</TabsTrigger></TabsList>
            
            <TabsContent value="overview" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card><CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2"><CardTitle className="text-sm font-medium">Total Proyectos</CardTitle><Users className="h-4 w-4 text-muted-foreground" /></CardHeader><CardContent><div className="text-2xl font-bold">{totalProjects}</div><p className="text-xs text-muted-foreground">{projects.filter(p => p.status === 'Completado').length} completados</p></CardContent></Card>
                <Card><CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2"><CardTitle className="text-sm font-medium">Tareas Completadas</CardTitle><CheckCircle className="h-4 w-4 text-muted-foreground" /></CardHeader><CardContent><div className="text-2xl font-bold">{completedTasks}</div><p className="text-xs text-muted-foreground">{tasks.length > 0 ? `${Math.round((completedTasks / tasks.length) * 100)}% del total` : 'Sin tareas'}</p></CardContent></Card>
                <Card><CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2"><CardTitle className="text-sm font-medium">Miembros Activos</CardTitle><Activity className="h-4 w-4 text-muted-foreground" /></CardHeader><CardContent><div className="text-2xl font-bold">{activeMembers}</div><p className="text-xs text-muted-foreground">de {team.length} en total</p></CardContent></Card>
                <Card><CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2"><CardTitle className="text-sm font-medium">Horas Facturadas (Sim.)</CardTitle><Clock className="h-4 w-4 text-muted-foreground" /></CardHeader><CardContent><div className="text-2xl font-bold">1,234h</div><p className="text-xs text-muted-foreground">+52h esta semana</p></CardContent></Card>
              </div>

              {/* ========= ACTIVIDAD RECIENTE (AHORA DINÁMICA) ========= */}
              <Card>
                <CardHeader><CardTitle>Actividad Reciente</CardTitle><CardDescription>Últimas actualizaciones de tus proyectos.</CardDescription></CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {activityLog.slice(0, 5).map((log) => ( // Mostramos solo las últimas 5 actividades
                      <div key={log.id} className="flex items-center gap-4">
                        <Avatar className="h-9 w-9">
                          <AvatarFallback>{log.userInitial}</AvatarFallback>
                        </Avatar>
                        <div className="grid gap-1">
                          <p className="text-sm font-medium leading-none">
                            {log.user} <span className="text-muted-foreground">{log.action}</span> {log.target}
                          </p>
                        </div>
                        <div className="ml-auto text-sm text-muted-foreground">
                          {formatTimeAgo(log.timestamp)}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="projects" className="space-y-4">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map(p => (<Card key={p.id} className="flex flex-col"><CardHeader><div className="flex justify-between items-start"><div><CardTitle>{p.title}</CardTitle><CardDescription>{p.description}</CardDescription></div><Badge>{p.status}</Badge></div></CardHeader><CardContent className="space-y-4 flex-grow"><div><div className="flex justify-between text-sm mb-1"><span className="text-muted-foreground">Progreso</span><span>{p.progress}%</span></div><div className="w-full bg-secondary h-2 rounded-full overflow-hidden"><div className="h-full bg-primary" style={{ width: `${p.progress}%` }}/></div></div><div className="text-sm text-muted-foreground"><strong>Equipo:</strong> {p.team.length} miembros</div></CardContent><CardFooter className="flex justify-end gap-2"><ProjectForm project={p} teamMembers={team} onSave={onSaveProject} triggerButton={<Button variant="ghost" size="sm"><Edit className="mr-2 h-4 w-4"/> Ver Detalles</Button>} /><Button variant="destructive" size="sm" onClick={() => handleDeleteClick('project', p.id)}><Trash2 className="mr-2 h-4 w-4"/> Eliminar</Button></CardFooter></Card>))}
                </div>
            </TabsContent>

            <TabsContent value="team"><TeamTable team={team} projects={projects} onSave={onSaveTeamMember} onDelete={(id) => handleDeleteClick('team', id)} /></TabsContent>
            <TabsContent value="tasks"><TasksTable tasks={tasks} projects={projects} team={team} onSave={onSaveTask} onDelete={(id) => handleDeleteClick('task', id)} /></TabsContent>
            <TabsContent value="settings"><SettingsForm /></TabsContent>
          </Tabs>
        </div>
      </div>
      <AlertDialog open={!!deleteConfirmation} onOpenChange={() => setDeleteConfirmation(null)}><AlertDialogContent className="bg-card"><AlertDialogHeader><AlertDialogTitle>¿Estás realmente seguro?</AlertDialogTitle><AlertDialogDescription>Esta acción no se puede deshacer y eliminará los datos permanentemente.</AlertDialogDescription></AlertDialogHeader><AlertDialogFooter><AlertDialogCancel>Cancelar</AlertDialogCancel><AlertDialogAction onClick={executeDelete}>Continuar</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog>
    </>
  );
}