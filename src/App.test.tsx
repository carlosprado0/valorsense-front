import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter } from 'react-router-dom'
import { App } from './App'
import { api, validRiotId } from './api'

vi.mock('./api', async (importOriginal) => {
  const original = await importOriginal<typeof import('./api')>()
  return { ...original, api: { create: vi.fn(), retryCoach: vi.fn(), analysis: vi.fn(), player: vi.fn(), lookup: vi.fn(), history: vi.fn() } }
})
afterEach(() => { cleanup(); vi.clearAllMocks(); localStorage.clear() })
function renderApp(path = '/') {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } })
  return render(<QueryClientProvider client={client}><MemoryRouter initialEntries={[path]}><App /></MemoryRouter></QueryClientProvider>)
}
describe('fluxo de análise', () => {
  it('valida Riot ID conforme o contrato', () => {
    expect(validRiotId('Player#BR1')).toBe(true)
    expect(validRiotId('Player')).toBe(false)
    expect(validRiotId('Player#BR 1')).toBe(false)
  })
  it('exige consentimento antes de enviar', async () => {
    const user = userEvent.setup(); renderApp()
    await user.type(screen.getByLabelText('RIOT ID'), 'Player#BR1')
    await user.click(screen.getByRole('button', { name: /analisar meu desempenho/i }))
    expect(screen.getByRole('alert')).toHaveTextContent('consentimento')
    expect(api.create).not.toHaveBeenCalled()
  })
  it('envia os dados e abre o acompanhamento', async () => {
    vi.mocked(api.create).mockResolvedValue({ id: '123', player_id: 'p1', requested_riot_id: 'Player#BR1', platform: 'pc', status: 'queued', created_at: '', completed_at: null })
    vi.mocked(api.analysis).mockResolvedValue({ analysis: { id: '123', player_id: 'p1', requested_riot_id: 'Player#BR1', platform: 'pc', status: 'queued', created_at: '', completed_at: null }, report: null })
    const user = userEvent.setup(); renderApp()
    await user.type(screen.getByLabelText('RIOT ID'), 'Player#BR1')
    await user.click(screen.getByRole('checkbox'))
    await user.click(screen.getByRole('button', { name: /analisar meu desempenho/i }))
    expect(await screen.findByText('Estamos estudando seu jogo.')).toBeInTheDocument()
    expect(api.create).toHaveBeenCalledWith('Player#BR1', 'pc')
  })
  it('mostra a etapa real e a quantidade de partidas encontradas', async () => {
    vi.mocked(api.analysis).mockResolvedValue({ analysis: { id: '123', player_id: 'p1', requested_riot_id: 'Player#BR1', platform: 'pc', status: 'processing', progress_stage: 'matches', progress_matches: 27, created_at: '', completed_at: null }, report: null })
    renderApp('/analysis/123')
    expect(await screen.findByText('27 partidas encontradas')).toBeInTheDocument()
    expect(screen.getByRole('progressbar', { name: /progresso das etapas/i })).toHaveAttribute('value', '3')
    expect(screen.getByText(/tempo restante depende das APIs/i)).toBeInTheDocument()
  })
  it('mostra as métricas do snapshot da análise, não as do perfil mais recente', async () => {
    vi.mocked(api.analysis).mockResolvedValue({ analysis: { id: '123', player_id: 'p1', requested_riot_id: 'Player#BR1', platform: 'pc', status: 'completed', created_at: '', completed_at: null }, report: { summary: 'Resumo', strengths: [], weaknesses: [], recommendations: [], trainingPlan: [] }, snapshot: { sample: { matchCount: 12, coverage: 'Histórico pode estar incompleto.' }, season: { name: 'V26', currentAct: 'ACT I' }, metrics: { matches: 12, matchesWithStats: 12, wins: 6, losses: 6, resultsKnown: 12, winRate: 50, kd: 2, headshotRate: 20, maps: [{ name: 'Ascent', matches: 12, wins: 6, losses: 6 }], agents: [] } } })
    vi.mocked(api.player).mockResolvedValue({ id: 'p1', riot_id: 'Player#BR1', platform: 'pc', region: 'br', snapshot: { sample: { matchCount: 99 } } })
    renderApp('/dashboard/123')
    expect(await screen.findByText('Resumo')).toBeInTheDocument()
    expect(screen.getByText('12 partidas')).toBeInTheDocument()
    expect(screen.getByText('Ascent')).toBeInTheDocument()
    expect(screen.getByText('Histórico pode estar incompleto.')).toBeInTheDocument()
    expect(screen.queryByText('99 partidas')).not.toBeInTheDocument()
  })
  it('permite ver as estatísticas e tentar o coach novamente quando a IA falha', async () => {
    const analysis = { id: '123', player_id: 'p1', player_snapshot_id: 's1', requested_riot_id: 'Player#BR1', platform: 'pc' as const, status: 'failed' as const, failure_reason: 'Coach indisponível.', created_at: '', completed_at: null }
    vi.mocked(api.analysis).mockResolvedValue({ analysis, report: null, snapshot: { sample: { matchCount: 195 } } })
    vi.mocked(api.player).mockResolvedValue({ id: 'p1', riot_id: 'Player#BR1', platform: 'pc', region: 'br', snapshot: null })
    vi.mocked(api.retryCoach).mockResolvedValue({ ...analysis, status: 'queued' })
    const user = userEvent.setup(); renderApp('/dashboard/123')
    expect(await screen.findByText('195 partidas')).toBeInTheDocument()
    expect(screen.getByText('Coach indisponível.')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /tentar gerar o coach novamente/i }))
    expect(api.retryCoach).toHaveBeenCalledWith('123')
  })
  it('oferece acesso às estatísticas enquanto o coach aguarda', async () => {
    vi.mocked(api.analysis).mockResolvedValue({ analysis: { id: '123', player_id: 'p1', requested_riot_id: 'Player#BR1', platform: 'pc', status: 'queued', progress_stage: 'waiting', created_at: '', completed_at: null }, report: null, snapshot: { sample: { matchCount: 195 } } })
    renderApp('/analysis/123')
    expect(await screen.findByRole('link', { name: /ver estatísticas disponíveis/i })).toHaveAttribute('href', '/dashboard/123')
  })
  it('exibe o relatório concluído ao acessar a URL diretamente', async () => {
    vi.mocked(api.analysis).mockResolvedValue({ analysis: { id: '123', player_id: 'p1', requested_riot_id: 'Player#BR1', platform: 'pc', status: 'completed', created_at: '', completed_at: null }, report: { summary: 'Treine sua mira.', strengths: [], weaknesses: [], recommendations: [], trainingPlan: [] } })
    vi.mocked(api.player).mockResolvedValue({ id: 'p1', riot_id: 'Player#BR1', platform: 'pc', region: 'br', snapshot: null })
    renderApp('/dashboard/123')
    expect(await screen.findByText('Treine sua mira.')).toBeInTheDocument()
    expect(screen.getByText('Player#BR1')).toBeInTheDocument()
  })
})
