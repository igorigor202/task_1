import { API_URLS } from '@/shared/config/api'
import { toArray } from '@/shared/lib/toArray'
import type { UserWithEstimates } from '@/entities/user-estimates'
import type { TaskInfo } from '@/entities/user-estimates'

interface Project {
  id: number
  name?: string
  title?: string
}

interface User {
  id: number
  name?: string
  full_name?: string
}

interface Task {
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

interface ProjectEstimate {
  name: string
  total_estimate: number
  tasks: TaskInfo[]
}

function getResponsibleId(task: Task): number | null {
  const id = task.responsible_id ?? task.user_id ?? task.userId
  return id != null && id > 0 ? id : null
}

function getProjectId(task: Task): number {
  return task.project_id ?? task.projectId ?? 0
}

function getTaskTitle(task: Task): string {
  return task.title ?? task.name ?? `Task #${task.id}`
}

export async function fetchUsersEstimates(): Promise<UserWithEstimates[]> {
  const [projectsRes, usersRes, tasksRes] = await Promise.all([
    fetch(API_URLS.projects),
    fetch(API_URLS.users),
    fetch(API_URLS.tasks),
  ])

  if (!projectsRes.ok || !usersRes.ok || !tasksRes.ok) {
    throw new Error('Failed to fetch data from one or more sources')
  }

  const [projectsRaw, usersRaw, tasksRaw] = await Promise.all([
    projectsRes.json(),
    usersRes.json(),
    tasksRes.json(),
  ])

  const projects = toArray<Project>(projectsRaw)
  const users = toArray<User>(usersRaw)
  const tasks = toArray<Task>(tasksRaw)

  const projectsMap = new Map(projects.map((p) => [p.id, p]))
  const usersByProject = new Map<number, Map<number, { tasks: Task[]; total: number }>>()

  for (const task of tasks) {
    const responsibleId = getResponsibleId(task)
    const projectId = getProjectId(task)
    if (responsibleId == null || !projectId) continue

    if (!usersByProject.has(responsibleId)) {
      usersByProject.set(responsibleId, new Map())
    }
    const userProjects = usersByProject.get(responsibleId)!
    if (!userProjects.has(projectId)) {
      userProjects.set(projectId, { tasks: [], total: 0 })
    }
    const projectData = userProjects.get(projectId)!
    projectData.tasks.push(task)
    projectData.total += task.estimate ?? 0
  }

  const result: UserWithEstimates[] = []

  for (const user of users) {
    const userProjectsData = usersByProject.get(user.id)
    const userName = user.name ?? user.full_name ?? `User #${user.id}`

    if (!userProjectsData) {
      result.push({ name: userName, total_estimate: 0, projects_estimates: [] })
      continue
    }

    const projects_estimates: ProjectEstimate[] = []

    for (const [projectId, { tasks: taskList, total }] of userProjectsData) {
      const project = projectsMap.get(projectId)
      const projectName = project?.name ?? project?.title ?? `Project #${projectId}`
      projects_estimates.push({
        name: projectName,
        total_estimate: total,
        tasks: taskList.map((t) => ({
          id: t.id,
          title: getTaskTitle(t),
          estimate: t.estimate ?? 0,
        })),
      })
    }

    projects_estimates.sort((a, b) => b.total_estimate - a.total_estimate)
    const total_estimate = projects_estimates.reduce((sum, p) => sum + p.total_estimate, 0)

    result.push({ name: userName, total_estimate, projects_estimates })
  }

  result.sort((a, b) => b.total_estimate - a.total_estimate)
  return result
}
