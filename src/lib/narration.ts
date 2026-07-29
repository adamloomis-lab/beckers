// TS wrapper around shared/narrationDom.mjs so the player can import cleanly
// (Vite resolves the relative .mjs; TS gets a typed signature).
// @ts-expect-error - .mjs has no declarations; runtime path resolves via Vite.
import { collectSections as _collect } from '../../shared/narrationDom.mjs'

export type NarrationSection = {
  index: number
  title: string
  text: string
  element: Element
}

export function collectSections(opts?: { forGeneration?: boolean }): NarrationSection[] {
  return _collect(opts) as NarrationSection[]
}
