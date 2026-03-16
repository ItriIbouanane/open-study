"use client"

import * as React from "react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Upload,
  Brain,
  Zap,
  BookOpen,
  MessageSquare,
  Highlighter,
  Settings,
  Send,
  ChevronRight,
  RotateCcw,
  Check,
  X,
  FileText,
  Star,
  Trash2,
  Plus,
  Terminal,
  ArrowRight,
  Eye,
  EyeOff,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"

const brutal = {
  hidden: { opacity: 0, y: -8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.15, ease: "easeOut" } },
  exit: { opacity: 0, y: 8, transition: { duration: 0.1, ease: "easeIn" } },
} as const satisfies Record<string, import("framer-motion").TargetAndTransition>

const stagger = {
  visible: { transition: { staggerChildren: 0.04 } },
} as const satisfies Record<string, import("framer-motion").TargetAndTransition>

const BORDER = "3px solid #000000"
const BORDER_THICK = "4px solid #000000"
const ACCENT = "#ff3d00"
const HIGHLIGHT = "#ffee00"
const CARD_BG = "#f5f5f5"

const mockSummary = {
  title: "NEURAL NETWORKS AND DEEP LEARNING",
  pullQuote: "\"The gradient descent algorithm is the backbone of modern machine learning — without it, none of this works.\"",
  sections: [
    { heading: "FOUNDATIONS", body: "Neural networks are computational systems inspired by biological neural networks. They consist of interconnected nodes organized in layers. Each connection has a weight that adjusts during training. The input layer receives raw data, hidden layers process information through weighted sums and activation functions, and the output layer produces the final prediction or classification result." },
    { heading: "BACKPROPAGATION", body: "The backpropagation algorithm computes gradients of the loss function with respect to each weight by applying the chain rule iteratively from the output layer back to the input. This enables efficient gradient computation in networks with millions of parameters. Combined with stochastic gradient descent, it forms the training backbone." },
    { heading: "ARCHITECTURES", body: "Convolutional Neural Networks (CNNs) excel at spatial data through local receptive fields and parameter sharing. Recurrent Neural Networks (RNNs) handle sequential data with temporal dependencies. Transformers use self-attention mechanisms to process sequences in parallel, achieving state-of-the-art results in NLP and beyond." },
  ],
}

const mockFlashcards = [
  { id: 1, front: "What is gradient descent?", back: "An optimization algorithm that iteratively adjusts parameters in the direction of steepest decrease of the loss function.", difficulty: "EASY" },
  { id: 2, front: "Define backpropagation", back: "An algorithm that computes gradients by applying the chain rule backwards through the network layers to update weights.", difficulty: "MEDIUM" },
  { id: 3, front: "What is a convolution operation?", back: "A mathematical operation that slides a kernel over input data, computing element-wise multiplications and sums to extract features.", difficulty: "HARD" },
  { id: 4, front: "Explain the vanishing gradient problem", back: "When gradients become exponentially small during backpropagation through many layers, preventing effective weight updates in early layers.", difficulty: "HARD" },
  { id: 5, front: "What is dropout regularization?", back: "A technique that randomly deactivates a fraction of neurons during training to prevent co-adaptation and reduce overfitting.", difficulty: "MEDIUM" },
  { id: 6, front: "Define an activation function", back: "A non-linear function applied to a neuron's weighted sum to introduce non-linearity, enabling the network to learn complex patterns.", difficulty: "EASY" },
]

const mockQuiz = [
  { id: 1, question: "Which activation function solves the vanishing gradient problem most effectively?", options: ["Sigmoid", "Tanh", "ReLU", "Softmax"], correct: 2, explanation: "ReLU (Rectified Linear Unit) has a constant gradient of 1 for positive inputs, preventing gradient vanishing." },
  { id: 2, question: "What does the 'depth' in deep learning refer to?", options: ["Size of dataset", "Number of hidden layers", "Learning rate value", "Batch size"], correct: 1, explanation: "Deep learning uses networks with multiple hidden layers (depth), enabling hierarchical feature learning." },
  { id: 3, question: "In a CNN, what does pooling achieve?", options: ["Increases resolution", "Reduces spatial dimensions", "Adds more parameters", "Normalizes inputs"], correct: 1, explanation: "Pooling reduces spatial dimensions, decreasing computation and providing translation invariance." },
]

const mockChat = [
  { role: "system" as const, content: "OPENSTUDY_TUTOR_v3 // INITIALIZED" },
  { role: "user" as const, content: "Explain attention mechanisms in transformers." },
  { role: "assistant" as const, content: "ATTENTION MECHANISM:\n\nThe core idea: instead of processing sequentially, compute relevance scores between ALL positions simultaneously.\n\nQ (Query) × K (Key)^T → Attention weights\nWeights × V (Value) → Output\n\nScaled dot-product attention divides by √d_k to prevent softmax saturation. Multi-head attention runs this in parallel across h heads, each learning different relationship patterns.\n\nThis is what makes transformers O(1) in sequential operations vs O(n) for RNNs." },
  { role: "user" as const, content: "Why scale by sqrt(d_k)?" },
  { role: "assistant" as const, content: "WITHOUT SCALING:\n\nFor large d_k, dot products grow large in magnitude → softmax produces extremely peaked distributions → gradients become vanishingly small.\n\nWITH SCALING (÷ √d_k):\n\nKeeps variance of dot products at ~1, regardless of dimension. Softmax operates in its useful gradient range. Training remains stable.\n\nIt's a simple normalization trick with outsized impact." },
]

const mockAnnotations = [
  { id: 1, text: "The transformer architecture eliminates recurrence entirely", note: "Key insight — this is what enabled parallelization", color: HIGHLIGHT, page: 12 },
  { id: 2, text: "Layer normalization is applied before each sub-layer", note: "Pre-norm vs post-norm debate. Pre-norm trains more stably.", color: HIGHLIGHT, page: 15 },
  { id: 3, text: "Positional encodings use sine and cosine functions", note: "Why sinusoidal? Because they allow the model to extrapolate to longer sequences", color: "#c8ff00", page: 8 },
]

export default function OpenStudyV3() {
  const [activeTab, setActiveTab] = useState("summary")
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set())
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({})
  const [quizSubmitted, setQuizSubmitted] = useState(false)
  const [chatInput, setChatInput] = useState("")
  const [chatMessages, setChatMessages] = useState(mockChat)
  const [annotationText, setAnnotationText] = useState("")
  const [annotationNote, setAnnotationNote] = useState("")
  const [annotations, setAnnotations] = useState(mockAnnotations)
  const [showApiKey, setShowApiKey] = useState(false)
  const [temperature, setTemperature] = useState<number | readonly number[]>([70])
  const [responseLength, setResponseLength] = useState<number | readonly number[]>([50])

  const toggleCard = (id: number) => {
    setFlippedCards((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const selectQuizAnswer = (qId: number, optIdx: number) => {
    if (quizSubmitted) return
    setQuizAnswers((prev) => ({ ...prev, [qId]: optIdx }))
  }

  const sendChat = () => {
    if (!chatInput.trim()) return
    setChatMessages((prev) => [
      ...prev,
      { role: "user", content: chatInput },
      { role: "assistant", content: `PROCESSING: "${chatInput.slice(0, 40)}..."\n\n[Response would be generated by the AI model. This is a mock interface demonstrating the brutalist terminal aesthetic.]` },
    ])
    setChatInput("")
  }

  const addAnnotation = () => {
    if (!annotationText.trim()) return
    setAnnotations((prev) => [
      ...prev,
      { id: Date.now(), text: annotationText, note: annotationNote, color: HIGHLIGHT, page: Math.floor(Math.random() * 30) + 1 },
    ])
    setAnnotationText("")
    setAnnotationNote("")
  }

  const quizScore = quizSubmitted
    ? mockQuiz.filter((q) => quizAnswers[q.id] === q.correct).length
    : 0

  const difficultyColor = (d: string) => {
    if (d === "EASY") return "#00c853"
    if (d === "MEDIUM") return ACCENT
    return "#d50000"
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700;800&family=Syne:wght@400;500;600;700;800&display=swap');
      `}</style>

      <div
        className="min-h-screen w-full"
        style={{ background: "#ffffff", fontFamily: "'JetBrains Mono', monospace", color: "#000000" }}
      >
        {/* ========== HEADER ========== */}
        <motion.header
          initial={{ y: -60 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="w-full"
          style={{ borderBottom: BORDER_THICK }}
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-0 md:flex-row">
            {/* Brand block */}
            <div
              className="flex items-center gap-3 px-6 py-4"
              style={{ borderRight: BORDER, minWidth: 280 }}
            >
              <div
                className="flex size-12 items-center justify-center"
                style={{ background: "#000", color: "#fff" }}
              >
                <Brain className="size-7" />
              </div>
              <div>
                <h1
                  className="text-2xl font-extrabold leading-none tracking-tighter md:text-3xl"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  OPENSTUDY
                </h1>
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-50">
                  VERSION 03 // BRUTALIST
                </p>
              </div>
            </div>

            {/* Upload zone */}
            <div className="flex flex-1 items-center px-6 py-4">
              <div
                className="flex w-full cursor-pointer items-center justify-center gap-3 px-4 py-5 transition-colors hover:bg-[#f5f5f5]"
                style={{ border: "3px dashed #000" }}
              >
                <Upload className="size-5" strokeWidth={3} />
                <span className="text-xs font-bold uppercase tracking-widest">
                  DROP FILES HERE — PDF, DOCX, TXT, MD
                </span>
              </div>
            </div>

            {/* Stats block */}
            <div
              className="flex items-center gap-6 px-6 py-4"
              style={{ borderLeft: BORDER }}
            >
              <div className="text-center">
                <div className="text-2xl font-extrabold" style={{ fontFamily: "'Syne', sans-serif" }}>47</div>
                <div className="text-[9px] font-bold uppercase tracking-widest opacity-50">CARDS</div>
              </div>
              <div style={{ width: 3, height: 40, background: "#000" }} />
              <div className="text-center">
                <div className="text-2xl font-extrabold" style={{ fontFamily: "'Syne', sans-serif", color: ACCENT }}>82%</div>
                <div className="text-[9px] font-bold uppercase tracking-widest opacity-50">SCORE</div>
              </div>
            </div>
          </div>
        </motion.header>

        {/* ========== MAIN CONTENT ========== */}
        <div className="mx-auto max-w-7xl">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            {/* Tab navigation */}
            <div style={{ borderBottom: BORDER }}>
              <TabsList
                className="flex h-auto w-full flex-wrap gap-0 rounded-none bg-transparent p-0"
              >
                {[
                  { value: "summary", icon: BookOpen, label: "SUMMARY" },
                  { value: "flashcards", icon: Zap, label: "FLASH CARDS" },
                  { value: "quiz", icon: FileText, label: "QUIZ" },
                  { value: "tutor", icon: MessageSquare, label: "AI TUTOR" },
                  { value: "annotations", icon: Highlighter, label: "ANNOTATIONS" },
                  { value: "settings", icon: Settings, label: "SETTINGS" },
                ].map((tab) => (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className="flex h-auto items-center gap-2 rounded-none px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all data-active:bg-black data-active:text-white md:px-6 md:py-4"
                    style={{
                      borderRight: BORDER,
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    <tab.icon className="size-4" strokeWidth={2.5} />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {/* ===== SUMMARY TAB ===== */}
            <TabsContent value="summary">
              <AnimatePresence mode="wait">
                <motion.div key="summary" variants={brutal} initial="hidden" animate="visible" exit="exit">
                  <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr]">
                    {/* Main column */}
                    <div className="p-6 md:p-8" style={{ borderRight: BORDER }}>
                      <h2
                        className="mb-6 text-3xl font-extrabold uppercase leading-none tracking-tight md:text-5xl"
                        style={{ fontFamily: "'Syne', sans-serif" }}
                      >
                        {mockSummary.title}
                      </h2>
                      <Separator className="mb-6 h-[3px] bg-black" />

                      <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-6">
                        {mockSummary.sections.map((sec, i) => (
                          <motion.div key={i} variants={brutal}>
                            <h3
                              className="mb-2 text-lg font-extrabold uppercase tracking-tight"
                              style={{ fontFamily: "'Syne', sans-serif" }}
                            >
                              <span style={{ background: ACCENT, color: "#fff", padding: "2px 8px", marginRight: 8 }}>
                                {String(i + 1).padStart(2, "0")}
                              </span>
                              {sec.heading}
                            </h3>
                            <p className="text-sm leading-relaxed opacity-80">{sec.body}</p>
                          </motion.div>
                        ))}
                      </motion.div>
                    </div>

                    {/* Sidebar — pull quote */}
                    <div className="flex flex-col">
                      <div className="p-6 md:p-8" style={{ borderBottom: BORDER }}>
                        <div
                          className="p-6"
                          style={{ borderLeft: `6px solid ${ACCENT}`, background: CARD_BG }}
                        >
                          <p
                            className="text-base font-bold italic leading-snug md:text-lg"
                            style={{ fontFamily: "'Syne', sans-serif" }}
                          >
                            {mockSummary.pullQuote}
                          </p>
                        </div>
                      </div>

                      <div className="p-6 md:p-8">
                        <h4 className="mb-4 text-xs font-bold uppercase tracking-widest opacity-50">
                          KEY METRICS
                        </h4>
                        <div className="space-y-4">
                          {[
                            { label: "COMPREHENSION", val: 78 },
                            { label: "COVERAGE", val: 92 },
                            { label: "DIFFICULTY", val: 65 },
                          ].map((m) => (
                            <div key={m.label}>
                              <div className="mb-1 flex justify-between text-[10px] font-bold uppercase tracking-widest">
                                <span>{m.label}</span>
                                <span>{m.val}%</span>
                              </div>
                              <Progress value={m.val} className="[&_[data-slot=progress-track]]:h-2 [&_[data-slot=progress-track]]:rounded-none [&_[data-slot=progress-indicator]]:bg-black [&_[data-slot=progress-indicator]]:rounded-none [&_[data-slot=progress-track]]:bg-[#e0e0e0]" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </TabsContent>

            {/* ===== FLASH CARDS TAB ===== */}
            <TabsContent value="flashcards">
              <AnimatePresence mode="wait">
                <motion.div key="flashcards" variants={brutal} initial="hidden" animate="visible" exit="exit" className="p-6 md:p-8">
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                    <h2
                      className="text-2xl font-extrabold uppercase tracking-tight md:text-3xl"
                      style={{ fontFamily: "'Syne', sans-serif" }}
                    >
                      FLASH CARDS
                    </h2>
                    <div className="flex gap-2">
                      {["EASY", "MEDIUM", "HARD"].map((d) => (
                        <Badge
                          key={d}
                          className="rounded-none border-2 border-black px-3 py-1 text-[10px] font-bold"
                          style={{ background: difficultyColor(d), color: d === "MEDIUM" ? "#fff" : "#fff" }}
                        >
                          {d}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <motion.div variants={stagger} initial="hidden" animate="visible" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {mockFlashcards.map((card) => (
                      <motion.div key={card.id} variants={brutal}>
                        <Card
                          className="cursor-pointer overflow-hidden rounded-none transition-all hover:translate-x-1 hover:-translate-y-1"
                          style={{
                            border: BORDER_THICK,
                            background: flippedCards.has(card.id) ? "#000" : "#fff",
                            color: flippedCards.has(card.id) ? "#fff" : "#000",
                            boxShadow: "6px 6px 0 #000",
                          }}
                          onClick={() => toggleCard(card.id)}
                        >
                          <CardHeader className="pb-0">
                            <div className="flex items-center justify-between">
                              <span
                                className="text-[10px] font-bold uppercase tracking-widest"
                                style={{ color: difficultyColor(card.difficulty) }}
                              >
                                {card.difficulty}
                              </span>
                              <span className="text-[10px] font-bold opacity-40">
                                #{String(card.id).padStart(3, "0")}
                              </span>
                            </div>
                          </CardHeader>
                          <CardContent className="py-6">
                            <AnimatePresence mode="wait">
                              <motion.p
                                key={flippedCards.has(card.id) ? "back" : "front"}
                                initial={{ opacity: 0, rotateX: -10 }}
                                animate={{ opacity: 1, rotateX: 0 }}
                                exit={{ opacity: 0, rotateX: 10 }}
                                transition={{ duration: 0.12 }}
                                className="text-sm font-medium leading-relaxed"
                              >
                                {flippedCards.has(card.id) ? card.back : card.front}
                              </motion.p>
                            </AnimatePresence>
                          </CardContent>
                          <div className="px-4 pb-3">
                            <div
                              className="text-center text-[9px] font-bold uppercase tracking-[0.2em] opacity-40"
                            >
                              {flippedCards.has(card.id) ? "CLICK TO SEE QUESTION" : "CLICK TO REVEAL"}
                            </div>
                          </div>
                        </Card>
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </TabsContent>

            {/* ===== QUIZ TAB ===== */}
            <TabsContent value="quiz">
              <AnimatePresence mode="wait">
                <motion.div key="quiz" variants={brutal} initial="hidden" animate="visible" exit="exit" className="p-6 md:p-8">
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                    <h2
                      className="text-2xl font-extrabold uppercase tracking-tight md:text-3xl"
                      style={{ fontFamily: "'Syne', sans-serif" }}
                    >
                      QUIZ
                    </h2>
                    {quizSubmitted && (
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.15 }}
                        className="flex items-center gap-3"
                      >
                        <span
                          className="px-4 py-2 text-lg font-extrabold"
                          style={{ background: "#000", color: "#fff", fontFamily: "'Syne', sans-serif" }}
                        >
                          {quizScore}/{mockQuiz.length}
                        </span>
                        <Button
                          className="rounded-none border-2 border-black bg-white px-4 py-2 font-bold text-black hover:bg-black hover:text-white"
                          onClick={() => { setQuizSubmitted(false); setQuizAnswers({}) }}
                        >
                          <RotateCcw className="mr-2 size-4" /> RETRY
                        </Button>
                      </motion.div>
                    )}
                  </div>

                  <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-6">
                    {mockQuiz.map((q, qi) => (
                      <motion.div key={q.id} variants={brutal}>
                        <Card
                          className="overflow-hidden rounded-none"
                          style={{ border: BORDER_THICK, background: "#fff" }}
                        >
                          <CardHeader style={{ borderBottom: BORDER }}>
                            <CardTitle className="flex items-start gap-3 text-base font-bold uppercase">
                              <span
                                className="flex size-8 shrink-0 items-center justify-center text-sm font-extrabold"
                                style={{ background: "#000", color: "#fff" }}
                              >
                                {String(qi + 1).padStart(2, "0")}
                              </span>
                              <span className="pt-1">{q.question}</span>
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="grid gap-2 pt-4 sm:grid-cols-2">
                            {q.options.map((opt, oi) => {
                              const selected = quizAnswers[q.id] === oi
                              const isCorrect = quizSubmitted && oi === q.correct
                              const isWrong = quizSubmitted && selected && oi !== q.correct

                              let bg = "#fff"
                              let borderColor = "#000"
                              if (selected && !quizSubmitted) { bg = HIGHLIGHT; borderColor = "#000" }
                              if (isCorrect) { bg = "#00c853"; borderColor = "#00c853" }
                              if (isWrong) { bg = ACCENT; borderColor = ACCENT }

                              return (
                                <button
                                  key={oi}
                                  onClick={() => selectQuizAnswer(q.id, oi)}
                                  className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium transition-all hover:translate-x-1"
                                  style={{
                                    border: `3px solid ${borderColor}`,
                                    background: bg,
                                    color: (isCorrect || isWrong) ? "#fff" : "#000",
                                    cursor: quizSubmitted ? "default" : "pointer",
                                  }}
                                >
                                  <span className="shrink-0 text-xs font-extrabold opacity-50">
                                    {String.fromCharCode(65 + oi)}
                                  </span>
                                  <span>{opt}</span>
                                  {isCorrect && <Check className="ml-auto size-4" strokeWidth={3} />}
                                  {isWrong && <X className="ml-auto size-4" strokeWidth={3} />}
                                </button>
                              )
                            })}
                          </CardContent>
                          {quizSubmitted && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              transition={{ duration: 0.15 }}
                              className="px-4 pb-4"
                            >
                              <div
                                className="mt-2 p-3 text-xs leading-relaxed"
                                style={{ background: CARD_BG, borderLeft: `4px solid ${ACCENT}` }}
                              >
                                <span className="font-bold">EXPLANATION: </span>
                                {q.explanation}
                              </div>
                            </motion.div>
                          )}
                        </Card>
                      </motion.div>
                    ))}
                  </motion.div>

                  {!quizSubmitted && Object.keys(quizAnswers).length > 0 && (
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.15 }}
                      className="mt-6"
                    >
                      <Button
                        className="w-full rounded-none py-6 text-base font-extrabold uppercase tracking-wider"
                        style={{ background: "#000", color: "#fff", border: BORDER_THICK }}
                        onClick={() => setQuizSubmitted(true)}
                      >
                        SUBMIT ANSWERS <ArrowRight className="ml-2 size-5" />
                      </Button>
                    </motion.div>
                  )}
                </motion.div>
              </AnimatePresence>
            </TabsContent>

            {/* ===== AI TUTOR TAB ===== */}
            <TabsContent value="tutor">
              <AnimatePresence mode="wait">
                <motion.div key="tutor" variants={brutal} initial="hidden" animate="visible" exit="exit">
                  <div className="grid grid-cols-1 md:grid-cols-[1fr_300px]">
                    {/* Chat area */}
                    <div className="flex flex-col" style={{ borderRight: BORDER }}>
                      <div
                        className="px-6 py-3 text-[10px] font-bold uppercase tracking-[0.3em]"
                        style={{ borderBottom: BORDER, background: "#000", color: ACCENT }}
                      >
                        <Terminal className="mr-2 inline size-3" />
                        OPENSTUDY_TUTOR // SESSION_ACTIVE
                      </div>

                      <ScrollArea className="h-[400px] md:h-[500px]">
                        <div className="space-y-0">
                          {chatMessages.map((msg, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, x: msg.role === "user" ? 10 : -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.12 }}
                              className="p-4"
                              style={{
                                borderBottom: "1px solid #e0e0e0",
                                background: msg.role === "assistant" ? CARD_BG : msg.role === "system" ? "#000" : "#fff",
                                color: msg.role === "system" ? ACCENT : "#000",
                              }}
                            >
                              <div className="mb-1 text-[9px] font-bold uppercase tracking-[0.2em] opacity-50">
                                {msg.role === "user" ? "YOU" : msg.role === "assistant" ? "TUTOR" : "SYS"}
                              </div>
                              <pre className="whitespace-pre-wrap text-xs leading-relaxed" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                                {msg.content}
                              </pre>
                            </motion.div>
                          ))}
                        </div>
                      </ScrollArea>

                      <div className="flex gap-0" style={{ borderTop: BORDER }}>
                        <Input
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && sendChat()}
                          placeholder="TYPE YOUR QUESTION..."
                          className="h-14 flex-1 rounded-none border-0 px-4 text-xs font-medium uppercase tracking-wider placeholder:opacity-30 focus-visible:ring-0"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        />
                        <Button
                          onClick={sendChat}
                          className="h-14 w-14 rounded-none"
                          style={{ background: "#000", color: "#fff", borderLeft: BORDER }}
                        >
                          <Send className="size-5" />
                        </Button>
                      </div>
                    </div>

                    {/* Sidebar */}
                    <div className="hidden md:block">
                      <div
                        className="p-4 text-[10px] font-bold uppercase tracking-[0.3em] opacity-50"
                        style={{ borderBottom: BORDER }}
                      >
                        CONTEXT
                      </div>
                      <div className="space-y-0">
                        {["Neural Networks Ch.3", "Backpropagation Notes", "Transformer Paper"].map((doc, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-2 px-4 py-3 text-xs font-medium"
                            style={{ borderBottom: "1px solid #e0e0e0" }}
                          >
                            <FileText className="size-3 opacity-40" />
                            <span>{doc}</span>
                          </div>
                        ))}
                      </div>

                      <div
                        className="p-4 text-[10px] font-bold uppercase tracking-[0.3em] opacity-50"
                        style={{ borderBottom: BORDER, borderTop: BORDER }}
                      >
                        SUGGESTED
                      </div>
                      <div className="p-4">
                        {["Explain batch normalization", "Compare Adam vs SGD", "What is transfer learning?"].map((q, i) => (
                          <button
                            key={i}
                            onClick={() => setChatInput(q)}
                            className="mb-2 block w-full p-2 text-left text-[11px] font-medium transition-colors hover:bg-[#f5f5f5]"
                            style={{ border: "2px solid #e0e0e0" }}
                          >
                            <ChevronRight className="mr-1 inline size-3 opacity-40" />
                            {q}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </TabsContent>

            {/* ===== ANNOTATIONS TAB ===== */}
            <TabsContent value="annotations">
              <AnimatePresence mode="wait">
                <motion.div key="annotations" variants={brutal} initial="hidden" animate="visible" exit="exit" className="p-6 md:p-8">
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                    <h2
                      className="text-2xl font-extrabold uppercase tracking-tight md:text-3xl"
                      style={{ fontFamily: "'Syne', sans-serif" }}
                    >
                      ANNOTATIONS
                    </h2>
                    <Badge
                      className="rounded-none border-2 border-black px-3 py-1 text-[10px] font-bold"
                      style={{ background: HIGHLIGHT, color: "#000" }}
                    >
                      {annotations.length} NOTES
                    </Badge>
                  </div>

                  {/* Add annotation form */}
                  <Card
                    className="mb-6 overflow-hidden rounded-none"
                    style={{ border: BORDER_THICK }}
                  >
                    <CardHeader style={{ borderBottom: BORDER, background: HIGHLIGHT }}>
                      <CardTitle className="flex items-center gap-2 text-sm font-extrabold uppercase">
                        <Plus className="size-4" strokeWidth={3} />
                        NEW ANNOTATION
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 pt-4">
                      <div>
                        <Label className="text-[10px] font-bold uppercase tracking-widest">
                          HIGHLIGHTED TEXT
                        </Label>
                        <Textarea
                          value={annotationText}
                          onChange={(e) => setAnnotationText(e.target.value)}
                          placeholder="Paste or type the text you want to annotate..."
                          className="mt-1 min-h-[60px] rounded-none border-2 border-black text-xs"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        />
                      </div>
                      <div>
                        <Label className="text-[10px] font-bold uppercase tracking-widest">
                          YOUR NOTE
                        </Label>
                        <Input
                          value={annotationNote}
                          onChange={(e) => setAnnotationNote(e.target.value)}
                          placeholder="Add your thoughts..."
                          className="mt-1 rounded-none border-2 border-black text-xs"
                        />
                      </div>
                      <Button
                        onClick={addAnnotation}
                        className="w-full rounded-none border-2 border-black bg-black py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-white hover:text-black"
                      >
                        <Highlighter className="mr-2 size-4" /> ADD ANNOTATION
                      </Button>
                    </CardContent>
                  </Card>

                  <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-3">
                    {annotations.map((ann) => (
                      <motion.div key={ann.id} variants={brutal}>
                        <div
                          className="flex gap-0 transition-all hover:translate-x-1"
                          style={{ border: BORDER }}
                        >
                          <div
                            className="flex w-16 shrink-0 flex-col items-center justify-center"
                            style={{ background: "#000", color: "#fff", borderRight: BORDER }}
                          >
                            <span className="text-[9px] font-bold uppercase tracking-wider opacity-50">PG</span>
                            <span className="text-lg font-extrabold" style={{ fontFamily: "'Syne', sans-serif" }}>
                              {ann.page}
                            </span>
                          </div>
                          <div className="flex-1 p-4">
                            <p
                              className="mb-2 inline text-sm font-medium leading-relaxed"
                              style={{ background: ann.color, padding: "2px 0", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}
                            >
                              {ann.text}
                            </p>
                            <p className="mt-2 text-xs italic opacity-60">
                              {ann.note}
                            </p>
                          </div>
                          <button
                            className="flex w-12 shrink-0 items-center justify-center transition-colors hover:bg-[#ff3d00] hover:text-white"
                            style={{ borderLeft: BORDER }}
                            onClick={() => setAnnotations((prev) => prev.filter((a) => a.id !== ann.id))}
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </TabsContent>

            {/* ===== SETTINGS TAB ===== */}
            <TabsContent value="settings">
              <AnimatePresence mode="wait">
                <motion.div key="settings" variants={brutal} initial="hidden" animate="visible" exit="exit">
                  <div className="grid grid-cols-1 md:grid-cols-2">
                    {/* Left column */}
                    <div className="p-6 md:p-8" style={{ borderRight: BORDER }}>
                      <h2
                        className="mb-6 text-2xl font-extrabold uppercase tracking-tight md:text-3xl"
                        style={{ fontFamily: "'Syne', sans-serif" }}
                      >
                        SETTINGS
                      </h2>

                      {/* Provider */}
                      <div className="mb-6">
                        <Label className="mb-2 block text-[10px] font-bold uppercase tracking-widest">
                          AI PROVIDER
                        </Label>
                        <Select defaultValue="openai">
                          <SelectTrigger
                            className="w-full rounded-none border-2 border-black text-xs font-bold uppercase"
                            style={{ height: 44 }}
                          >
                            <SelectValue placeholder="SELECT PROVIDER" />
                          </SelectTrigger>
                          <SelectContent className="rounded-none border-2 border-black">
                            <SelectItem value="openai" className="rounded-none text-xs font-bold uppercase">
                              OPENAI
                            </SelectItem>
                            <SelectItem value="anthropic" className="rounded-none text-xs font-bold uppercase">
                              ANTHROPIC
                            </SelectItem>
                            <SelectItem value="google" className="rounded-none text-xs font-bold uppercase">
                              GOOGLE AI
                            </SelectItem>
                            <SelectItem value="local" className="rounded-none text-xs font-bold uppercase">
                              LOCAL (OLLAMA)
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Model */}
                      <div className="mb-6">
                        <Label className="mb-2 block text-[10px] font-bold uppercase tracking-widest">
                          MODEL
                        </Label>
                        <Select defaultValue="gpt4">
                          <SelectTrigger
                            className="w-full rounded-none border-2 border-black text-xs font-bold uppercase"
                            style={{ height: 44 }}
                          >
                            <SelectValue placeholder="SELECT MODEL" />
                          </SelectTrigger>
                          <SelectContent className="rounded-none border-2 border-black">
                            <SelectItem value="gpt4" className="rounded-none text-xs font-bold uppercase">GPT-4O</SelectItem>
                            <SelectItem value="gpt35" className="rounded-none text-xs font-bold uppercase">GPT-3.5 TURBO</SelectItem>
                            <SelectItem value="claude" className="rounded-none text-xs font-bold uppercase">CLAUDE 3.5 SONNET</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* API Key */}
                      <div className="mb-6">
                        <Label className="mb-2 block text-[10px] font-bold uppercase tracking-widest">
                          API KEY
                        </Label>
                        <div className="flex gap-0">
                          <Input
                            type={showApiKey ? "text" : "password"}
                            defaultValue="sk-proj-xxxxxxxxxxxxxxxxxxxx"
                            className="flex-1 rounded-none border-2 border-r-0 border-black text-xs font-medium"
                            style={{ fontFamily: "'JetBrains Mono', monospace", height: 44 }}
                          />
                          <Button
                            onClick={() => setShowApiKey(!showApiKey)}
                            className="h-11 w-11 rounded-none border-2 border-black bg-white text-black hover:bg-black hover:text-white"
                          >
                            {showApiKey ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                          </Button>
                        </div>
                      </div>

                      <Separator className="my-6 h-[3px] bg-black" />

                      {/* Temperature */}
                      <div className="mb-6">
                        <div className="mb-3 flex justify-between">
                          <Label className="text-[10px] font-bold uppercase tracking-widest">
                            TEMPERATURE
                          </Label>
                          <span className="text-sm font-extrabold" style={{ fontFamily: "'Syne', sans-serif" }}>
                            {((Array.isArray(temperature) ? temperature[0]! : temperature) / 100).toFixed(2)}
                          </span>
                        </div>
                        <Slider
                          value={temperature}
                          onValueChange={setTemperature}
                          min={0}
                          max={100}
                          className="[&_[data-slot=slider-track]]:h-2 [&_[data-slot=slider-track]]:rounded-none [&_[data-slot=slider-range]]:bg-black [&_[data-slot=slider-range]]:rounded-none [&_[data-slot=slider-thumb]]:size-5 [&_[data-slot=slider-thumb]]:rounded-none [&_[data-slot=slider-thumb]]:border-3 [&_[data-slot=slider-thumb]]:border-black"
                        />
                      </div>

                      {/* Response Length */}
                      <div className="mb-6">
                        <div className="mb-3 flex justify-between">
                          <Label className="text-[10px] font-bold uppercase tracking-widest">
                            RESPONSE LENGTH
                          </Label>
                          <span className="text-sm font-extrabold" style={{ fontFamily: "'Syne', sans-serif" }}>
                            {Array.isArray(responseLength) ? responseLength[0] : responseLength}%
                          </span>
                        </div>
                        <Slider
                          value={responseLength}
                          onValueChange={setResponseLength}
                          min={0}
                          max={100}
                          className="[&_[data-slot=slider-track]]:h-2 [&_[data-slot=slider-track]]:rounded-none [&_[data-slot=slider-range]]:bg-[#ff3d00] [&_[data-slot=slider-range]]:rounded-none [&_[data-slot=slider-thumb]]:size-5 [&_[data-slot=slider-thumb]]:rounded-none [&_[data-slot=slider-thumb]]:border-3 [&_[data-slot=slider-thumb]]:border-black"
                        />
                      </div>
                    </div>

                    {/* Right column */}
                    <div className="p-6 md:p-8">
                      <h3
                        className="mb-6 text-lg font-extrabold uppercase tracking-tight"
                        style={{ fontFamily: "'Syne', sans-serif" }}
                      >
                        PERSONALITY
                      </h3>

                      <div className="space-y-5">
                        {[
                          { label: "STRICT MODE", desc: "Tutor gives concise, no-nonsense answers", defaultChecked: true },
                          { label: "SHOW SOURCES", desc: "Include page references in responses", defaultChecked: true },
                          { label: "SOCRATIC METHOD", desc: "Answer questions with guiding questions", defaultChecked: false },
                          { label: "DETAILED EXPLANATIONS", desc: "Provide step-by-step breakdowns", defaultChecked: false },
                          { label: "AUTO-GENERATE CARDS", desc: "Create flashcards from conversations", defaultChecked: true },
                        ].map((setting, i) => (
                          <div
                            key={i}
                            className="flex items-center justify-between p-4"
                            style={{ border: "2px solid #e0e0e0" }}
                          >
                            <div>
                              <p className="text-xs font-bold uppercase tracking-wider">{setting.label}</p>
                              <p className="mt-0.5 text-[10px] opacity-50">{setting.desc}</p>
                            </div>
                            <Switch defaultChecked={setting.defaultChecked} />
                          </div>
                        ))}
                      </div>

                      <Separator className="my-6 h-[3px] bg-black" />

                      {/* Custom prompt */}
                      <div>
                        <Label className="mb-2 block text-[10px] font-bold uppercase tracking-widest">
                          CUSTOM SYSTEM PROMPT
                        </Label>
                        <Textarea
                          defaultValue="You are a rigorous academic tutor. Be precise, cite sources, and challenge assumptions."
                          className="min-h-[120px] rounded-none border-2 border-black text-xs"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        />
                      </div>

                      <Button
                        className="mt-4 w-full rounded-none py-4 text-xs font-extrabold uppercase tracking-wider"
                        style={{ background: "#000", color: "#fff", border: BORDER_THICK }}
                      >
                        SAVE CONFIGURATION
                      </Button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </TabsContent>
          </Tabs>
        </div>

        {/* ========== FOOTER ========== */}
        <footer
          className="mt-0 w-full"
          style={{ borderTop: BORDER_THICK }}
        >
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-4 md:flex-row">
            <div className="flex items-center gap-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-40">
                OPENSTUDY V3.0
              </span>
              <span className="hidden text-[10px] opacity-20 md:inline">|</span>
              <span className="hidden text-[10px] font-bold uppercase tracking-[0.3em] opacity-40 md:inline">
                BRUTALIST EDITION
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="size-2" style={{ background: "#00c853" }} />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-40">
                ALL SYSTEMS NOMINAL
              </span>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
