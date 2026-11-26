import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter } from 'react-router-dom'
import { App } from './App'
import { api, validRiotId } from './api'

vi.mock('./api', async (importOriginal) => {
  const original = await importOriginal<typeof import('./api')>()
  return { ...original, api: { create: vi.fn(), analysis: vi.fn(), player: vi.fn(), lookup: vi.fn(), history: vi.fn() } }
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
  it('exibe o relatório concluído ao acessar a URL diretamente', async () => {
    vi.mocked(api.analysis).mockResolvedValue({ analysis: { id: '123', player_id: 'p1', requested_riot_id: 'Player#BR1', platform: 'pc', status: 'completed', created_at: '', completed_at: null }, report: { summary: 'Treine sua mira.', strengths: [], weaknesses: [], recommendations: [], trainingPlan: [] } })
    vi.mocked(api.player).mockResolvedValue({ id: 'p1', riot_id: 'Player#BR1', platform: 'pc', region: 'br', snapshot: null })
    renderApp('/dashboard/123')
    expect(await screen.findByText('Treine sua mira.')).toBeInTheDocument()
    expect(screen.getByText('Player#BR1')).toBeInTheDocument()
  })
})
