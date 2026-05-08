"use client"
import { motion } from "framer-motion"
import Link from "next/link"
import { Mic, Sparkles, FileText, Globe, Zap, ShieldCheck } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Navbar */}
      <nav className="container mx-auto px-6 py-6 flex justify-between items-center relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
             <Mic className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
            BanglaScribe<span className="text-primary">AI</span>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <Link href="#features" className="hover:text-primary transition-colors">Features</Link>
          <Link href="#pricing" className="hover:text-primary transition-colors">Pricing</Link>
          <div className="flex gap-4">
            <Link href="/login" className="px-6 py-2.5 rounded-full glass-premium border border-white/10 hover:bg-white/10 transition-all">Login</Link>
            <Link href="/register" className="px-6 py-2.5 bg-primary text-white rounded-full shadow-lg shadow-primary/25 hover:opacity-90 transition-all">Start Free</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-6 pt-20 pb-32 relative">
        {/* Background Blur Orbs */}
        <div className="absolute top-0 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-0 -right-20 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] -z-10" />

        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-premium border border-primary/20 text-xs font-semibold text-primary tracking-wide uppercase"
          >
            <Sparkles className="w-3 h-3" />
            The Future of Bangla Voice
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-bold leading-[1.1] tracking-tight"
          >
            Perfect <span className="text-primary">Bangla</span> <br /> 
            Speech to Text.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-light"
          >
            Real-time বাংলা transcription with 99% accuracy. Perfect for meetings, courtrooms, and content creators. Powered by industry-leading AI models.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col md:flex-row justify-center gap-4 pt-4"
          >
            <Link href="/register" className="px-10 py-4 bg-primary text-white rounded-2xl font-semibold shadow-xl shadow-primary/30 hover:scale-105 transition-all flex items-center justify-center gap-2">
              Start Transcribing Free
              <Zap className="w-5 h-5 fill-current" />
            </Link>
            <Link href="#demo" className="px-10 py-4 glass-premium rounded-2xl font-semibold border border-white/10 hover:bg-white/10 transition-all flex items-center justify-center gap-2">
              Watch Demo
            </Link>
          </motion.div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-32 relative z-10">
          {[
            { 
              icon: Mic, 
              title: "Real-time Live", 
              desc: "Zero-latency transcription for live meetings and events.",
              color: "from-blue-500 to-cyan-500"
            },
            { 
              icon: Sparkles, 
              title: "AI Summarizer", 
              desc: "Get instant bullet points and action items from any recording.",
              color: "from-purple-500 to-pink-500"
            },
            { 
              icon: ShieldCheck, 
              title: "Secure & Private", 
              desc: "Enterprise-grade encryption for all your sensitive conversations.",
              color: "from-green-500 to-emerald-500"
            },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.1 }}
              className="glass-premium p-8 rounded-[2rem] border border-white/5 relative overflow-hidden group"
            >
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity blur-2xl`} />
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:border-primary/50 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-white/5 py-12 border-y border-white/5">
        <div className="container mx-auto px-6 text-center">
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-8">Trusted by 5,000+ Bengali Professionals</p>
          <div className="flex flex-wrap justify-center gap-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
             <div className="text-2xl font-black italic">TECH HUB</div>
             <div className="text-2xl font-black italic">GLOBAL MEDIA</div>
             <div className="text-2xl font-black italic">DATA PULSE</div>
             <div className="text-2xl font-black italic">CLOUD NET</div>
          </div>
        </div>
      </section>
    </div>
  )
}
