import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { CONFIG, countParams, deserialize, type Config, type Params } from './model/model'
import { TOKENIZER } from './model/tokenizer'
import baseJson from './model/pretrained/base.json'
import chatJson from './model/pretrained/chat.json'

export type ModelId = 'base' | 'chat' | 'yours'

// Display names live in the i18n dictionary (`t.store[id]`).
export interface LoadedModel {
  id: ModelId
  params: Params
  losses: number[]
}

export const CFG: Config = { ...CONFIG, vocab: TOKENIZER.vocab.length }

interface Pretrained {
  vocab: string[]
  losses: number[]
  params: Record<string, number[][]>
}

function load(id: ModelId, json: Pretrained): LoadedModel {
  if (json.vocab.join('|') !== TOKENIZER.vocab.join('|'))
    throw new Error('Tokenizer changed: run `npm run pretrain` again.')
  return { id, params: deserialize(json.params), losses: json.losses }
}

interface Store {
  models: Partial<Record<ModelId, LoadedModel>>
  setYours: (m: { params: Params; losses: number[] } | null) => void
}

const Ctx = createContext<Store | null>(null)

const BASE = load('base', baseJson as Pretrained)
// eslint-disable-next-line react-refresh/only-export-components
const CHAT = load('chat', chatJson as Pretrained)

export const PARAM_COUNT = countParams(BASE.params)

export function ModelProvider({ children }: { children: ReactNode }) {
  const [yours, setYoursState] = useState<LoadedModel | null>(null)
  const value = useMemo<Store>(
    () => ({
      models: { base: BASE, chat: CHAT, ...(yours ? { yours } : {}) },
      setYours: (m) => setYoursState(m ? { id: 'yours', ...m } : null),
    }),
    [yours],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useModels() {
  const s = useContext(Ctx)
  if (!s) throw new Error('useModels outside ModelProvider')
  return s
}
