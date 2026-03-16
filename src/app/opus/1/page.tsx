"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Upload,
  BookOpen,
  Brain,
  MessageSquare,
  Settings,
  FileText,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Send,
  RotateCcw,
  Check,
  X,
  Circle,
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
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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

const COLORS = {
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
  {
    id: 1,
    front: "What is backpropagation?",
    back: "An algorithm for computing gradients of the loss function with respect to network weights, propagating error signals from output to input layers using the chain rule of calculus.",
    tag: "Core Concept",
  },
  {
    id: 2,
    front: "Define the vanishing gradient problem",
    back: "A phenomenon where gradients become exponentially small as they propagate through many layers, effectively preventing early layers from learning. Common with sigmoid/tanh activations.",
    tag: "Challenges",
  },
  {
    id: 3,
    front: "What is the ReLU activation function?",
    back: "Rectified Linear Unit: f(x) = max(0, x). Computationally efficient and mitigates vanishing gradients, though susceptible to 'dying ReLU' where neurons permanently output zero.",
    tag: "Functions",
  },
  {
    id: 4,
    front: "Explain dropout regularization",
    back: "A technique where randomly selected neurons are ignored during training with probability p, forcing the network to learn redundant representations and reducing overfitting.",
    tag: "Regularization",
  },
  {
    id: 5,
    front: "What is batch normalization?",
    back: "A method that normalizes layer inputs across mini-batches, stabilizing and accelerating training by reducing internal covariate shift. Applied between linear transformation and activation.",
    tag: "Optimization",
  },
  {
    id: 6,
    front: "Describe the universal approximation theorem",
    back: "States that a feedforward network with a single hidden layer containing a finite number of neurons can approximate any continuous function on compact subsets of Rⁿ, given sufficient width.",
    tag: "Theory",
  },
]

const mockQuiz = [
  {
    id: 1,
    question:
      "Which of the following best describes the primary advantage of ReLU over sigmoid activation?",
    options: [
      "ReLU produces bounded outputs between 0 and 1",
      "ReLU mitigates the vanishing gradient problem",
      "ReLU is differentiable everywhere",
      "ReLU requires fewer parameters",
    ],
    correct: 1,
  },
  {
    id: 2,
    question: "Backpropagation computes gradients using which mathematical principle?",
    options: [
      "Bayes' theorem",
      "The chain rule of calculus",
      "Lagrange multipliers",
      "Taylor series expansion",
    ],
    correct: 1,
  },
  {
    id: 3,
    question: "What is the purpose of dropout during training?",
    options: [
      "Increase the learning rate adaptively",
      "Reduce computational cost per epoch",
      "Prevent overfitting by randomly disabling neurons",
      "Normalize batch statistics",
    ],
    correct: 2,
  },
]

const mockChat = [
  {
    role: "assistant" as const,
    content:
      "Welcome to your study session. I've analyzed Chapter 7 on Neural Network Architecture. What would you like to explore? I can explain concepts in depth, quiz you, or draw connections to other topics.",
  },
  {
    role: "user" as const,
    content:
      "Can you explain why the vanishing gradient problem matters in practice?",
  },
  {
    role: "assistant" as const,
    content:
      "Excellent question. The vanishing gradient problem is one of the most consequential challenges in deep learning. When you stack many layers with saturating activation functions like sigmoid, the gradients computed during backpropagation get multiplied together—and since sigmoid derivatives are always less than 0.25, these products shrink exponentially.\n\nIn practice, this means early layers in a deep network learn *agonizingly slowly* or not at all. The network behaves as though only the last few layers are being trained, severely limiting its representational power.\n\nThis insight directly motivated two major innovations: **ReLU activations** (whose gradient is either 0 or 1, avoiding the shrinking problem) and **residual connections** (which provide gradient shortcuts across layers).",
  },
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
  ["root", "n1"],
  ["root", "n2"],
  ["root", "n3"],
  ["root", "n4"],
  ["root", "n5"],
  ["root", "n6"],
  ["n2", "n5"],
  ["n3", "n4"],
]

const navItems = [
  { value: "summary", label: "Summary", icon: FileText },
  { value: "flashcards", label: "Flash Cards", icon: Layers },
  { value: "quiz", label: "Quiz", icon: GraduationCap },
  { value: "tutor", label: "AI Tutor", icon: MessageSquare },
  { value: "mindmap", label: "Mind Map", icon: Network },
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

export default function OpusV1Page() {
  const [activeTab, setActiveTab] = useState("summary")
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set())
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({})
  const [chatInput, setChatInput] = useState("")
  const [quizSubmitted, setQuizSubmitted] = useState(false)

  const toggleCard = (id: number) => {
    setFlippedCards((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const selectAnswer = (qId: number, optIdx: number) => {
    if (!quizSubmitted) {
      setSelectedAnswers((prev) => ({ ...prev, [qId]: optIdx }))
    }
  }

  const quizScore = quizSubmitted
    ? mockQuiz.filter((q) => selectedAnswers[q.id] === q.correct).length
    : 0

  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Source+Serif+4:wght@300;400;500;600&display=swap');`}</style>

      <div
        className="flex min-h-screen w-full"
        style={{
          background: COLORS.bg,
          color: COLORS.text,
          fontFamily: "'Source Serif 4', Georgia, serif",
        }}
      >
        {/* Sidebar */}
        <AnimatePresence mode="wait">
          {sidebarOpen && (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 260, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col overflow-hidden border-r"
              style={{
                background: `linear-gradient(180deg, ${COLORS.card} 0%, ${COLORS.bg} 100%)`,
                borderColor: COLORS.border,
              }}
            >
              <div className="flex items-center gap-3 px-6 pt-8 pb-6">
                <div
                  className="flex size-9 items-center justify-center rounded-lg"
                  style={{ background: COLORS.goldMuted }}
                >
                  <BookOpen className="size-5" style={{ color: COLORS.gold }} />
                </div>
                <div>
                  <h1
                    className="text-lg font-semibold tracking-wide"
                    style={{ fontFamily: "'Playfair Display', serif", color: COLORS.text }}
                  >
                    OpenStudy
                  </h1>
                  <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: COLORS.mutedText }}>
                    Noir Scholar
                  </p>
                </div>
              </div>

              <div
                className="mx-4 mb-6 h-px"
                style={{
                  background: `linear-gradient(90deg, ${COLORS.gold}00, ${COLORS.gold}66, ${COLORS.gold}00)`,
                }}
              />

              <nav className="flex flex-1 flex-col gap-1 px-3">
                {navItems.map((item) => {
                  const isActive = activeTab === item.value
                  return (
                    <button
                      key={item.value}
                      onClick={() => setActiveTab(item.value)}
                      className="group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-all"
                      style={{
                        color: isActive ? COLORS.gold : COLORS.mutedText,
                        background: isActive ? COLORS.goldMuted : "transparent",
                      }}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="sidebar-indicator"
                          className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full"
                          style={{ background: COLORS.gold }}
                          transition={{ type: "spring", stiffness: 350, damping: 30 }}
                        />
                      )}
                      <item.icon className="size-4" />
                      <span
                        className="font-medium"
                        style={{ fontFamily: "'Source Serif 4', serif" }}
                      >
                        {item.label}
                      </span>
                    </button>
                  )
                })}
              </nav>

              <div className="px-4 pb-6">
                <div
                  className="rounded-lg p-4"
                  style={{ background: COLORS.goldMuted, border: `1px solid ${COLORS.gold}22` }}
                >
                  <div className="mb-2 flex items-center gap-2">
                    <Sparkles className="size-4" style={{ color: COLORS.gold }} />
                    <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: COLORS.gold }}>
                      Study Progress
                    </span>
                  </div>
                  <Progress value={68} className="mb-2" />
                  <p className="text-xs" style={{ color: COLORS.mutedText }}>
                    68% of chapter mastered
                  </p>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Main content */}
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Header */}
          <header
            className="flex items-center justify-between border-b px-6 py-4"
            style={{
              borderColor: COLORS.border,
              background: `linear-gradient(180deg, ${COLORS.card}ee 0%, ${COLORS.bg}ee 100%)`,
              backdropFilter: "blur(12px)",
            }}
          >
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="shrink-0"
                style={{ color: COLORS.mutedText }}
              >
                {sidebarOpen ? (
                  <PanelLeftClose className="size-4" />
                ) : (
                  <PanelLeft className="size-4" />
                )}
              </Button>

              <div>
                <h2
                  className="text-xl font-semibold"
                  style={{ fontFamily: "'Playfair Display', serif", color: COLORS.text }}
                >
                  {navItems.find((n) => n.value === activeTab)?.label}
                </h2>
                <p className="text-xs" style={{ color: COLORS.mutedText }}>
                  Neural Network Architecture — Chapter 7
                </p>
              </div>
            </div>

            {/* Upload zone */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed px-5 py-2.5 transition-colors"
              style={{ borderColor: COLORS.muted, background: `${COLORS.card}88` }}
            >
              <Upload className="size-4" style={{ color: COLORS.gold }} />
              <div>
                <p className="text-xs font-medium" style={{ color: COLORS.cream }}>
                  Drop PDF, PPTX, or DOCX
                </p>
                <p className="text-[10px]" style={{ color: COLORS.mutedText }}>
                  or click to browse files
                </p>
              </div>
            </motion.div>
          </header>

          {/* Tab content */}
          <ScrollArea className="flex-1">
            <div className="mx-auto max-w-5xl px-8 py-8">
              <AnimatePresence mode="wait">
                {activeTab === "summary" && (
                  <motion.div key="summary" {...fadeUp}>
                    <SummaryTab />
                  </motion.div>
                )}
                {activeTab === "flashcards" && (
                  <motion.div key="flashcards" {...fadeUp}>
                    <FlashCardsTab
                      flippedCards={flippedCards}
                      toggleCard={toggleCard}
                    />
                  </motion.div>
                )}
                {activeTab === "quiz" && (
                  <motion.div key="quiz" {...fadeUp}>
                    <QuizTab
                      selectedAnswers={selectedAnswers}
                      selectAnswer={selectAnswer}
                      quizSubmitted={quizSubmitted}
                      setQuizSubmitted={setQuizSubmitted}
                      quizScore={quizScore}
                    />
                  </motion.div>
                )}
                {activeTab === "tutor" && (
                  <motion.div key="tutor" {...fadeUp}>
                    <TutorTab
                      chatInput={chatInput}
                      setChatInput={setChatInput}
                    />
                  </motion.div>
                )}
                {activeTab === "mindmap" && (
                  <motion.div key="mindmap" {...fadeUp}>
                    <MindMapTab />
                  </motion.div>
                )}
                {activeTab === "settings" && (
                  <motion.div key="settings" {...fadeUp}>
                    <SettingsTab />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </ScrollArea>
        </div>
      </div>
    </>
  )
}

/* ───────────────────────── Summary Tab ───────────────────────── */

function SummaryTab() {
  return (
    <motion.div variants={stagger} initial="initial" animate="animate">
      <div className="mb-10">
        <motion.div variants={fadeUp} className="mb-2 flex items-center gap-3">
          <Badge
            className="text-[10px] uppercase tracking-widest"
            style={{ background: COLORS.goldMuted, color: COLORS.gold, border: "none" }}
          >
            Chapter Summary
          </Badge>
          <div className="flex items-center gap-1.5">
            <Clock className="size-3" style={{ color: COLORS.mutedText }} />
            <span className="text-[11px]" style={{ color: COLORS.mutedText }}>
              12 min read
            </span>
          </div>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          className="mb-3 text-3xl font-bold leading-tight tracking-tight"
          style={{ fontFamily: "'Playfair Display', serif", color: COLORS.text }}
        >
          {mockSummary.title}
        </motion.h2>
        <motion.p
          variants={fadeUp}
          className="text-base italic"
          style={{ color: COLORS.mutedText, fontFamily: "'Source Serif 4', serif" }}
        >
          {mockSummary.subtitle}
        </motion.p>
      </div>

      <div
        className="mb-10 h-px"
        style={{
          background: `linear-gradient(90deg, ${COLORS.gold}00, ${COLORS.gold}44, ${COLORS.gold}00)`,
        }}
      />

      <div className="space-y-10">
        {mockSummary.sections.map((section, i) => (
          <motion.div key={i} variants={fadeUp}>
            <div className="mb-4 flex items-baseline gap-4">
              <span
                className="text-4xl font-light tabular-nums"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: COLORS.gold,
                  opacity: 0.4,
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3
                className="text-xl font-semibold"
                style={{ fontFamily: "'Playfair Display', serif", color: COLORS.cream }}
              >
                {section.heading}
              </h3>
            </div>
            <p
              className="leading-relaxed"
              style={{
                color: COLORS.mutedText,
                fontFamily: "'Source Serif 4', serif",
                fontSize: "1.05rem",
                lineHeight: 1.85,
                maxWidth: "65ch",
              }}
            >
              {section.body}
            </p>
            {i < mockSummary.sections.length - 1 && (
              <div
                className="mt-10 h-px"
                style={{ background: `${COLORS.border}` }}
              />
            )}
          </motion.div>
        ))}
      </div>

      <motion.div variants={fadeUp} className="mt-12 flex items-center gap-3">
        <Lightbulb className="size-4" style={{ color: COLORS.gold }} />
        <p className="text-sm italic" style={{ color: COLORS.mutedText }}>
          Key insight: Modern architectures combine these foundational elements with residual
          connections and attention mechanisms to achieve state-of-the-art performance.
        </p>
      </motion.div>
    </motion.div>
  )
}

/* ───────────────────────── Flash Cards Tab ───────────────────────── */

function FlashCardsTab({
  flippedCards,
  toggleCard,
}: {
  flippedCards: Set<number>
  toggleCard: (id: number) => void
}) {
  return (
    <motion.div variants={stagger} initial="initial" animate="animate">
      <motion.div variants={fadeUp} className="mb-8 flex items-center justify-between">
        <div>
          <h3
            className="mb-1 text-2xl font-bold"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Flash Cards
          </h3>
          <p className="text-sm" style={{ color: COLORS.mutedText }}>
            Click a card to reveal the answer. {mockFlashCards.length} cards generated.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge
            className="text-xs"
            style={{ background: COLORS.goldMuted, color: COLORS.gold, border: "none" }}
          >
            {flippedCards.size} / {mockFlashCards.length} reviewed
          </Badge>
        </div>
      </motion.div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {mockFlashCards.map((card) => {
          const isFlipped = flippedCards.has(card.id)
          return (
            <motion.div
              key={card.id}
              variants={fadeUp}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              onClick={() => toggleCard(card.id)}
              className="group cursor-pointer"
              style={{ perspective: "1000px" }}
            >
              <div
                className="relative min-h-[220px] rounded-xl border p-6 transition-all duration-300"
                style={{
                  background: isFlipped
                    ? `linear-gradient(135deg, ${COLORS.card} 0%, #1a1610 100%)`
                    : COLORS.card,
                  borderColor: isFlipped ? `${COLORS.gold}44` : COLORS.border,
                  boxShadow: isFlipped ? `0 0 30px ${COLORS.gold}11` : "none",
                }}
              >
                <div className="mb-4 flex items-center justify-between">
                  <Badge
                    className="text-[10px]"
                    style={{
                      background: `${COLORS.gold}15`,
                      color: COLORS.gold,
                      border: `1px solid ${COLORS.gold}33`,
                    }}
                  >
                    {card.tag}
                  </Badge>
                  <RotateCcw
                    className="size-3.5 transition-transform duration-300"
                    style={{
                      color: COLORS.mutedText,
                      transform: isFlipped ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                  />
                </div>

                <AnimatePresence mode="wait">
                  {!isFlipped ? (
                    <motion.div
                      key="front"
                      initial={{ opacity: 0, rotateY: -10 }}
                      animate={{ opacity: 1, rotateY: 0 }}
                      exit={{ opacity: 0, rotateY: 10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <p
                        className="text-base font-semibold leading-snug"
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          color: COLORS.cream,
                        }}
                      >
                        {card.front}
                      </p>
                      <p
                        className="mt-4 text-[11px] uppercase tracking-wider"
                        style={{ color: COLORS.mutedText }}
                      >
                        Tap to reveal →
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="back"
                      initial={{ opacity: 0, rotateY: 10 }}
                      animate={{ opacity: 1, rotateY: 0 }}
                      exit={{ opacity: 0, rotateY: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <p
                        className="text-sm leading-relaxed"
                        style={{
                          fontFamily: "'Source Serif 4', serif",
                          color: COLORS.cream,
                          lineHeight: 1.75,
                        }}
                      >
                        {card.back}
                      </p>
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

/* ───────────────────────── Quiz Tab ───────────────────────── */

function QuizTab({
  selectedAnswers,
  selectAnswer,
  quizSubmitted,
  setQuizSubmitted,
  quizScore,
}: {
  selectedAnswers: Record<number, number>
  selectAnswer: (qId: number, optIdx: number) => void
  quizSubmitted: boolean
  setQuizSubmitted: (v: boolean) => void
  quizScore: number
}) {
  return (
    <motion.div variants={stagger} initial="initial" animate="animate">
      <motion.div variants={fadeUp} className="mb-8 flex items-center justify-between">
        <div>
          <h3
            className="mb-1 text-2xl font-bold"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Knowledge Check
          </h3>
          <p className="text-sm" style={{ color: COLORS.mutedText }}>
            Test your understanding of the chapter material.
          </p>
        </div>
        {quizSubmitted && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-3 rounded-xl px-5 py-3"
            style={{ background: COLORS.goldMuted, border: `1px solid ${COLORS.gold}33` }}
          >
            <Star className="size-5" style={{ color: COLORS.gold }} />
            <div>
              <p className="text-lg font-bold" style={{ color: COLORS.gold }}>
                {quizScore} / {mockQuiz.length}
              </p>
              <p className="text-[10px] uppercase tracking-wider" style={{ color: COLORS.mutedText }}>
                Correct
              </p>
            </div>
          </motion.div>
        )}
      </motion.div>

      <div className="space-y-8">
        {mockQuiz.map((q, qIdx) => (
          <motion.div key={q.id} variants={fadeUp}>
            <Card
              className="overflow-hidden border-0"
              style={{
                background: COLORS.card,
                boxShadow: `0 1px 0 ${COLORS.border}`,
              }}
            >
              <CardHeader>
                <div className="flex items-start gap-4">
                  <span
                    className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                    style={{ background: COLORS.goldMuted, color: COLORS.gold }}
                  >
                    {qIdx + 1}
                  </span>
                  <CardTitle
                    className="text-base font-medium leading-snug"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      color: COLORS.cream,
                    }}
                  >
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

                    let borderColor = COLORS.border
                    let bg = "transparent"
                    if (showResult && isCorrect) {
                      borderColor = "#4ade80"
                      bg = "#4ade8015"
                    } else if (showResult && isSelected && !isCorrect) {
                      borderColor = "#f87171"
                      bg = "#f8717115"
                    } else if (isSelected) {
                      borderColor = COLORS.gold
                      bg = COLORS.goldMuted
                    }

                    return (
                      <motion.button
                        key={optIdx}
                        whileHover={!quizSubmitted ? { x: 4 } : {}}
                        onClick={() => selectAnswer(q.id, optIdx)}
                        className="flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-all"
                        style={{
                          borderColor,
                          background: bg,
                          color: COLORS.cream,
                          fontFamily: "'Source Serif 4', serif",
                        }}
                      >
                        <span
                          className="flex size-5 shrink-0 items-center justify-center rounded-full border text-[10px]"
                          style={{
                            borderColor: isSelected ? COLORS.gold : COLORS.muted,
                            color: isSelected ? COLORS.gold : COLORS.mutedText,
                          }}
                        >
                          {showResult && isCorrect ? (
                            <Check className="size-3 text-green-400" />
                          ) : showResult && isSelected && !isCorrect ? (
                            <X className="size-3 text-red-400" />
                          ) : (
                            String.fromCharCode(65 + optIdx)
                          )}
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
          <Button
            onClick={() => setQuizSubmitted(true)}
            className="gap-2 px-6"
            style={{ background: COLORS.gold, color: COLORS.bg }}
            disabled={Object.keys(selectedAnswers).length < mockQuiz.length}
          >
            <Zap className="size-4" />
            Submit Answers
          </Button>
        ) : (
          <Button
            onClick={() => {
              setQuizSubmitted(false)
            }}
            variant="outline"
            className="gap-2"
            style={{ borderColor: COLORS.muted, color: COLORS.cream }}
          >
            <RotateCcw className="size-4" />
            Retake Quiz
          </Button>
        )}
      </motion.div>
    </motion.div>
  )
}

/* ───────────────────────── AI Tutor Tab ───────────────────────── */

function TutorTab({
  chatInput,
  setChatInput,
}: {
  chatInput: string
  setChatInput: (v: string) => void
}) {
  return (
    <div className="flex h-[calc(100vh-180px)] flex-col">
      <div className="mb-6 flex items-center gap-3">
        <div
          className="flex size-10 items-center justify-center rounded-xl"
          style={{ background: COLORS.goldMuted }}
        >
          <Brain className="size-5" style={{ color: COLORS.gold }} />
        </div>
        <div>
          <h3
            className="text-xl font-bold"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            AI Tutor
          </h3>
          <p className="text-xs" style={{ color: COLORS.mutedText }}>
            Your personal Socratic study companion
          </p>
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto rounded-xl border p-6"
        style={{ borderColor: COLORS.border, background: `${COLORS.card}88` }}
      >
        <div className="space-y-6">
          {mockChat.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.4 }}
              className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
            >
              <div
                className="flex size-8 shrink-0 items-center justify-center rounded-lg"
                style={{
                  background:
                    msg.role === "assistant" ? COLORS.goldMuted : `${COLORS.cream}15`,
                }}
              >
                {msg.role === "assistant" ? (
                  <Bot className="size-4" style={{ color: COLORS.gold }} />
                ) : (
                  <User className="size-4" style={{ color: COLORS.cream }} />
                )}
              </div>
              <div
                className={`max-w-[75%] rounded-xl px-5 py-4 ${msg.role === "user" ? "text-right" : ""}`}
                style={{
                  background:
                    msg.role === "assistant" ? COLORS.card : `${COLORS.gold}12`,
                  border: `1px solid ${msg.role === "assistant" ? COLORS.border : COLORS.gold + "33"}`,
                }}
              >
                <p
                  className="whitespace-pre-line text-sm leading-relaxed"
                  style={{
                    color: COLORS.cream,
                    fontFamily: "'Source Serif 4', serif",
                    lineHeight: 1.8,
                  }}
                >
                  {msg.content}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex gap-3">
        <div className="relative flex-1">
          <Input
            value={chatInput}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChatInput(e.target.value)}
            placeholder="Ask about any concept in this chapter..."
            className="h-11 rounded-xl border pr-12 text-sm"
            style={{
              background: COLORS.card,
              borderColor: COLORS.border,
              color: COLORS.cream,
              fontFamily: "'Source Serif 4', serif",
            }}
          />
          <Button
            size="icon"
            className="absolute right-1.5 top-1/2 size-8 -translate-y-1/2 rounded-lg"
            style={{ background: COLORS.gold, color: COLORS.bg }}
          >
            <Send className="size-4" />
          </Button>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {[
          "Explain like I'm 5",
          "Give me an analogy",
          "What are the key equations?",
          "Compare with CNNs",
        ].map((suggestion) => (
          <button
            key={suggestion}
            onClick={() => setChatInput(suggestion)}
            className="rounded-lg border px-3 py-1.5 text-xs transition-colors"
            style={{
              borderColor: COLORS.border,
              color: COLORS.mutedText,
              fontFamily: "'Source Serif 4', serif",
            }}
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  )
}

/* ───────────────────────── Mind Map Tab ───────────────────────── */

function MindMapTab() {
  return (
    <motion.div variants={stagger} initial="initial" animate="animate">
      <motion.div variants={fadeUp} className="mb-8">
        <h3
          className="mb-1 text-2xl font-bold"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Concept Map
        </h3>
        <p className="text-sm" style={{ color: COLORS.mutedText }}>
          Visual overview of interconnected concepts from this chapter.
        </p>
      </motion.div>

      <motion.div
        variants={fadeUp}
        className="relative overflow-hidden rounded-2xl border"
        style={{
          borderColor: COLORS.border,
          background: `radial-gradient(ellipse at center, ${COLORS.card} 0%, ${COLORS.bg} 70%)`,
          height: 500,
        }}
      >
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `
              linear-gradient(${COLORS.gold} 1px, transparent 1px),
              linear-gradient(90deg, ${COLORS.gold} 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />

        <svg className="absolute inset-0 size-full">
          {mindMapEdges.map(([from, to], i) => {
            const fromNode = mindMapNodes.find((n) => n.id === from)
            const toNode = mindMapNodes.find((n) => n.id === to)
            if (!fromNode || !toNode) return null
            return (
              <motion.line
                key={i}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.3 }}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.6 }}
                x1={`${fromNode.x}%`}
                y1={`${fromNode.y}%`}
                x2={`${toNode.x}%`}
                y2={`${toNode.y}%`}
                stroke={COLORS.gold}
                strokeWidth="1"
              />
            )
          })}
        </svg>

        {mindMapNodes.map((node, i) => {
          const isRoot = node.id === "root"
          return (
            <motion.div
              key={node.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                delay: 0.3 + i * 0.08,
                type: "spring",
                stiffness: 260,
                damping: 20,
              }}
              whileHover={{ scale: 1.12, zIndex: 10 }}
              className="absolute flex -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-xl border px-4 py-2.5 text-center"
              style={{
                left: `${node.x}%`,
                top: `${node.y}%`,
                background: isRoot
                  ? `linear-gradient(135deg, ${COLORS.gold}33, ${COLORS.gold}11)`
                  : COLORS.card,
                borderColor: isRoot ? `${COLORS.gold}66` : COLORS.border,
                boxShadow: isRoot
                  ? `0 0 40px ${COLORS.gold}22`
                  : `0 2px 8px ${COLORS.bg}88`,
              }}
            >
              <span
                className="text-xs font-semibold whitespace-nowrap"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: isRoot ? COLORS.gold : COLORS.cream,
                  fontSize: isRoot ? "0.875rem" : "0.75rem",
                }}
              >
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
          <div
            key={stat.label}
            className="flex items-center gap-3 rounded-xl border p-4"
            style={{ borderColor: COLORS.border, background: COLORS.card }}
          >
            <stat.icon className="size-4" style={{ color: COLORS.gold }} />
            <div>
              <p className="text-lg font-bold" style={{ color: COLORS.cream }}>
                {stat.value}
              </p>
              <p className="text-[11px] uppercase tracking-wider" style={{ color: COLORS.mutedText }}>
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </motion.div>
    </motion.div>
  )
}

/* ───────────────────────── Settings Tab ───────────────────────── */

function SettingsTab() {
  const [toneValue, setToneValue] = useState([50])

  return (
    <motion.div variants={stagger} initial="initial" animate="animate">
      <motion.div variants={fadeUp} className="mb-8">
        <h3
          className="mb-1 text-2xl font-bold"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Settings
        </h3>
        <p className="text-sm" style={{ color: COLORS.mutedText }}>
          Configure your AI provider and study preferences.
        </p>
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Provider Settings */}
        <motion.div variants={fadeUp}>
          <Card
            className="border-0"
            style={{ background: COLORS.card, boxShadow: `0 1px 0 ${COLORS.border}` }}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div
                  className="flex size-8 items-center justify-center rounded-lg"
                  style={{ background: COLORS.goldMuted }}
                >
                  <Zap className="size-4" style={{ color: COLORS.gold }} />
                </div>
                <div>
                  <CardTitle style={{ fontFamily: "'Playfair Display', serif", color: COLORS.cream }}>
                    AI Provider
                  </CardTitle>
                  <CardDescription style={{ color: COLORS.mutedText }}>
                    Select your preferred AI backend
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-5">
                <div className="space-y-2">
                  <Label style={{ color: COLORS.cream, fontFamily: "'Source Serif 4', serif" }}>
                    Provider
                  </Label>
                  <Select defaultValue="openai">
                    <SelectTrigger
                      className="w-full"
                      style={{
                        background: COLORS.bg,
                        borderColor: COLORS.border,
                        color: COLORS.cream,
                      }}
                    >
                      <SelectValue placeholder="Select provider" />
                    </SelectTrigger>
                    <SelectContent
                      style={{ background: COLORS.card, borderColor: COLORS.border }}
                    >
                      <SelectItem value="openai">OpenAI (GPT-4o)</SelectItem>
                      <SelectItem value="anthropic">Anthropic (Claude)</SelectItem>
                      <SelectItem value="google">Google (Gemini)</SelectItem>
                      <SelectItem value="local">Local (Ollama)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label style={{ color: COLORS.cream, fontFamily: "'Source Serif 4', serif" }}>
                    API Key
                  </Label>
                  <Input
                    type="password"
                    placeholder="sk-••••••••••••••••"
                    className="h-10"
                    style={{
                      background: COLORS.bg,
                      borderColor: COLORS.border,
                      color: COLORS.cream,
                    }}
                  />
                  <p className="text-[11px]" style={{ color: COLORS.mutedText }}>
                    Your key is stored locally and never sent to our servers.
                  </p>
                </div>

                <Separator style={{ background: COLORS.border }} />

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: COLORS.cream }}>
                      Stream responses
                    </p>
                    <p className="text-xs" style={{ color: COLORS.mutedText }}>
                      Show AI responses as they generate
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tutor Personality */}
        <motion.div variants={fadeUp}>
          <Card
            className="border-0"
            style={{ background: COLORS.card, boxShadow: `0 1px 0 ${COLORS.border}` }}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div
                  className="flex size-8 items-center justify-center rounded-lg"
                  style={{ background: COLORS.goldMuted }}
                >
                  <Brain className="size-4" style={{ color: COLORS.gold }} />
                </div>
                <div>
                  <CardTitle style={{ fontFamily: "'Playfair Display', serif", color: COLORS.cream }}>
                    Tutor Personality
                  </CardTitle>
                  <CardDescription style={{ color: COLORS.mutedText }}>
                    Customize how the AI tutor interacts with you
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label style={{ color: COLORS.cream, fontFamily: "'Source Serif 4', serif" }}>
                      Tone
                    </Label>
                    <span className="text-xs" style={{ color: COLORS.gold }}>
                      {toneValue[0]! < 33
                        ? "Casual & Friendly"
                        : toneValue[0]! < 66
                          ? "Balanced"
                          : "Formal & Academic"}
                    </span>
                  </div>
                  <Slider
                    value={toneValue}
                    onValueChange={(val) => setToneValue(Array.isArray(val) ? [...val] : [val])}
                    max={100}
                    defaultValue={[50]}
                  />
                  <div className="flex justify-between text-[10px]" style={{ color: COLORS.mutedText }}>
                    <span>Casual</span>
                    <span>Academic</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label style={{ color: COLORS.cream, fontFamily: "'Source Serif 4', serif" }}>
                    Teaching Style
                  </Label>
                  <Select defaultValue="socratic">
                    <SelectTrigger
                      className="w-full"
                      style={{
                        background: COLORS.bg,
                        borderColor: COLORS.border,
                        color: COLORS.cream,
                      }}
                    >
                      <SelectValue placeholder="Select style" />
                    </SelectTrigger>
                    <SelectContent
                      style={{ background: COLORS.card, borderColor: COLORS.border }}
                    >
                      <SelectItem value="socratic">Socratic (Questions)</SelectItem>
                      <SelectItem value="explanatory">Explanatory (Direct)</SelectItem>
                      <SelectItem value="analogy">Analogy-Based</SelectItem>
                      <SelectItem value="visual">Visual & Diagrammatic</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator style={{ background: COLORS.border }} />

                <div className="space-y-2">
                  <Label style={{ color: COLORS.cream, fontFamily: "'Source Serif 4', serif" }}>
                    Custom Instructions
                  </Label>
                  <Textarea
                    placeholder="e.g. I'm a visual learner studying for my ML final exam. Focus on intuition over math..."
                    className="min-h-[100px]"
                    style={{
                      background: COLORS.bg,
                      borderColor: COLORS.border,
                      color: COLORS.cream,
                      fontFamily: "'Source Serif 4', serif",
                    }}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: COLORS.cream }}>
                      Include encouragement
                    </p>
                    <p className="text-xs" style={{ color: COLORS.mutedText }}>
                      Add motivational feedback in responses
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div variants={fadeUp} className="mt-8 flex justify-end gap-3">
        <Button
          variant="outline"
          style={{ borderColor: COLORS.muted, color: COLORS.cream }}
        >
          Reset to Defaults
        </Button>
        <Button style={{ background: COLORS.gold, color: COLORS.bg }} className="gap-2">
          <Sparkles className="size-4" />
          Save Settings
        </Button>
      </motion.div>
    </motion.div>
  )
}
