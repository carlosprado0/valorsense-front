import axios from 'axios'

export type Analysis = { id: string; player_id: string; player_snapshot_id?: string | null; requested_riot_id: string; platform: 'pc' | 'console'; status: 'queued' | 'processing' | 'completed' | 'failed'; progress_stage?: 'queued' | 'account' | 'season' | 'rank' | 'matches' | 'aggregating' | 'coach' | 'waiting' | 'completed' | 'failed'; progress_matches?: number; failure_reason?: string | null; created_at: string; completed_at: string | null }
export type Report = { summary: string; strengths: unknown[]; weaknesses: unknown[]; recommendations: unknown[]; trainingPlan: unknown[] }
export type MetricGroup = { name: string; matches: number; wins: number; losses: number }
export type SeasonMetrics = { matches: number; matchesWithStats: number; wins: number; losses: number; resultsKnown: number; winRate: number | null; kd: number | null; headshotRate: number | null; maps: MetricGroup[]; agents: MetricGroup[] }
export type Snapshot = { sample?: { schemaVersion?: number; matchCount?: number; mode?: string; collectedAt?: string; coverage?: string; stopReason?: string }; season?: { name?: string; start?: string; end?: string; currentAct?: string }; metrics?: SeasonMetrics; recentMetrics?: SeasonMetrics; rrTrend?: { net: number | null; count: number; history: Array<{ date: string | null; change: number; rr: number | null; map: string | null }> }; mmr?: { current?: { tier?: { name?: string }; rr?: number } } }
export type AnalysisResponse = { analysis: Analysis; report: Report | null; snapshot?: Snapshot | null }
export type Player = { id: string; riot_id: string; region: string | null; platform: string | null; snapshot: Snapshot | null }
export type History = { data: Analysis[]; current_page: number; last_page: number }
const http = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL || '/api', timeout: 15000, headers: { Accept: 'application/json' } })
export const api = {
  create: async (riot_id: string, platform: 'pc' | 'console') => (await http.post<Analysis>('/analyses', { riot_id, platform, consent: true })).data,
  retryCoach: async (id: string) => (await http.post<Analysis>(`/analyses/${encodeURIComponent(id)}/retry-coach`)).data,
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
