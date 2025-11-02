"use client"
import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Task, Project, TeamMember } from "@/app/dashboard/page"
import { TaskForm } from "./TaskForm"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Edit, Trash2 } from "lucide-react"

interface TasksTableProps {
  tasks: Task[];
  projects: Project[];
  team: TeamMember[];
  onSave: (task: Omit<Task, 'id'>, id?: number) => void;
  onDelete: (id: number) => void;
}

const ITEMS_PER_PAGE = 5;

export function TasksTable({ tasks, projects, team, onSave, onDelete }: TasksTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(tasks.length / ITEMS_PER_PAGE);
  const paginatedTasks = tasks.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const getProjectTitle = (id: number) => projects.find(p => p.id === id)?.title || 'N/A';
  const getMemberName = (id: number | null) => id ? team.find(m => m.userId === id)?.name || 'N/A' : 'Sin asignar';

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
            <div>
                <CardTitle>Gestión de Tareas</CardTitle>
                <CardDescription>Administra todas las tareas de tus proyectos.</CardDescription>
            </div>
            <TaskForm projects={projects} team={team} onSave={onSave} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader><TableRow><TableHead>Descripción</TableHead><TableHead>Proyecto</TableHead><TableHead>Asignado a</TableHead><TableHead>Estado</TableHead><TableHead>Prioridad</TableHead><TableHead className="text-right">Acciones</TableHead></TableRow></TableHeader>
            <TableBody>
              {paginatedTasks.map((task) => (
                <TableRow key={task.id}>
                  <TableCell className="font-medium">{task.description}</TableCell>
                  <TableCell>{getProjectTitle(task.projectId)}</TableCell>
                  <TableCell>{getMemberName(task.userId)}</TableCell>
                  <TableCell><Badge>{task.status}</Badge></TableCell>
                  <TableCell><Badge variant={task.priority === 'Urgente' ? 'destructive' : 'secondary'}>{task.priority}</Badge></TableCell>
                  <TableCell className="text-right">
                    <TaskForm task={task} projects={projects} team={team} onSave={onSave} triggerButton={<Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>} />
                    <Button variant="ghost" size="icon" onClick={() => onDelete(task.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <Pagination className="mt-4">
          <PaginationContent>
            <PaginationItem><PaginationPrevious href="#" onClick={(e) => { e.preventDefault(); setCurrentPage(p => Math.max(1, p - 1))}} /></PaginationItem>
            {[...Array(totalPages)].map((_, i) => (
              <PaginationItem key={i}><PaginationLink href="#" isActive={currentPage === i+1} onClick={(e) => {e.preventDefault(); setCurrentPage(i + 1)}}>{i + 1}</PaginationLink></PaginationItem>
            ))}
            <PaginationItem><PaginationNext href="#" onClick={(e) => { e.preventDefault(); setCurrentPage(p => Math.min(totalPages, p + 1))}} /></PaginationItem>
          </PaginationContent>
        </Pagination>
      </CardContent>
    </Card>
  );
}