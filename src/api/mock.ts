// src/api/mock.ts - Versión simplificada
import type { AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import { http } from './http'

export interface Skill { 
  id: string; 
  name: string; 
  level: number;
}

export interface Badge { 
  id: string; 
  name: string; 
  description: string;
}

const LS_KEY = 'skillboard::skills'

function load(): Skill[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(LS_KEY) || '[]')
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function save(data: Skill[]) {
  localStorage.setItem(LS_KEY, JSON.stringify(data))
}

// Mock interceptor
http.interceptors.request.use((cfg: InternalAxiosRequestConfig) => {
  const url = cfg.url || ''
  
  if (!url.startsWith('/skills') && !url.startsWith('/badges')) {
    return cfg
  }

  cfg.adapter = async () => {
    await new Promise(resolve => setTimeout(resolve, 100))
    
    let skills = load()
    const method = (cfg.method || 'get').toLowerCase()

    // GET /skills
    if (url === '/skills' && method === 'get') {
      return { data: skills, status: 200, statusText: 'OK', headers: {}, config: cfg }
    }

    // POST /skills
    if (url === '/skills' && method === 'post') {
      const newSkill: Skill = {
        id: Date.now().toString(),
        name: cfg.data?.name || 'Sin nombre',
        level: cfg.data?.level || 1
      }
      skills.push(newSkill)
      save(skills)
      return { data: newSkill, status: 201, statusText: 'Created', headers: {}, config: cfg }
    }

    // DELETE /skills/:id
    const deleteMatch = url.match(/^\/skills\/(.+)$/)
    if (deleteMatch && method === 'delete') {
      const id = deleteMatch[1]
      skills = skills.filter(s => s.id !== id)
      save(skills)
      return { data: null, status: 204, statusText: 'No Content', headers: {}, config: cfg }
    }

    return { data: null, status: 404, statusText: 'Not Found', headers: {}, config: cfg }
  }

  return cfg
})

export const api = { getSkills: () => http.get<Skill[]>('/skills') }