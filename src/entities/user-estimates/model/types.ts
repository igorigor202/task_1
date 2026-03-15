export interface Project {
  id: number
  name?: string
  title?: string
}

export interface User {
  id: number
  name?: string
  full_name?: string
}

export interface Task {
  id: number
  name?: string
  title?: string
  project_id?: number
  projectId?: number
  estimate?: number
  responsible_id?: number | null
  user_id?: number
  userId?: number
}

export interface TaskInfo {
  id: number
  title: string
  estimate: number
}

export interface ProjectEstimate {
  name: string
  total_estimate: number
  tasks: TaskInfo[]
}

export interface UserWithEstimates {
  name: string
  total_estimate: number
  projects_estimates: ProjectEstimate[]
}
