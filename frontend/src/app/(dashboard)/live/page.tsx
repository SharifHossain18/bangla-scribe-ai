"use client"
import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Mic, MicOff, Clock, Sparkles, Save, Trash2, ArrowLeft } from "lucide-react"
import { useWebSocket } from "@/hooks/useWebSocket"
import { useAudioRecorder } from "@/hooks/useAudioRecorder"
import Link from "next/link"

const MEETING_ID = "meeting_" + Math.random().toString(36).substr(2, 9)

export default function LiveRecordingPage() {
  const { messages, sendAudio } = useWebSocket(MEETING_ID)
  const { isRecording, startRecording, stopRecording } = useAudioRecorder(sendAudio)
  const [transcript, setTranscript] = useState<any[]>([])
  const [timer, setTimer] = useState(0)
  const transcriptRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const newSegments = messages.filter(m => m.type === "transcript")
    if (newSegments.length) {
      setTranscript(prev => [...prev, ...newSegments])
    }
  }, [messages])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isRecording) {
      interval = setInterval(() => setTimer(prev => prev + 1), 1000)
    }
    return () => clearInterval(interval)
  }, [isRecording])

  useEffect(() => {
    if (transcriptRef.current) {
      transcriptRef.current.scrollTop = transcriptRef.current.scrollHeight
    }
  }, [transcript])

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, "0")
    const s = (secs % 60).toString().padStart(2, "0")
    return `${m}:${s}`
  }

  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col">
      {/* Top Nav */}
      <div className="flex justify-between items-center mb-8">
        <Link href="/dashboard" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span>Dashboard</span>
        </Link>
        <div className="flex items-center gap-3 px-4 py-2 glass-premium rounded-full border border-primary/20">
          <div className={`w-2 h-2 rounded-full ${isRecording ? 'bg-red-500 animate-pulse' : 'bg-muted'}`} />
          <span className="font-mono text-sm font-bold tracking-wider">{formatTime(timer)}</span>
        </div>
      </div>

      <div className="flex-1 max-w-5xl mx-auto w-full grid grid-cols-1 gap-6 lg:grid-cols-4">
        {/* Main Transcript Card */}
        <div className="lg:col-span-3 flex flex-col glass-premium rounded-3xl overflow-hidden relative border border-white/5">
          <div className="p-6 border-bottom border-white/5 flex justify-between items-center bg-white/5">
            <h1 className="text-xl font-semibold flex items-center gap-2">
              <Mic className="w-5 h-5 text-primary" />
              Live Transcription
            </h1>
            <div className="flex gap-2">
              <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-muted-foreground">
                <Save className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div 
            ref={transcriptRef}
            className="flex-1 p-8 overflow-y-auto space-y-6 font-bengali text-lg leading-relaxed scroll-smooth"
          >
            <AnimatePresence mode="popLayout">
              {transcript.length === 0 && !isRecording && (
                <div className="h-full flex flex-col items-center justify-center text-muted-foreground gap-4">
                  <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                    <Mic className="w-8 h-8 opacity-20" />
                  </div>
                  <p className="font-sans text-sm">Ready to listen... Tap the mic to start.</p>
                </div>
              )}
              
              {transcript.map((seg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  className="group flex gap-6 p-4 rounded-2xl hover:bg-white/5 transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-blue-500/20 flex items-center justify-center text-primary font-bold text-xs shrink-0 border border-primary/10">
                    S1
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-sans">Speaker 1</span>
                      <span className="text-[10px] text-muted-foreground/50 font-mono">
                        {Math.floor(seg.start / 60)}:{Math.floor(seg.start % 60).toString().padStart(2, "0")}
                      </span>
                    </div>
                    <p className="text-foreground/90 font-medium">{seg.text}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {isRecording && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-6 p-4"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                  <div className="w-2 h-2 rounded-full bg-primary animate-ping" />
                </div>
                <div className="space-y-2 py-2 w-full">
                   <div className="h-2 w-1/2 bg-white/5 rounded-full animate-pulse" />
                   <div className="h-2 w-1/4 bg-white/5 rounded-full animate-pulse" />
                </div>
              </motion.div>
            )}
          </div>

          {/* Footer Control Area */}
          <div className="p-8 bg-gradient-to-t from-black/40 to-transparent">
             {/* Waveform Visualizer */}
             <div className="h-16 flex items-center justify-center gap-1.5 mb-8">
                {Array.from({ length: 32 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="waveform-bar"
                    animate={isRecording ? {
                      height: [
                        12 + Math.random() * 10, 
                        24 + Math.random() * 40, 
                        12 + Math.random() * 10
                      ],
                    } : { height: 12, opacity: 0.3 }}
                    transition={{ 
                      duration: 0.4 + Math.random() * 0.4, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                ))}
             </div>

             <div className="flex justify-center items-center gap-8">
                <button className="p-4 rounded-full bg-white/5 hover:bg-white/10 transition-all text-muted-foreground">
                   <Trash2 className="w-6 h-6" />
                </button>

                <motion.button
                  onClick={isRecording ? stopRecording : startRecording}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative w-24 h-24 rounded-full flex items-center justify-center group transition-all duration-500 ${
                    isRecording 
                      ? "bg-red-500 shadow-[0_0_50px_rgba(239,68,68,0.4)]" 
                      : "bg-primary shadow-[0_0_50px_rgba(59,130,246,0.4)]"
                  }`}
                >
                  <div className="absolute inset-0 rounded-full border-4 border-white/20 scale-110 group-hover:scale-125 transition-transform duration-500 opacity-20" />
                  {isRecording ? (
                    <MicOff className="w-10 h-10 text-white" />
                  ) : (
                    <Mic className="w-10 h-10 text-white" />
                  )}
                </motion.button>

                <button className="p-4 rounded-full bg-white/5 hover:bg-white/10 transition-all text-muted-foreground group">
                   <Sparkles className="w-6 h-6 group-hover:text-primary transition-colors" />
                </button>
             </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
           <div className="glass-premium p-6 rounded-3xl space-y-4">
              <h3 className="font-semibold flex items-center gap-2">
                 <Sparkles className="w-4 h-4 text-primary" />
                 AI Insights
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                 Start recording to generate real-time summaries and key action items.
              </p>
           </div>

           <div className="glass-premium p-6 rounded-3xl space-y-4">
              <h3 className="font-semibold flex items-center gap-2">
                 <Save className="w-4 h-4 text-primary" />
                 Session Details
              </h3>
              <div className="space-y-3">
                 <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Language</span>
                    <span className="text-foreground font-medium">Bengali (বাংলা)</span>
                 </div>
                 <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Model</span>
                    <span className="text-foreground font-medium">Whisper Large-v3</span>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  )
}
