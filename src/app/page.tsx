"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Upload,
  BookOpen,
  Brain,
  MessageSquare,
  Settings,
  FileText,
  Sparkles,
  Send,
  RotateCcw,
  Check,
  X,
  Network,
  GraduationCap,
  Layers,
  Lightbulb,
  Star,
  Clock,
  Zap,
  Bot,
  User,
  PanelLeftClose,
  PanelLeft,
  Timer,
  Play,
  Pause,
  SkipForward,
  BarChart3,
  Target,
  TrendingUp,
  Heart,
  Coffee,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"

const C = {
  bg: "#0a0a0a",
  card: "#141414",
  cardHover: "#1a1816",
  gold: "#c9a84c",
  goldMuted: "#c9a84c33",
  cream: "#e8dcc8",
  text: "#f5f0e8",
  muted: "#3a3530",
  mutedText: "#8a8078",
  border: "#2a2520",
  green: "#4ade80",
  red: "#f87171",
}

const mockSummary = {
  title: "Chapter 7: The Architecture of Neural Networks",
  subtitle: "Deep Learning Foundations — Third Edition",
  sections: [
    {
      heading: "Perceptrons & Multi-Layer Networks",
      body: "The perceptron, first introduced by Frank Rosenblatt in 1958, represents the simplest form of a neural network. A single perceptron computes a weighted sum of its inputs and applies an activation function to produce an output. While limited in its capacity—famously unable to solve the XOR problem—the perceptron laid the groundwork for multi-layer architectures that would revolutionize the field decades later.",
    },
    {
      heading: "Backpropagation & Gradient Descent",
      body: "Backpropagation, formalized by Rumelhart, Hinton, and Williams in 1986, enabled efficient training of multi-layer networks by computing gradients layer by layer from output to input. Combined with stochastic gradient descent, this algorithm remains the cornerstone of modern deep learning, though enhanced by techniques such as Adam optimization, learning rate scheduling, and gradient clipping.",
    },
    {
      heading: "Activation Functions & Non-Linearity",
      body: "The choice of activation function fundamentally shapes a network's capacity. ReLU and its variants (Leaky ReLU, GELU) have largely supplanted sigmoid and tanh in hidden layers due to their favorable gradient properties. The softmax function remains standard for multi-class classification outputs, providing a probabilistic interpretation of network predictions.",
    },
  ],
}

const mockFlashCards = [
  { id: 1, front: "What is backpropagation?", back: "An algorithm for computing gradients of the loss function with respect to network weights, propagating error signals from output to input layers using the chain rule of calculus.", tag: "Core Concept" },
  { id: 2, front: "Define the vanishing gradient problem", back: "A phenomenon where gradients become exponentially small as they propagate through many layers, effectively preventing early layers from learning. Common with sigmoid/tanh activations.", tag: "Challenges" },
  { id: 3, front: "What is the ReLU activation function?", back: "Rectified Linear Unit: f(x) = max(0, x). Computationally efficient and mitigates vanishing gradients, though susceptible to 'dying ReLU' where neurons permanently output zero.", tag: "Functions" },
  { id: 4, front: "Explain dropout regularization", back: "A technique where randomly selected neurons are ignored during training with probability p, forcing the network to learn redundant representations and reducing overfitting.", tag: "Regularization" },
  { id: 5, front: "What is batch normalization?", back: "A method that normalizes layer inputs across mini-batches, stabilizing and accelerating training by reducing internal covariate shift. Applied between linear transformation and activation.", tag: "Optimization" },
  { id: 6, front: "Describe the universal approximation theorem", back: "States that a feedforward network with a single hidden layer containing a finite number of neurons can approximate any continuous function on compact subsets of Rⁿ, given sufficient width.", tag: "Theory" },
]

const mockQuiz = [
  { id: 1, question: "Which of the following best describes the primary advantage of ReLU over sigmoid activation?", options: ["ReLU produces bounded outputs between 0 and 1", "ReLU mitigates the vanishing gradient problem", "ReLU is differentiable everywhere", "ReLU requires fewer parameters"], correct: 1, emoji: "⚡" },
  { id: 2, question: "Backpropagation computes gradients using which mathematical principle?", options: ["Bayes' theorem", "The chain rule of calculus", "Lagrange multipliers", "Taylor series expansion"], correct: 1, emoji: "🧠" },
  { id: 3, question: "What is the purpose of dropout during training?", options: ["Increase the learning rate adaptively", "Reduce computational cost per epoch", "Prevent overfitting by randomly disabling neurons", "Normalize batch statistics"], correct: 2, emoji: "🎯" },
]

const mockChat = [
  { role: "assistant" as const, content: "Hey! 👋 Welcome to your study session. I've analyzed Chapter 7 on Neural Network Architecture. What would you like to explore? I can explain concepts, quiz you, or draw connections to other topics." },
  { role: "user" as const, content: "Can you explain why the vanishing gradient problem matters in practice?" },
  { role: "assistant" as const, content: "Great question! The vanishing gradient problem is one of the most important challenges in deep learning.\n\nWhen you stack many layers with saturating activations like sigmoid, the gradients during backpropagation get multiplied together — and since sigmoid derivatives are always less than 0.25, these products shrink exponentially.\n\nIn practice, this means early layers learn *agonizingly slowly* or not at all. The network behaves as if only the last few layers are being trained.\n\nThis insight directly motivated two major innovations: **ReLU activations** (gradient is 0 or 1) and **residual connections** (gradient shortcuts across layers). Pretty cool, right? 🔥" },
]

const mindMapNodes = [
  { id: "root", label: "Neural Networks", x: 50, y: 50 },
  { id: "n1", label: "Perceptrons", x: 20, y: 25 },
  { id: "n2", label: "Backpropagation", x: 80, y: 20 },
  { id: "n3", label: "Activation Fns", x: 20, y: 75 },
  { id: "n4", label: "Regularization", x: 80, y: 80 },
  { id: "n5", label: "Optimization", x: 50, y: 15 },
  { id: "n6", label: "Architecture", x: 50, y: 85 },
]

const mindMapEdges = [
  ["root", "n1"], ["root", "n2"], ["root", "n3"],
  ["root", "n4"], ["root", "n5"], ["root", "n6"],
  ["n2", "n5"], ["n3", "n4"],
]

const analyticsData = {
  weeklyStudy: [65, 42, 78, 55, 90, 72, 85],
  days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  topicMastery: [
    { topic: "Neural Networks", mastery: 87 },
    { topic: "Transformers", mastery: 72 },
    { topic: "Optimization", mastery: 65 },
    { topic: "Regularization", mastery: 91 },
  ],
}

const navItems = [
  { value: "summary", label: "Summary", icon: FileText },
  { value: "flashcards", label: "Flash Cards", icon: Layers },
  { value: "quiz", label: "Quiz", icon: GraduationCap },
  { value: "tutor", label: "AI Tutor", icon: MessageSquare },
  { value: "mindmap", label: "Mind Map", icon: Network },
  { value: "timer", label: "Study Timer", icon: Timer },
  { value: "analytics", label: "Analytics", icon: BarChart3 },
  { value: "settings", label: "Settings", icon: Settings },
]

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
}

const stagger = {
  animate: { transition: { staggerChildren: 0.08 } },
}

export default function OpenStudyPage() {
  const [activeTab, setActiveTab] = useState("summary")
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set())
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({})
  const [chatInput, setChatInput] = useState("")
  const [quizSubmitted, setQuizSubmitted] = useState(false)
  const [timerRunning, setTimerRunning] = useState(false)
  const [timerSeconds, setTimerSeconds] = useState(25 * 60)
  const [isBreak, setIsBreak] = useState(false)
  const [pomodoroCount, setPomodoroCount] = useState(0)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (timerRunning && timerSeconds > 0) {
      interval = setInterval(() => setTimerSeconds((s) => s - 1), 1000)
    } else if (timerSeconds === 0) {
      setTimerRunning(false)
      if (!isBreak) {
        setPomodoroCount((c) => c + 1)
        setIsBreak(true)
        setTimerSeconds(5 * 60)
      } else {
        setIsBreak(false)
        setTimerSeconds(25 * 60)
      }
    }
    return () => clearInterval(interval)
  }, [timerRunning, timerSeconds, isBreak])

  const toggleCard = (id: number) => {
    setFlippedCards((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const selectAnswer = (qId: number, optIdx: number) => {
    if (!quizSubmitted) setSelectedAnswers((prev) => ({ ...prev, [qId]: optIdx }))
  }

  const quizScore = quizSubmitted
    ? mockQuiz.filter((q) => selectedAnswers[q.id] === q.correct).length
    : 0

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60)
    const secs = s % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const timerProgress = isBreak
    ? ((5 * 60 - timerSeconds) / (5 * 60)) * 100
    : ((25 * 60 - timerSeconds) / (25 * 60)) * 100

  const maxBar = Math.max(...analyticsData.weeklyStudy)

  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;500;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');`}</style>

      <div
        className="flex min-h-screen w-full"
        style={{ background: C.bg, color: C.text, fontFamily: "'DM Sans', sans-serif" }}
      >
        {/* ── Sidebar ── */}
        <AnimatePresence mode="wait">
          {sidebarOpen && (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 260, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col overflow-hidden border-r"
              style={{ background: `linear-gradient(180deg, ${C.card} 0%, ${C.bg} 100%)`, borderColor: C.border }}
            >
              <div className="flex items-center gap-3 px-6 pt-8 pb-6">
                <div className="flex size-9 items-center justify-center rounded-lg" style={{ background: C.goldMuted }}>
                  <BookOpen className="size-5" style={{ color: C.gold }} />
                </div>
                <div>
                  <h1 className="text-lg font-semibold tracking-wide" style={{ fontFamily: "'Bricolage Grotesque', sans-serif", color: C.text }}>
                    OpenStudy
                  </h1>
                  <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: C.mutedText }}>
                    Your study companion
                  </p>
                </div>
              </div>

              <div className="mx-4 mb-6 h-px" style={{ background: `linear-gradient(90deg, ${C.gold}00, ${C.gold}66, ${C.gold}00)` }} />

              <nav className="flex flex-1 flex-col gap-1 px-3">
                {navItems.map((item) => {
                  const isActive = activeTab === item.value
                  return (
                    <button
                      key={item.value}
                      onClick={() => setActiveTab(item.value)}
                      className="group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-all"
                      style={{ color: isActive ? C.gold : C.mutedText, background: isActive ? C.goldMuted : "transparent" }}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="sidebar-indicator"
                          className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full"
                          style={{ background: C.gold }}
                          transition={{ type: "spring", stiffness: 350, damping: 30 }}
                        />
                      )}
                      <item.icon className="size-4" />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  )
                })}
              </nav>

              <div className="px-4 pb-6">
                <div className="rounded-lg p-4" style={{ background: C.goldMuted, border: `1px solid ${C.gold}22` }}>
                  <div className="mb-2 flex items-center gap-2">
                    <Heart className="size-4" style={{ color: C.gold }} />
                    <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: C.gold }}>
                      Keep Going!
                    </span>
                  </div>
                  <Progress value={68} className="mb-2" />
                  <p className="text-xs" style={{ color: C.mutedText }}>
                    68% mastered — you&apos;re doing amazing! ✨
                  </p>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* ── Main ── */}
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Header */}
          <header
            className="flex items-center justify-between border-b px-6 py-4"
            style={{ borderColor: C.border, background: `linear-gradient(180deg, ${C.card}ee 0%, ${C.bg}ee 100%)`, backdropFilter: "blur(12px)" }}
          >
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)} className="shrink-0" style={{ color: C.mutedText }}>
                {sidebarOpen ? <PanelLeftClose className="size-4" /> : <PanelLeft className="size-4" />}
              </Button>
              <div>
                <h2 className="text-xl font-semibold" style={{ fontFamily: "'Bricolage Grotesque', sans-serif", color: C.text }}>
                  {navItems.find((n) => n.value === activeTab)?.label}
                </h2>
                <p className="text-xs" style={{ color: C.mutedText }}>
                  Neural Network Architecture — Chapter 7
                </p>
              </div>
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed px-5 py-2.5 transition-colors"
              style={{ borderColor: C.muted, background: `${C.card}88` }}
            >
              <Upload className="size-4" style={{ color: C.gold }} />
              <div>
                <p className="text-xs font-medium" style={{ color: C.cream }}>Drop PDF, PPTX, or DOCX</p>
                <p className="text-[10px]" style={{ color: C.mutedText }}>or click to browse files</p>
              </div>
            </motion.div>
          </header>

          {/* Content */}
          <ScrollArea className="flex-1">
            <div className="mx-auto max-w-5xl px-8 py-8">
              <AnimatePresence mode="wait">
                {activeTab === "summary" && <motion.div key="summary" {...fadeUp}><SummaryTab /></motion.div>}
                {activeTab === "flashcards" && <motion.div key="flashcards" {...fadeUp}><FlashCardsTab flippedCards={flippedCards} toggleCard={toggleCard} /></motion.div>}
                {activeTab === "quiz" && <motion.div key="quiz" {...fadeUp}><QuizTab selectedAnswers={selectedAnswers} selectAnswer={selectAnswer} quizSubmitted={quizSubmitted} setQuizSubmitted={setQuizSubmitted} quizScore={quizScore} /></motion.div>}
                {activeTab === "tutor" && <motion.div key="tutor" {...fadeUp}><TutorTab chatInput={chatInput} setChatInput={setChatInput} /></motion.div>}
                {activeTab === "mindmap" && <motion.div key="mindmap" {...fadeUp}><MindMapTab /></motion.div>}
                {activeTab === "timer" && <motion.div key="timer" {...fadeUp}><TimerTab timerRunning={timerRunning} setTimerRunning={setTimerRunning} timerSeconds={timerSeconds} setTimerSeconds={setTimerSeconds} isBreak={isBreak} setIsBreak={setIsBreak} pomodoroCount={pomodoroCount} timerProgress={timerProgress} formatTime={formatTime} /></motion.div>}
                {activeTab === "analytics" && <motion.div key="analytics" {...fadeUp}><AnalyticsTab maxBar={maxBar} /></motion.div>}
                {activeTab === "settings" && <motion.div key="settings" {...fadeUp}><SettingsTab /></motion.div>}
              </AnimatePresence>
            </div>
          </ScrollArea>
        </div>
      </div>
    </>
  )
}

/* ═══════════════════════ Summary ═══════════════════════ */

function SummaryTab() {
  return (
    <motion.div variants={stagger} initial="initial" animate="animate">
      <div className="mb-10">
        <motion.div variants={fadeUp} className="mb-2 flex items-center gap-3">
          <Badge className="text-[10px] uppercase tracking-widest" style={{ background: C.goldMuted, color: C.gold, border: "none" }}>Chapter Summary</Badge>
          <div className="flex items-center gap-1.5">
            <Clock className="size-3" style={{ color: C.mutedText }} />
            <span className="text-[11px]" style={{ color: C.mutedText }}>12 min read</span>
          </div>
        </motion.div>
        <motion.h2 variants={fadeUp} className="mb-3 text-3xl font-bold leading-tight tracking-tight" style={{ fontFamily: "'Bricolage Grotesque', sans-serif", color: C.text }}>
          {mockSummary.title}
        </motion.h2>
        <motion.p variants={fadeUp} className="text-base italic" style={{ color: C.mutedText }}>
          {mockSummary.subtitle}
        </motion.p>
      </div>

      <div className="mb-10 h-px" style={{ background: `linear-gradient(90deg, ${C.gold}00, ${C.gold}44, ${C.gold}00)` }} />

      <div className="space-y-10">
        {mockSummary.sections.map((section, i) => (
          <motion.div key={i} variants={fadeUp}>
            <div className="mb-4 flex items-baseline gap-4">
              <span className="text-4xl font-light tabular-nums" style={{ fontFamily: "'Bricolage Grotesque', sans-serif", color: C.gold, opacity: 0.4 }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-xl font-semibold" style={{ fontFamily: "'Bricolage Grotesque', sans-serif", color: C.cream }}>
                {section.heading}
              </h3>
            </div>
            <p className="leading-relaxed" style={{ color: C.mutedText, fontSize: "1.05rem", lineHeight: 1.85, maxWidth: "65ch" }}>
              {section.body}
            </p>
            {i < mockSummary.sections.length - 1 && <div className="mt-10 h-px" style={{ background: C.border }} />}
          </motion.div>
        ))}
      </div>

      <motion.div variants={fadeUp} className="mt-12 flex items-center gap-3">
        <Lightbulb className="size-4" style={{ color: C.gold }} />
        <p className="text-sm italic" style={{ color: C.mutedText }}>
          Key insight: Modern architectures combine these foundational elements with residual connections and attention mechanisms to achieve state-of-the-art performance.
        </p>
      </motion.div>
    </motion.div>
  )
}

/* ═══════════════════════ Flash Cards ═══════════════════════ */

function FlashCardsTab({ flippedCards, toggleCard }: { flippedCards: Set<number>; toggleCard: (id: number) => void }) {
  return (
    <motion.div variants={stagger} initial="initial" animate="animate">
      <motion.div variants={fadeUp} className="mb-8 flex items-center justify-between">
        <div>
          <h3 className="mb-1 text-2xl font-bold" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>Flash Cards</h3>
          <p className="text-sm" style={{ color: C.mutedText }}>Click a card to reveal the answer — you got this! 💪</p>
        </div>
        <Badge className="text-xs" style={{ background: C.goldMuted, color: C.gold, border: "none" }}>
          {flippedCards.size} / {mockFlashCards.length} reviewed
        </Badge>
      </motion.div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {mockFlashCards.map((card) => {
          const isFlipped = flippedCards.has(card.id)
          return (
            <motion.div
              key={card.id}
              variants={fadeUp}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.98 }}
              onClick={() => toggleCard(card.id)}
              className="group cursor-pointer"
              style={{ perspective: "1000px" }}
            >
              <div
                className="relative min-h-[220px] rounded-xl border p-6 transition-all duration-300"
                style={{
                  background: isFlipped ? `linear-gradient(135deg, ${C.card} 0%, #1a1610 100%)` : C.card,
                  borderColor: isFlipped ? `${C.gold}44` : C.border,
                  boxShadow: isFlipped ? `0 0 30px ${C.gold}11` : "none",
                }}
              >
                <div className="mb-4 flex items-center justify-between">
                  <Badge className="text-[10px]" style={{ background: `${C.gold}15`, color: C.gold, border: `1px solid ${C.gold}33` }}>
                    {card.tag}
                  </Badge>
                  <RotateCcw className="size-3.5 transition-transform duration-300" style={{ color: C.mutedText, transform: isFlipped ? "rotate(180deg)" : "rotate(0deg)" }} />
                </div>

                <AnimatePresence mode="wait">
                  {!isFlipped ? (
                    <motion.div key="front" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                      <p className="text-base font-semibold leading-snug" style={{ fontFamily: "'Bricolage Grotesque', sans-serif", color: C.cream }}>{card.front}</p>
                      <p className="mt-4 text-[11px] uppercase tracking-wider" style={{ color: C.mutedText }}>Tap to reveal →</p>
                    </motion.div>
                  ) : (
                    <motion.div key="back" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                      <p className="text-sm leading-relaxed" style={{ color: C.cream, lineHeight: 1.75 }}>{card.back}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}

/* ═══════════════════════ Quiz ═══════════════════════ */

function QuizTab({ selectedAnswers, selectAnswer, quizSubmitted, setQuizSubmitted, quizScore }: {
  selectedAnswers: Record<number, number>; selectAnswer: (qId: number, optIdx: number) => void
  quizSubmitted: boolean; setQuizSubmitted: (v: boolean) => void; quizScore: number
}) {
  return (
    <motion.div variants={stagger} initial="initial" animate="animate">
      <motion.div variants={fadeUp} className="mb-8 flex items-center justify-between">
        <div>
          <h3 className="mb-1 text-2xl font-bold" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>Knowledge Check</h3>
          <p className="text-sm" style={{ color: C.mutedText }}>Let&apos;s see what you&apos;ve learned — no pressure! 😊</p>
        </div>
        {quizSubmitted && (
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex items-center gap-3 rounded-xl px-5 py-3" style={{ background: C.goldMuted, border: `1px solid ${C.gold}33` }}>
            <Star className="size-5" style={{ color: C.gold }} />
            <div>
              <p className="text-lg font-bold" style={{ color: C.gold }}>{quizScore} / {mockQuiz.length}</p>
              <p className="text-[10px] uppercase tracking-wider" style={{ color: C.mutedText }}>
                {quizScore === mockQuiz.length ? "Perfect! 🎉" : "Keep it up! 💪"}
              </p>
            </div>
          </motion.div>
        )}
      </motion.div>

      <div className="space-y-8">
        {mockQuiz.map((q, qIdx) => (
          <motion.div key={q.id} variants={fadeUp}>
            <Card className="overflow-hidden border-0" style={{ background: C.card, boxShadow: `0 1px 0 ${C.border}` }}>
              <CardHeader>
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 text-xl">{q.emoji}</span>
                  <CardTitle className="text-base font-medium leading-snug" style={{ fontFamily: "'Bricolage Grotesque', sans-serif", color: C.cream }}>
                    {q.question}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2.5 pl-11">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = selectedAnswers[q.id] === optIdx
                    const isCorrect = q.correct === optIdx
                    const showResult = quizSubmitted

                    let borderColor = C.border
                    let bg = "transparent"
                    if (showResult && isCorrect) { borderColor = C.green; bg = `${C.green}15` }
                    else if (showResult && isSelected && !isCorrect) { borderColor = C.red; bg = `${C.red}15` }
                    else if (isSelected) { borderColor = C.gold; bg = C.goldMuted }

                    return (
                      <motion.button
                        key={optIdx}
                        whileHover={!quizSubmitted ? { x: 4 } : {}}
                        whileTap={!quizSubmitted ? { scale: 0.98 } : {}}
                        onClick={() => selectAnswer(q.id, optIdx)}
                        className="flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-all"
                        style={{ borderColor, background: bg, color: C.cream }}
                      >
                        <span className="flex size-5 shrink-0 items-center justify-center rounded-full border text-[10px]" style={{ borderColor: isSelected ? C.gold : C.muted, color: isSelected ? C.gold : C.mutedText }}>
                          {showResult && isCorrect ? <Check className="size-3 text-green-400" /> : showResult && isSelected && !isCorrect ? <X className="size-3 text-red-400" /> : String.fromCharCode(65 + optIdx)}
                        </span>
                        {opt}
                      </motion.button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div variants={fadeUp} className="mt-8 flex justify-end">
        {!quizSubmitted ? (
          <Button onClick={() => setQuizSubmitted(true)} className="gap-2 px-6" style={{ background: C.gold, color: C.bg }} disabled={Object.keys(selectedAnswers).length < mockQuiz.length}>
            <Zap className="size-4" /> Submit Answers
          </Button>
        ) : (
          <Button onClick={() => setQuizSubmitted(false)} variant="outline" className="gap-2" style={{ borderColor: C.muted, color: C.cream }}>
            <RotateCcw className="size-4" /> Try Again
          </Button>
        )}
      </motion.div>
    </motion.div>
  )
}

/* ═══════════════════════ AI Tutor ═══════════════════════ */

function TutorTab({ chatInput, setChatInput }: { chatInput: string; setChatInput: (v: string) => void }) {
  return (
    <div className="flex h-[calc(100vh-180px)] flex-col">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-xl" style={{ background: C.goldMuted }}>
          <Brain className="size-5" style={{ color: C.gold }} />
        </div>
        <div>
          <h3 className="text-xl font-bold" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>AI Tutor</h3>
          <p className="text-xs" style={{ color: C.mutedText }}>Your friendly study companion — ask anything! 🤗</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto rounded-xl border p-6" style={{ borderColor: C.border, background: `${C.card}88` }}>
        <div className="space-y-6">
          {mockChat.map((msg, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15, duration: 0.4 }} className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg" style={{ background: msg.role === "assistant" ? C.goldMuted : `${C.cream}15` }}>
                {msg.role === "assistant" ? <Bot className="size-4" style={{ color: C.gold }} /> : <User className="size-4" style={{ color: C.cream }} />}
              </div>
              <div className={`max-w-[75%] rounded-xl px-5 py-4 ${msg.role === "user" ? "text-right" : ""}`} style={{ background: msg.role === "assistant" ? C.card : `${C.gold}12`, border: `1px solid ${msg.role === "assistant" ? C.border : C.gold + "33"}` }}>
                <p className="whitespace-pre-line text-sm leading-relaxed" style={{ color: C.cream, lineHeight: 1.8 }}>{msg.content}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex gap-3">
        <div className="relative flex-1">
          <Input value={chatInput} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChatInput(e.target.value)} placeholder="Ask about any concept..." className="h-11 rounded-xl border pr-12 text-sm" style={{ background: C.card, borderColor: C.border, color: C.cream }} />
          <Button size="icon" className="absolute right-1.5 top-1/2 size-8 -translate-y-1/2 rounded-lg" style={{ background: C.gold, color: C.bg }}>
            <Send className="size-4" />
          </Button>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {["Explain like I'm 5", "Give me an analogy", "Quiz me on this", "Summarize key points"].map((s) => (
          <button key={s} onClick={() => setChatInput(s)} className="rounded-lg border px-3 py-1.5 text-xs transition-colors hover:border-amber-700/40" style={{ borderColor: C.border, color: C.mutedText }}>
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}

/* ═══════════════════════ Mind Map ═══════════════════════ */

function MindMapTab() {
  return (
    <motion.div variants={stagger} initial="initial" animate="animate">
      <motion.div variants={fadeUp} className="mb-8">
        <h3 className="mb-1 text-2xl font-bold" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>Concept Map</h3>
        <p className="text-sm" style={{ color: C.mutedText }}>See how everything connects — pretty neat, right? 🧩</p>
      </motion.div>

      <motion.div variants={fadeUp} className="relative overflow-hidden rounded-2xl border" style={{ borderColor: C.border, background: `radial-gradient(ellipse at center, ${C.card} 0%, ${C.bg} 70%)`, height: 500 }}>
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: `linear-gradient(${C.gold} 1px, transparent 1px), linear-gradient(90deg, ${C.gold} 1px, transparent 1px)`, backgroundSize: "40px 40px" }} />

        <svg className="absolute inset-0 size-full">
          {mindMapEdges.map(([from, to], i) => {
            const fromNode = mindMapNodes.find((n) => n.id === from)
            const toNode = mindMapNodes.find((n) => n.id === to)
            if (!fromNode || !toNode) return null
            return <motion.line key={i} initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 0.3 }} transition={{ delay: 0.5 + i * 0.1, duration: 0.6 }} x1={`${fromNode.x}%`} y1={`${fromNode.y}%`} x2={`${toNode.x}%`} y2={`${toNode.y}%`} stroke={C.gold} strokeWidth="1" />
          })}
        </svg>

        {mindMapNodes.map((node, i) => {
          const isRoot = node.id === "root"
          return (
            <motion.div
              key={node.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 + i * 0.08, type: "spring", stiffness: 260, damping: 20 }}
              whileHover={{ scale: 1.12, zIndex: 10 }}
              className="absolute flex -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-xl border px-4 py-2.5 text-center"
              style={{
                left: `${node.x}%`, top: `${node.y}%`,
                background: isRoot ? `linear-gradient(135deg, ${C.gold}33, ${C.gold}11)` : C.card,
                borderColor: isRoot ? `${C.gold}66` : C.border,
                boxShadow: isRoot ? `0 0 40px ${C.gold}22` : `0 2px 8px ${C.bg}88`,
              }}
            >
              <span className="text-xs font-semibold whitespace-nowrap" style={{ fontFamily: "'Bricolage Grotesque', sans-serif", color: isRoot ? C.gold : C.cream, fontSize: isRoot ? "0.875rem" : "0.75rem" }}>
                {node.label}
              </span>
            </motion.div>
          )
        })}
      </motion.div>

      <motion.div variants={fadeUp} className="mt-6 grid grid-cols-3 gap-4">
        {[
          { label: "Concepts", value: "7", icon: Brain },
          { label: "Connections", value: "8", icon: Network },
          { label: "Depth", value: "2 levels", icon: Layers },
        ].map((stat) => (
          <div key={stat.label} className="flex items-center gap-3 rounded-xl border p-4" style={{ borderColor: C.border, background: C.card }}>
            <stat.icon className="size-4" style={{ color: C.gold }} />
            <div>
              <p className="text-lg font-bold" style={{ color: C.cream }}>{stat.value}</p>
              <p className="text-[11px] uppercase tracking-wider" style={{ color: C.mutedText }}>{stat.label}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </motion.div>
  )
}

/* ═══════════════════════ Study Timer (from V2) ═══════════════════════ */

function TimerTab({ timerRunning, setTimerRunning, timerSeconds, setTimerSeconds, isBreak, setIsBreak, pomodoroCount, timerProgress, formatTime }: {
  timerRunning: boolean; setTimerRunning: (v: boolean) => void
  timerSeconds: number; setTimerSeconds: (v: number | ((s: number) => number)) => void
  isBreak: boolean; setIsBreak: (v: boolean) => void
  pomodoroCount: number; timerProgress: number; formatTime: (s: number) => string
}) {
  return (
    <motion.div variants={stagger} initial="initial" animate="animate">
      <motion.div variants={fadeUp} className="mb-8 text-center">
        <h3 className="mb-1 text-2xl font-bold" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
          {isBreak ? "Break Time!" : "Focus Mode"}
        </h3>
        <p className="text-sm" style={{ color: C.mutedText }}>
          {isBreak ? "Take a rest, you earned it! ☕" : "Stay focused, you got this! 📚"}
        </p>
      </motion.div>

      <motion.div variants={fadeUp} className="flex justify-center mb-8">
        <div className="relative w-56 h-56">
          <svg className="w-56 h-56" viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="90" fill="none" stroke={`${C.gold}15`} strokeWidth="6" />
            <circle
              cx="100" cy="100" r="90" fill="none"
              stroke={isBreak ? C.green : C.gold}
              strokeWidth="6" strokeLinecap="round"
              style={{
                strokeDasharray: 565,
                strokeDashoffset: 565 - (565 * timerProgress) / 100,
                transform: "rotate(-90deg)",
                transformOrigin: "center",
                transition: "stroke-dashoffset 1s linear",
              }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold tabular-nums" style={{ fontFamily: "'Bricolage Grotesque', sans-serif", color: C.text }}>
              {formatTime(timerSeconds)}
            </span>
            <span className="text-xs font-medium mt-1" style={{ color: C.mutedText }}>
              {isBreak ? "break" : "focus"}
            </span>
          </div>
        </div>
      </motion.div>

      <motion.div variants={fadeUp} className="flex justify-center gap-3 mb-8">
        <Button
          onClick={() => setTimerRunning(!timerRunning)}
          className="gap-2 px-6 rounded-lg"
          style={{ background: timerRunning ? `${C.red}cc` : C.gold, color: C.bg }}
        >
          {timerRunning ? <Pause className="size-4" /> : <Play className="size-4" />}
          {timerRunning ? "Pause" : "Start"}
        </Button>
        <Button
          variant="outline"
          className="gap-2 rounded-lg"
          style={{ borderColor: C.muted, color: C.cream }}
          onClick={() => { setTimerRunning(false); setTimerSeconds(isBreak ? 5 * 60 : 25 * 60) }}
        >
          <RotateCcw className="size-4" /> Reset
        </Button>
        <Button
          variant="outline"
          className="gap-2 rounded-lg"
          style={{ borderColor: C.muted, color: C.cream }}
          onClick={() => { setTimerRunning(false); setIsBreak(!isBreak); setTimerSeconds(!isBreak ? 5 * 60 : 25 * 60) }}
        >
          <SkipForward className="size-4" /> Skip
        </Button>
      </motion.div>

      <motion.div variants={fadeUp} className="flex justify-center gap-4 mb-4">
        {[1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.15 }}
            className="flex size-10 items-center justify-center rounded-full text-sm font-bold"
            style={{
              background: i <= pomodoroCount ? C.gold : C.goldMuted,
              color: i <= pomodoroCount ? C.bg : C.mutedText,
            }}
          >
            {i <= pomodoroCount ? <Check className="size-4" /> : i}
          </motion.div>
        ))}
      </motion.div>
      <p className="text-center text-xs" style={{ color: C.mutedText }}>
        {pomodoroCount}/4 pomodoros completed — {pomodoroCount >= 4 ? "time for a long break! 🎉" : `${4 - pomodoroCount} to go!`}
      </p>
    </motion.div>
  )
}

/* ═══════════════════════ Analytics (from V4) ═══════════════════════ */

function AnalyticsTab({ maxBar }: { maxBar: number }) {
  return (
    <motion.div variants={stagger} initial="initial" animate="animate">
      <motion.div variants={fadeUp} className="mb-8">
        <h3 className="mb-1 text-2xl font-bold" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>Analytics</h3>
        <p className="text-sm" style={{ color: C.mutedText }}>Look at all that progress — you should be proud! 🌟</p>
      </motion.div>

      {/* Stats row */}
      <div className="grid gap-4 sm:grid-cols-4 mb-6">
        {[
          { icon: Clock, label: "Study Time", value: "12.5h", sub: "This week" },
          { icon: Target, label: "Accuracy", value: "84%", sub: "Quiz avg" },
          { icon: Zap, label: "Streak", value: "7 days", sub: "Current 🔥" },
          { icon: Star, label: "Cards Mastered", value: "28", sub: "Of 36" },
        ].map((stat) => (
          <motion.div key={stat.label} variants={fadeUp}>
            <div className="flex items-center gap-3 rounded-xl border p-4" style={{ borderColor: C.border, background: C.card }}>
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg" style={{ background: C.goldMuted }}>
                <stat.icon className="size-4" style={{ color: C.gold }} />
              </div>
              <div>
                <p className="text-lg font-semibold" style={{ fontFamily: "'Bricolage Grotesque', sans-serif", color: C.cream }}>{stat.value}</p>
                <p className="text-[11px]" style={{ color: C.mutedText }}>{stat.sub}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 mb-6">
        {/* Weekly bar chart */}
        <motion.div variants={fadeUp}>
          <Card className="border-0" style={{ background: C.card, boxShadow: `0 1px 0 ${C.border}` }}>
            <CardHeader>
              <CardTitle className="text-sm font-semibold" style={{ fontFamily: "'Bricolage Grotesque', sans-serif", color: C.cream }}>Weekly Activity</CardTitle>
              <CardDescription style={{ color: C.mutedText }}>Minutes studied per day</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between gap-2" style={{ height: "140px" }}>
                {analyticsData.weeklyStudy.map((val, i) => (
                  <div key={i} className="flex flex-1 flex-col items-center gap-2">
                    <motion.div
                      className="w-full rounded-md"
                      style={{ background: `linear-gradient(to top, ${C.gold}, ${C.gold}88)` }}
                      initial={{ height: 0 }}
                      animate={{ height: `${(val / maxBar) * 110}px` }}
                      transition={{ duration: 0.7, delay: i * 0.08, ease: "easeOut" }}
                    />
                    <span className="text-[10px] font-medium" style={{ color: C.mutedText }}>{analyticsData.days[i]}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Topic mastery */}
        <motion.div variants={fadeUp}>
          <Card className="border-0" style={{ background: C.card, boxShadow: `0 1px 0 ${C.border}` }}>
            <CardHeader>
              <CardTitle className="text-sm font-semibold" style={{ fontFamily: "'Bricolage Grotesque', sans-serif", color: C.cream }}>Topic Mastery</CardTitle>
              <CardDescription style={{ color: C.mutedText }}>Comprehension by subject area</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center py-4">
                <div className="relative">
                  <svg width="120" height="120" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="48" fill="none" stroke={`${C.gold}15`} strokeWidth="8" />
                    <motion.circle
                      cx="60" cy="60" r="48" fill="none"
                      stroke={C.gold} strokeWidth="8" strokeLinecap="round"
                      strokeDasharray={2 * Math.PI * 48}
                      initial={{ strokeDashoffset: 2 * Math.PI * 48 }}
                      animate={{ strokeDashoffset: 2 * Math.PI * 48 * (1 - 0.79) }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      transform="rotate(-90 60 60)"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-semibold" style={{ fontFamily: "'Bricolage Grotesque', sans-serif", color: C.cream }}>79%</span>
                    <span className="text-[10px]" style={{ color: C.mutedText }}>Overall</span>
                  </div>
                </div>
              </div>
              <div className="mt-2 space-y-3">
                {analyticsData.topicMastery.map((t) => (
                  <div key={t.topic} className="flex items-center gap-3">
                    <span className="w-28 shrink-0 truncate text-xs font-medium" style={{ color: C.cream }}>{t.topic}</span>
                    <div className="flex-1">
                      <div className="h-1.5 overflow-hidden rounded-full" style={{ background: `${C.gold}15` }}>
                        <motion.div className="h-full rounded-full" style={{ background: C.gold }} initial={{ width: 0 }} animate={{ width: `${t.mastery}%` }} transition={{ duration: 0.8, ease: "easeOut" }} />
                      </div>
                    </div>
                    <span className="w-8 text-right text-[11px] font-medium tabular-nums" style={{ color: C.mutedText }}>{t.mastery}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Trend line */}
      <motion.div variants={fadeUp}>
        <Card className="border-0" style={{ background: C.card, boxShadow: `0 1px 0 ${C.border}` }}>
          <CardHeader>
            <div className="flex items-center gap-2">
              <TrendingUp className="size-4" style={{ color: C.gold }} />
              <CardTitle className="text-sm font-semibold" style={{ fontFamily: "'Bricolage Grotesque', sans-serif", color: C.cream }}>Progress Trend</CardTitle>
            </div>
            <CardDescription style={{ color: C.mutedText }}>You&apos;re on an upward trajectory — keep it up! 📈</CardDescription>
          </CardHeader>
          <CardContent>
            <svg viewBox="0 0 600 80" className="w-full" style={{ height: "80px" }}>
              <defs>
                <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={C.gold} stopOpacity="0.2" />
                  <stop offset="100%" stopColor={C.gold} stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 70 Q50 60 100 55 T200 40 T300 35 T400 25 T500 20 T600 10" fill="none" stroke={C.gold} strokeWidth="2" strokeLinecap="round" />
              <path d="M0 70 Q50 60 100 55 T200 40 T300 35 T400 25 T500 20 T600 10 V80 H0 Z" fill="url(#trendFill)" />
            </svg>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}

/* ═══════════════════════ Settings ═══════════════════════ */

function SettingsTab() {
  const [toneValue, setToneValue] = useState([50])

  return (
    <motion.div variants={stagger} initial="initial" animate="animate">
      <motion.div variants={fadeUp} className="mb-8">
        <h3 className="mb-1 text-2xl font-bold" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>Settings</h3>
        <p className="text-sm" style={{ color: C.mutedText }}>Make OpenStudy work exactly how you like it ⚙️</p>
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-2">
        <motion.div variants={fadeUp}>
          <Card className="border-0" style={{ background: C.card, boxShadow: `0 1px 0 ${C.border}` }}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex size-8 items-center justify-center rounded-lg" style={{ background: C.goldMuted }}>
                  <Zap className="size-4" style={{ color: C.gold }} />
                </div>
                <div>
                  <CardTitle style={{ fontFamily: "'Bricolage Grotesque', sans-serif", color: C.cream }}>AI Provider</CardTitle>
                  <CardDescription style={{ color: C.mutedText }}>Select your preferred AI backend</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-5">
                <div className="space-y-2">
                  <Label style={{ color: C.cream }}>Provider</Label>
                  <Select defaultValue="openai">
                    <SelectTrigger className="w-full" style={{ background: C.bg, borderColor: C.border, color: C.cream }}>
                      <SelectValue placeholder="Select provider" />
                    </SelectTrigger>
                    <SelectContent style={{ background: C.card, borderColor: C.border }}>
                      <SelectItem value="openai">OpenAI (GPT-4o)</SelectItem>
                      <SelectItem value="anthropic">Anthropic (Claude)</SelectItem>
                      <SelectItem value="google">Google (Gemini)</SelectItem>
                      <SelectItem value="local">Local (Ollama)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label style={{ color: C.cream }}>API Key</Label>
                  <Input type="password" placeholder="sk-••••••••••••••••" className="h-10" style={{ background: C.bg, borderColor: C.border, color: C.cream }} />
                  <p className="text-[11px]" style={{ color: C.mutedText }}>Your key is stored locally and never sent to our servers 🔒</p>
                </div>
                <Separator style={{ background: C.border }} />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: C.cream }}>Stream responses</p>
                    <p className="text-xs" style={{ color: C.mutedText }}>Show AI responses as they generate</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={fadeUp}>
          <Card className="border-0" style={{ background: C.card, boxShadow: `0 1px 0 ${C.border}` }}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex size-8 items-center justify-center rounded-lg" style={{ background: C.goldMuted }}>
                  <Brain className="size-4" style={{ color: C.gold }} />
                </div>
                <div>
                  <CardTitle style={{ fontFamily: "'Bricolage Grotesque', sans-serif", color: C.cream }}>Tutor Personality</CardTitle>
                  <CardDescription style={{ color: C.mutedText }}>Customize how the AI tutor talks to you</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label style={{ color: C.cream }}>Tone</Label>
                    <span className="text-xs" style={{ color: C.gold }}>
                      {toneValue[0]! < 33 ? "Casual & Friendly 😊" : toneValue[0]! < 66 ? "Balanced" : "Formal & Academic 🎓"}
                    </span>
                  </div>
                  <Slider value={toneValue} onValueChange={(val) => setToneValue(Array.isArray(val) ? [...val] : [val])} max={100} />
                  <div className="flex justify-between text-[10px]" style={{ color: C.mutedText }}>
                    <span>Casual</span>
                    <span>Academic</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label style={{ color: C.cream }}>Teaching Style</Label>
                  <Select defaultValue="socratic">
                    <SelectTrigger className="w-full" style={{ background: C.bg, borderColor: C.border, color: C.cream }}>
                      <SelectValue placeholder="Select style" />
                    </SelectTrigger>
                    <SelectContent style={{ background: C.card, borderColor: C.border }}>
                      <SelectItem value="socratic">Socratic (Questions)</SelectItem>
                      <SelectItem value="explanatory">Explanatory (Direct)</SelectItem>
                      <SelectItem value="analogy">Analogy-Based</SelectItem>
                      <SelectItem value="visual">Visual & Diagrammatic</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Separator style={{ background: C.border }} />
                <div className="space-y-2">
                  <Label style={{ color: C.cream }}>Custom Instructions</Label>
                  <Textarea placeholder="e.g. I'm a visual learner studying for my ML final exam. Focus on intuition over math..." className="min-h-[100px]" style={{ background: C.bg, borderColor: C.border, color: C.cream }} />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: C.cream }}>Include encouragement</p>
                    <p className="text-xs" style={{ color: C.mutedText }}>Add motivational feedback in responses 💪</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div variants={fadeUp} className="mt-8 flex justify-end gap-3">
        <Button variant="outline" style={{ borderColor: C.muted, color: C.cream }}>Reset to Defaults</Button>
        <Button style={{ background: C.gold, color: C.bg }} className="gap-2">
          <Sparkles className="size-4" /> Save Settings
        </Button>
      </motion.div>
    </motion.div>
  )
}
