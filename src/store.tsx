import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { CONFIG, countParams, deserialize, type Config, type Params } from './model/model'
import { TOKENIZER } from './model/tokenizer'
import baseJson from './model/pretrained/base.json'
import chatJson from './model/pretrained/chat.json'

export type ModelId = 'base' | 'chat' | 'yours'

export interface LoadedModel {
  id: ModelId
  name: string
  params: Params
  losses: number[]
}

export const CFG: Config = { ...CONFIG, vocab: TOKENIZER.vocab.length }

interface Pretrained {
  vocab: string[]
  losses: number[]
  params: Record<string, number[][]>
}

function load(id: ModelId, name: string, json: Pretrained): LoadedModel {
  if (json.vocab.join('|') !== TOKENIZER.vocab.join('|'))
    throw new Error('Tokenizer changed: run `npm run pretrain` again.')
  return { id, name, params: deserialize(json.params), losses: json.losses }
}

interface Store {
  models: Partial<Record<ModelId, LoadedModel>>
  setYours: (m: { params: Params; losses: number[] } | null) => void
}

const Ctx = createContext<Store | null>(null)

const BASE = load('base', 'Base model (pre-trained on stories)', baseJson as Pretrained)
// eslint-disable-next-line react-refresh/only-export-components
const CHAT = load('chat', 'Chat model (fine-tuned to answer)', chatJson as Pretrained)

export const PARAM_COUNT = countParams(BASE.params)

export function ModelProvider({ children }: { children: ReactNode }) {
  const [yours, setYoursState] = useState<LoadedModel | null>(null)
  const value = useMemo<Store>(
    () => ({
      models: { base: BASE, chat: CHAT, ...(yours ? { yours } : {}) },
      setYours: (m) => setYoursState(m ? { id: 'yours', name: 'Your model (trained in this tab)', ...m } : null),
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
