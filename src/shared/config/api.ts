const API_BASE = import.meta.env.DEV ? '/api/jetlend' : 'https://jetlend.ru'

export const API_URLS = {
  projects: `${API_BASE}/media/files/hr/frontend/projects.json`,
  users: `${API_BASE}/media/files/hr/frontend/users.json`,
  tasks: `${API_BASE}/media/files/hr/frontend/tasks.json`,
} as const
