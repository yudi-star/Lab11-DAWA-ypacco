"use client"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TeamMember, Project } from "@/app/dashboard/page"
import { TeamMemberForm } from "./TeamMemberForm"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Edit, Trash2 } from "lucide-react"

interface TeamTableProps {
  team: TeamMember[];
  projects: Project[];
  onSave: (member: Omit<TeamMember, 'userId'>, userId?: number) => void;
  onDelete: (id: number) => void;
}

export function TeamTable({ team, projects, onSave, onDelete }: TeamTableProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
            <div>
                <CardTitle>Miembros del Equipo</CardTitle>
                <CardDescription>Gestiona los miembros de tu equipo y sus roles.</CardDescription>
            </div>
            <TeamMemberForm projects={projects} onSave={onSave} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader><TableRow><TableHead>Nombre</TableHead><TableHead>Rol</TableHead><TableHead>Proyecto</TableHead><TableHead>Estado</TableHead><TableHead className="text-right">Acciones</TableHead></TableRow></TableHeader>
            <TableBody>
              {team.map((member) => (
                <TableRow key={member.userId}>
                  <TableCell className="font-medium">{member.name}<p className="text-xs text-muted-foreground">{member.email}</p></TableCell>
                  <TableCell>{member.role}</TableCell>
                  <TableCell>{member.projectId ? projects.find(p => p.id === member.projectId)?.title : 'Ninguno'}</TableCell>
                  <TableCell><Badge variant={member.isActive ? 'default' : 'outline'}>{member.isActive ? 'Activo' : 'Inactivo'}</Badge></TableCell>
                  <TableCell className="text-right">
                    <TeamMemberForm member={member} projects={projects} onSave={onSave} triggerButton={<Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>} />
                    <Button variant="ghost" size="icon" onClick={() => onDelete(member.userId)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}