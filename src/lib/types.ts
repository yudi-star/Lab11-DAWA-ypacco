export interface Project {
  id: string;
  title: string;
  description: string;
  status: 'Planificado' | 'En progreso' | 'En revisión' | 'Completado';
 
  teamMemberIds: string[]; 
  progress: number;
}

export interface TeamMember {
  userId: string;
  name: string;
  email: string;
  role: 'Frontend Developer' | 'Backend Developer' | 'UI/UX Designer' | 'DevOps Engineer' | 'Project Manager';
  position: string;
  birthdate: Date;
  phone: string;
  projectId: string | null;
  isActive: boolean;
}

export interface Task {
  id: string;
  description: string;
  projectId: string;
  status: 'Pendiente' | 'En progreso' | 'Completado';
  priority: 'Baja' | 'Media' | 'Alta' | 'Urgente';
  userId: string | null;
  dateline: Date;
}