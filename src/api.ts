import axios from 'axios'

export type Analysis = { id: string; player_id: string; requested_riot_id: string; platform: 'pc' | 'console'; status: 'queued' | 'processing' | 'completed' | 'failed'; created_at: string; completed_at: string | null }
export type Report = { summary: string; strengths: unknown[]; weaknesses: unknown[]; recommendations: unknown[]; trainingPlan: unknown[] }
export type AnalysisResponse = { analysis: Analysis; report: Report | null }
export type Player = { id: string; riot_id: string; region: string | null; platform: string | null; snapshot: { sample?: { matchCount?: number; mode?: string; collectedAt?: string }; mmr?: { current?: { tier?: { name?: string }; rr?: number } }; matches?: Array<{ player?: { agent?: { name?: string } | string; stats?: Record<string, number> } | null }> } | null }
export type History = { data: Analysis[]; current_page: number; last_page: number }
const http = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL || '/api', timeout: 15000, headers: { Accept: 'application/json' } })
export const api = {
  create: async (riot_id: string, platform: 'pc' | 'console') => (await http.post<Analysis>('/analyses', { riot_id, platform, consent: true })).data,
  analysis: async (id: string, signal?: AbortSignal) => (await http.get<AnalysisResponse>(`/analyses/${encodeURIComponent(id)}`, { signal })).data,
  player: async (id: string, signal?: AbortSignal) => (await http.get<Player>(`/players/${encodeURIComponent(id)}`, { signal })).data,
  lookup: async (riotId: string) => (await http.get<Player>('/players/lookup', { params: { riotId } })).data,
  history: async (id: string, page: number, signal?: AbortSignal) => (await http.get<History>(`/players/${encodeURIComponent(id)}/analyses`, { params: { page }, signal })).data,
}
export function errorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 404) return 'Não encontramos esses dados. Confira a Riot ID ou volte ao início.'
    if (error.response?.status === 422) return 'Confira a Riot ID e os campos informados.'
    if (error.response?.status === 429) return 'Muitas solicitações. Aguarde um pouco e tente novamente.'
    if (error.response?.status === 409) return 'Já existe uma solicitação em andamento. Tente novamente em instantes.'
  }
  return 'Não foi possível conectar ou carregar os dados. Tente novamente em instantes.'
}
export function validRiotId(value: string) { return value.length <= 100 && /^[^#\s][^#]*#[^#\s]+$/u.test(value.trim()) }
