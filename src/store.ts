import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type Preferences = { lastRiotId: string; setLastRiotId: (value: string) => void }
export const usePreferences = create<Preferences>()(persist((set) => ({ lastRiotId: '', setLastRiotId: (lastRiotId) => set({ lastRiotId }) }), { name: 'valorsense-preferences' }))
