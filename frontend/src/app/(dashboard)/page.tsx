"use client"
import { motion } from "framer-motion"
import Link from "next/link"
import { Mic, BarChart3, FileText } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Ready to record?</p>
        </motion.div>

        {/* Quick Record Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glassmorphism rounded-2xl p-8 text-center"
        >
          <Link href="/live">
            <button className="px-8 py-4 bg-primary text-primary-foreground rounded-xl font-medium text-lg flex items-center gap-3 mx-auto hover:bg-primary/90 transition-colors">
              <Mic className="w-6 h-6" />
              Start New Recording
            </button>
          </Link>
          <p className="mt-4 text-muted-foreground">Click to start a new বাংলা transcription</p>
        </motion.div>

        {/* Recent Meetings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glassmorphism rounded-2xl p-6"
        >
          <h2 className="text-xl font-semibold mb-4">Recent Meetings</h2>
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-center justify-between p-4 bg-card/50 rounded-lg border border-border">
                <div className="flex items-center gap-4">
                  <FileText className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-medium">Meeting {i}</p>
                    <p className="text-sm text-muted-foreground">2 hours ago</p>
                  </div>
                </div>
                <span className="text-sm text-muted-foreground">12:34</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
