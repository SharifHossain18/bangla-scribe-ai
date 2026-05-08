import { useState, useRef, useEffect } from "react"

export function useAudioRecorder(sendAudio: (chunk: Blob) => void) {
  const [isRecording, setIsRecording] = useState(false)
  const mediaRecorder = useRef<MediaRecorder | null>(null)
  const streamRef = useRef<MediaStream | null>(null)

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach(t => t.stop())
    }
  }, [])

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { sampleRate: 16000, channelCount: 1, noiseSuppression: true, echoCancellation: true }
      })
      streamRef.current = stream
      mediaRecorder.current = new MediaRecorder(stream, { mimeType: "audio/webm" })

      mediaRecorder.current.ondataavailable = (e) => {
        if (e.data.size > 0) sendAudio(e.data)
      }

      mediaRecorder.current.start(100)
      setIsRecording(true)
    } catch (err) {
      console.error("Error accessing microphone:", err)
    }
  }

  const stopRecording = () => {
    mediaRecorder.current?.stop()
    streamRef.current?.getTracks().forEach(t => t.stop())
    setIsRecording(false)
  }

  return { isRecording, startRecording, stopRecording }
}
