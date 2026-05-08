import { create } from "zustand"

interface Segment {
  speaker: string
  start: number
  end: number
  text: string
  is_final: boolean
}

interface LiveTranscriptState {
  segments: Segment[]
  addSegment: (seg: Segment) => void
  clear: () => void
}

export const useLiveTranscriptStore = create<LiveTranscriptState>((set) => ({
  segments: [],
  addSegment: (seg) => set((state) => ({ segments: [...state.segments, seg] })),
  clear: () => set({ segments: [] }),
}))
