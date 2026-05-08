import { useEffect, useRef, useState } from "react"
import { useAuthStore } from "@/lib/stores/authStore"

export function useWebSocket(meetingId: string) {
  const [messages, setMessages] = useState<any[]>([])
  const ws = useRef<WebSocket | null>(null)
  const token = useAuthStore(s => s.token)

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
    ws.current = new WebSocket(`${apiUrl.replace("http", "ws")}/ws/stt/${meetingId}`)

    ws.current.onmessage = (e) => {
      const data = JSON.parse(e.data)
      setMessages(prev => [...prev, data])
    }

    return () => ws.current?.close()
  }, [meetingId, token])

  const sendAudio = (chunk: Blob) => {
    chunk.arrayBuffer().then(buf => ws.current?.send(buf))
  }

  return { messages, sendAudio, ws: ws.current }
}
