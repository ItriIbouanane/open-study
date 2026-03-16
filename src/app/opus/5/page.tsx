"use client"

import React, { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Terminal,
  Monitor,
  Code,
  Upload,
  BookOpen,
  Brain,
  MessageSquare,
  Settings,
  ChevronRight,
  Send,
  RotateCcw,
  Check,
  Cpu,
  Zap,
  Play,
  Copy,
  Eye,
  EyeOff,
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

const C = {
  bg: "#0d1117",
  screen: "#0a0f0a",
  primary: "#00ff41",
  secondary: "#39ff14",
  accent: "#00d4ff",
  warning: "#ffb000",
  error: "#ff0040",
  text: "#00ff41",
  dim: "#00ff4166",
  border: "#00ff4133",
  dimText: "#00ff4199",
}

const summaryLines = [
  { prefix: ">>", text: "CHAPTER 7: NEURAL NETWORK FUNDAMENTALS", delay: 0 },
  { prefix: ">", text: "A neural network consists of layers of interconnected nodes (neurons)", delay: 1 },
  { prefix: ">", text: "that process information using weighted connections and activation", delay: 2 },
  { prefix: ">", text: "functions to learn patterns from data.", delay: 3 },
  { prefix: ">>", text: "KEY CONCEPTS:", delay: 4 },
  { prefix: "  >", text: "Perceptron: single-layer binary classifier (Rosenblatt, 1958)", delay: 5 },
  { prefix: "  >", text: "Backpropagation: gradient-based weight optimization algorithm", delay: 6 },
  { prefix: "  >", text: "Activation Functions: ReLU, Sigmoid, Tanh, Softmax", delay: 7 },
  { prefix: "  >", text: "Loss Functions: MSE (regression), Cross-Entropy (classification)", delay: 8 },
  { prefix: ">>", text: "ARCHITECTURE OVERVIEW:", delay: 9 },
  { prefix: "  >", text: "Input Layer  --> Hidden Layer(s) --> Output Layer", delay: 10 },
  { prefix: "  >", text: "Each layer applies: output = activation(weights * input + bias)", delay: 11 },
  { prefix: ">>", text: "TRAINING PROCESS:", delay: 12 },
  { prefix: "  >", text: "1. Forward pass: compute predictions", delay: 13 },
  { prefix: "  >", text: "2. Compute loss: measure prediction error", delay: 14 },
  { prefix: "  >", text: "3. Backward pass: calculate gradients via chain rule", delay: 15 },
  { prefix: "  >", text: "4. Update weights: w_new = w_old - learning_rate * gradient", delay: 16 },
  { prefix: ">>", text: "STATUS: SUMMARY COMPLETE [17 entries parsed]", delay: 17 },
]

const flashcards = [
  { front: "What is backpropagation?", back: "An algorithm that calculates the gradient of the loss function with respect to each weight by applying the chain rule, propagating errors backward through the network." },
  { front: "Define the ReLU activation function", back: "f(x) = max(0, x). Outputs x if positive, 0 otherwise. Computationally efficient and helps mitigate the vanishing gradient problem." },
  { front: "What is a loss function?", back: "A function that measures how far the model's predictions are from the actual target values. Common examples: MSE for regression, Cross-Entropy for classification." },
  { front: "Explain the vanishing gradient problem", back: "In deep networks, gradients can become exponentially small as they propagate backward through many layers, causing early layers to learn extremely slowly or not at all." },
  { front: "What is dropout regularization?", back: "A technique where random neurons are 'dropped' (set to zero) during training with probability p, forcing the network to learn redundant representations and reducing overfitting." },
]

const quizQuestions = [
  {
    q: "Which activation function outputs values between 0 and 1?",
    options: ["ReLU", "Sigmoid", "Tanh", "Leaky ReLU"],
    correct: 1,
  },
  {
    q: "What does the learning rate control?",
    options: [
      "Network depth",
      "Step size during weight updates",
      "Number of neurons",
      "Batch size",
    ],
    correct: 1,
  },
  {
    q: "Backpropagation uses which mathematical concept?",
    options: ["Matrix inversion", "Chain rule", "Fourier transform", "Eigenvalues"],
    correct: 1,
  },
]

const chatMessages = [
  { role: "user" as const, text: "explain gradient descent in simple terms" },
  { role: "tutor" as const, text: "Imagine you're blindfolded on a hilly landscape and want to find the lowest valley. Gradient descent works by:\n\n1. Feeling the slope beneath your feet\n2. Taking a step downhill\n3. Repeating until you reach a flat area\n\nThe 'learning rate' is your step size — too big and you overshoot, too small and it takes forever." },
  { role: "user" as const, text: "what happens if the learning rate is too high?" },
  { role: "tutor" as const, text: "The model will 'bounce around' the optimal solution, potentially diverging entirely. The loss will oscillate wildly or increase rather than decrease. Think of it like trying to land on a bullseye by taking giant leaps — you keep jumping over it." },
]

const codeSnippet = `import numpy as np

class NeuralNetwork:
    def __init__(self, layers):
        self.weights = []
        self.biases = []
        for i in range(len(layers) - 1):
            w = np.random.randn(layers[i], layers[i+1]) * 0.01
            b = np.zeros((1, layers[i+1]))
            self.weights.append(w)
            self.biases.append(b)

    def relu(self, z):
        return np.maximum(0, z)

    def forward(self, X):
        self.activations = [X]
        for i, (w, b) in enumerate(zip(self.weights, self.biases)):
            z = self.activations[-1] @ w + b
            a = self.relu(z) if i < len(self.weights) - 1 else z
            self.activations.append(a)
        return self.activations[-1]

    def compute_loss(self, y_pred, y_true):
        m = y_true.shape[0]
        return np.mean((y_pred - y_true) ** 2)

# Initialize: 784 -> 128 -> 64 -> 10
nn = NeuralNetwork([784, 128, 64, 10])
output = nn.forward(np.random.randn(32, 784))
print(f"Output shape: {output.shape}")  # (32, 10)`

function BlinkingCursor({ color = C.primary }: { color?: string }) {
  return (
    <motion.span
      animate={{ opacity: [1, 0] }}
      transition={{ duration: 0.7, repeat: Infinity, repeatType: "reverse" }}
      style={{ color, fontFamily: "'VT323', monospace" }}
      className="inline-block text-lg"
    >
      ▌
    </motion.span>
  )
}

function TypewriterText({ text, speed = 30, onComplete }: { text: string; speed?: number; onComplete?: () => void }) {
  const [displayed, setDisplayed] = useState("")
  const [done, setDone] = useState(false)

  useEffect(() => {
    let i = 0
    setDisplayed("")
    setDone(false)
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1))
        i++
      } else {
        clearInterval(interval)
        setDone(true)
        onComplete?.()
      }
    }, speed)
    return () => clearInterval(interval)
  }, [text, speed, onComplete])

  return (
    <span>
      {displayed}
      {!done && <BlinkingCursor />}
    </span>
  )
}

function ScanlineOverlay() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-50"
      style={{
        background: `repeating-linear-gradient(
          0deg,
          transparent,
          transparent 2px,
          rgba(0, 255, 65, 0.03) 2px,
          rgba(0, 255, 65, 0.03) 4px
        )`,
      }}
    />
  )
}

export default function OpenStudyV5() {
  const [activeTab, setActiveTab] = useState("summary")
  const [flippedCard, setFlippedCard] = useState<number | null>(null)
  const [currentCard, setCurrentCard] = useState(0)
  const [quizIndex, setQuizIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [quizSubmitted, setQuizSubmitted] = useState(false)
  const [score, setScore] = useState(0)
  const [questionsAnswered, setQuestionsAnswered] = useState(0)
  const [chatInput, setChatInput] = useState("")
  const [messages, setMessages] = useState(chatMessages)
  const [showLineNumbers, setShowLineNumbers] = useState(true)
  const [visibleLines, setVisibleLines] = useState(0)
  const [summaryStarted, setSummaryStarted] = useState(false)

  useEffect(() => {
    if (activeTab === "summary" && !summaryStarted) {
      setSummaryStarted(true)
    }
  }, [activeTab, summaryStarted])

  useEffect(() => {
    if (!summaryStarted) return
    const timer = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev >= summaryLines.length) {
          clearInterval(timer)
          return prev
        }
        return prev + 1
      })
    }, 200)
    return () => clearInterval(timer)
  }, [summaryStarted])

  const handleQuizSubmit = useCallback(() => {
    if (selectedAnswer === null) return
    setQuizSubmitted(true)
    setQuestionsAnswered((p) => p + 1)
    if (selectedAnswer === quizQuestions[quizIndex]!.correct) {
      setScore((p) => p + 1)
    }
  }, [selectedAnswer, quizIndex])

  const handleNextQuestion = useCallback(() => {
    setQuizIndex((p) => Math.min(p + 1, quizQuestions.length - 1))
    setSelectedAnswer(null)
    setQuizSubmitted(false)
  }, [])

  const handleSendMessage = useCallback(() => {
    if (!chatInput.trim()) return
    setMessages((prev) => [
      ...prev,
      { role: "user", text: chatInput.trim() },
      { role: "tutor", text: "[PROCESSING...] Neural response generation in progress. This is a mock interface — in production, your AI tutor would respond here with contextual answers based on your uploaded study material." },
    ])
    setChatInput("")
  }, [chatInput])

  const optionLabels = ["A", "B", "C", "D"]
  const currentQuestion = quizQuestions[quizIndex]!
  const codeLines = codeSnippet.split("\n")

  const tabItems = [
    { value: "summary", label: "/summary", icon: BookOpen },
    { value: "flashcards", label: "/flashcards", icon: Brain },
    { value: "quiz", label: "/quiz", icon: Zap },
    { value: "tutor", label: "/tutor", icon: MessageSquare },
    { value: "codelab", label: "/codelab", icon: Code },
    { value: "config", label: "/config", icon: Settings },
  ]

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=VT323&family=Fira+Code:wght@300;400;500;600;700&display=swap');

        @keyframes crtFlicker {
          0% { opacity: 1; }
          5% { opacity: 0.98; }
          10% { opacity: 1; }
          15% { opacity: 0.96; }
          20% { opacity: 1; }
          100% { opacity: 1; }
        }

        @keyframes textGlow {
          0%, 100% { text-shadow: 0 0 4px #00ff4155, 0 0 8px #00ff4122; }
          50% { text-shadow: 0 0 8px #00ff4188, 0 0 16px #00ff4144; }
        }

        @keyframes bootSequence {
          0% { opacity: 0; transform: translateY(4px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        .crt-screen {
          animation: crtFlicker 4s infinite;
        }

        .terminal-glow {
          animation: textGlow 3s ease-in-out infinite;
        }

        .ascii-border {
          border: 1px solid #00ff4133;
          box-shadow: 0 0 8px #00ff4111, inset 0 0 8px #00ff4108;
        }
      `}</style>

      <ScanlineOverlay />

      <div
        className="crt-screen flex min-h-screen flex-col"
        style={{
          background: C.bg,
          fontFamily: "'Fira Code', monospace",
          color: C.text,
        }}
      >
        {/* Terminal Title Bar */}
        <div
          className="flex items-center gap-3 border-b px-4 py-2"
          style={{ borderColor: C.border, background: "#0d1117ee" }}
        >
          <div className="flex gap-2">
            <div className="size-3 rounded-full" style={{ background: C.error }} />
            <div className="size-3 rounded-full" style={{ background: C.warning }} />
            <div className="size-3 rounded-full" style={{ background: C.primary }} />
          </div>
          <div className="flex-1">
            <span
              className="terminal-glow text-sm font-bold tracking-widest"
              style={{ fontFamily: "'VT323', monospace", fontSize: "1.1rem", color: C.primary }}
            >
              OPENSTUDY v5.0.0
            </span>
            <span className="ml-3 text-xs" style={{ color: C.dim }}>
              — retro terminal interface
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Badge
              className="border-0 px-2 py-0 text-xs"
              style={{ background: `${C.primary}22`, color: C.primary, fontFamily: "'VT323', monospace" }}
            >
              <Cpu className="mr-1 size-3" /> CONNECTED
            </Badge>
            <Terminal className="size-4" style={{ color: C.dimText }} />
            <Monitor className="size-4" style={{ color: C.dimText }} />
          </div>
        </div>

        {/* Breadcrumb Path */}
        <div
          className="flex items-center gap-1 border-b px-4 py-1.5 text-xs"
          style={{ borderColor: C.border, color: C.dimText, fontFamily: "'VT323', monospace", fontSize: "0.95rem" }}
        >
          <span style={{ color: C.accent }}>root@openstudy</span>
          <span>:</span>
          <span style={{ color: C.warning }}>~/documents/neural-networks</span>
          <span style={{ color: C.dim }}> $ cat chapter7.pdf |</span>
          <span style={{ color: C.primary }}> openstudy --parse</span>
          <BlinkingCursor color={C.primary} />
        </div>

        {/* Upload Area */}
        <div
          className="border-b px-4 py-3"
          style={{ borderColor: C.border, background: `${C.screen}88` }}
        >
          <div
            className="ascii-border flex cursor-pointer items-center gap-3 rounded-sm px-4 py-3 transition-all hover:border-green-400/40"
            style={{ background: `${C.primary}08` }}
          >
            <Upload className="size-4 shrink-0" style={{ color: C.primary }} />
            <span style={{ fontFamily: "'VT323', monospace", fontSize: "1.05rem", color: C.dimText }}>
              $ upload --file
            </span>
            <span
              className="rounded-sm border border-dashed px-3 py-1"
              style={{ borderColor: C.dim, color: C.dim, fontFamily: "'VT323', monospace", fontSize: "1rem" }}
            >
              [ drag files here or click to browse ]
            </span>
            <span className="ml-auto text-xs" style={{ color: C.dim }}>
              .pdf .txt .md .docx
            </span>
          </div>
        </div>

        {/* Main Content with Tabs */}
        <div className="flex flex-1 flex-col overflow-hidden">
          <Tabs defaultValue="summary" onValueChange={setActiveTab} className="flex flex-1 flex-col">
            {/* Tab Bar */}
            <div className="border-b px-2" style={{ borderColor: C.border }}>
              <TabsList
                className="h-auto gap-0 rounded-none border-0 bg-transparent p-0"
                style={{ background: "transparent" }}
              >
                {tabItems.map((tab) => (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className="rounded-none border-x border-t-2 border-transparent px-3 py-1.5 text-xs data-active:border-t-green-500 data-active:bg-green-500/5"
                    style={{
                      fontFamily: "'VT323', monospace",
                      fontSize: "1rem",
                      color: activeTab === tab.value ? C.primary : C.dimText,
                      borderColor: activeTab === tab.value ? C.border : "transparent",
                      borderTopColor: activeTab === tab.value ? C.primary : "transparent",
                    }}
                  >
                    <tab.icon className="mr-1 size-3.5" />
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-hidden">
              <AnimatePresence mode="wait">
                {/* SUMMARY TAB */}
                <TabsContent value="summary" className="h-full">
                  <motion.div
                    key="summary"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full"
                  >
                    <ScrollArea className="h-[calc(100vh-220px)]">
                      <div className="p-6" style={{ background: C.screen }}>
                        <div
                          className="mb-4 flex items-center gap-2 text-xs"
                          style={{ color: C.dim, fontFamily: "'VT323', monospace", fontSize: "1rem" }}
                        >
                          <span style={{ color: C.accent }}>[SYSTEM]</span>
                          <span>Parsing document... {visibleLines}/{summaryLines.length} blocks processed</span>
                        </div>
                        <Progress
                          value={(visibleLines / summaryLines.length) * 100}
                          className="mb-6"
                        />
                        <div className="space-y-1.5">
                          {summaryLines.slice(0, visibleLines).map((line, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.2 }}
                              className="flex gap-2 font-mono text-sm"
                              style={{
                                color: line.prefix === ">>" ? C.secondary : C.text,
                                fontFamily: "'Fira Code', monospace",
                                fontWeight: line.prefix === ">>" ? 600 : 400,
                              }}
                            >
                              <span className="shrink-0" style={{ color: C.dim, minWidth: "2rem" }}>
                                {line.prefix}
                              </span>
                              <span>{line.text}</span>
                            </motion.div>
                          ))}
                          {visibleLines < summaryLines.length && (
                            <div className="mt-2 flex items-center gap-1">
                              <span style={{ color: C.dim, fontFamily: "'VT323', monospace" }}>processing</span>
                              <BlinkingCursor />
                            </div>
                          )}
                          {visibleLines >= summaryLines.length && (
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="mt-4 border-t pt-4 text-xs"
                              style={{ borderColor: C.border, color: C.accent, fontFamily: "'VT323', monospace", fontSize: "1rem" }}
                            >
                              ═══════════════════════════════════════════════════
                              <br />
                              [DONE] Summary generated successfully. {summaryLines.length} entries. 0 errors.
                              <br />
                              ═══════════════════════════════════════════════════
                            </motion.div>
                          )}
                        </div>
                      </div>
                    </ScrollArea>
                  </motion.div>
                </TabsContent>

                {/* FLASHCARDS TAB */}
                <TabsContent value="flashcards" className="h-full">
                  <motion.div
                    key="flashcards"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full"
                  >
                    <ScrollArea className="h-[calc(100vh-220px)]">
                      <div className="p-6" style={{ background: C.screen }}>
                        <div
                          className="mb-4 flex items-center justify-between"
                          style={{ fontFamily: "'VT323', monospace", fontSize: "1.1rem" }}
                        >
                          <span style={{ color: C.accent }}>
                            ┌─ FLASHCARD DECK ── [{currentCard + 1}/{flashcards.length}] ──┐
                          </span>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              className="h-7 border px-2 text-xs"
                              style={{
                                background: "transparent",
                                borderColor: C.border,
                                color: C.primary,
                                fontFamily: "'VT323', monospace",
                              }}
                              onClick={() => setCurrentCard((p) => Math.max(0, p - 1))}
                              disabled={currentCard === 0}
                            >
                              &lt; PREV
                            </Button>
                            <Button
                              size="sm"
                              className="h-7 border px-2 text-xs"
                              style={{
                                background: "transparent",
                                borderColor: C.border,
                                color: C.primary,
                                fontFamily: "'VT323', monospace",
                              }}
                              onClick={() => setCurrentCard((p) => Math.min(flashcards.length - 1, p + 1))}
                              disabled={currentCard === flashcards.length - 1}
                            >
                              NEXT &gt;
                            </Button>
                          </div>
                        </div>

                        <motion.div
                          key={currentCard}
                          initial={{ rotateY: 90, opacity: 0 }}
                          animate={{ rotateY: 0, opacity: 1 }}
                          transition={{ duration: 0.4 }}
                        >
                          <Card
                            className="cursor-pointer border-0"
                            style={{
                              background: `${C.primary}08`,
                              border: `1px solid ${C.border}`,
                              boxShadow: `0 0 20px ${C.primary}11`,
                            }}
                            onClick={() => setFlippedCard(flippedCard === currentCard ? null : currentCard)}
                          >
                            <CardHeader>
                              <CardDescription
                                style={{
                                  color: C.dim,
                                  fontFamily: "'VT323', monospace",
                                  fontSize: "0.95rem",
                                }}
                              >
                                ╔══════════════════════════════════════════╗
                                <br />
                                ║ {flippedCard === currentCard ? "ANSWER" : "QUESTION"} — CARD #{currentCard + 1}
                                {" ".repeat(Math.max(0, 23 - (flippedCard === currentCard ? 6 : 8) - String(currentCard + 1).length))}║
                                <br />
                                ╚══════════════════════════════════════════╝
                              </CardDescription>
                            </CardHeader>
                            <CardContent>
                              <AnimatePresence mode="wait">
                                <motion.div
                                  key={flippedCard === currentCard ? "back" : "front"}
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: -10 }}
                                  className="min-h-[120px] text-sm"
                                  style={{
                                    fontFamily: "'Fira Code', monospace",
                                    color: flippedCard === currentCard ? C.accent : C.primary,
                                    lineHeight: 1.7,
                                  }}
                                >
                                  <ChevronRight className="mr-1 inline size-3" style={{ color: C.dim }} />
                                  {flippedCard === currentCard
                                    ? flashcards[currentCard]!.back
                                    : flashcards[currentCard]!.front}
                                </motion.div>
                              </AnimatePresence>
                              <div
                                className="mt-6 text-center text-xs"
                                style={{ color: C.dim, fontFamily: "'VT323', monospace", fontSize: "0.9rem" }}
                              >
                                [ click to {flippedCard === currentCard ? "see question" : "reveal answer"} ]
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>

                        <div className="mt-4 flex gap-2">
                          {flashcards.map((_, i) => (
                            <button
                              key={i}
                              onClick={() => { setCurrentCard(i); setFlippedCard(null); }}
                              className="size-8 rounded-sm border text-xs transition-all"
                              style={{
                                borderColor: i === currentCard ? C.primary : C.border,
                                background: i === currentCard ? `${C.primary}22` : "transparent",
                                color: i === currentCard ? C.primary : C.dim,
                                fontFamily: "'VT323', monospace",
                                fontSize: "1rem",
                              }}
                            >
                              {i + 1}
                            </button>
                          ))}
                        </div>
                      </div>
                    </ScrollArea>
                  </motion.div>
                </TabsContent>

                {/* QUIZ TAB */}
                <TabsContent value="quiz" className="h-full">
                  <motion.div
                    key="quiz"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full"
                  >
                    <ScrollArea className="h-[calc(100vh-220px)]">
                      <div className="p-6" style={{ background: C.screen }}>
                        <div
                          className="mb-2 flex items-center justify-between"
                          style={{ fontFamily: "'VT323', monospace", fontSize: "1.1rem" }}
                        >
                          <span style={{ color: C.warning }}>
                            QUIZ PROGRAM v2.1 — Neural Networks
                          </span>
                          <Badge
                            className="border-0 text-xs"
                            style={{
                              background: `${C.accent}22`,
                              color: C.accent,
                              fontFamily: "'VT323', monospace",
                            }}
                          >
                            SCORE: {score}/{questionsAnswered}
                          </Badge>
                        </div>

                        <Separator className="my-3" style={{ background: C.border }} />

                        <div
                          className="mb-6"
                          style={{ fontFamily: "'VT323', monospace", fontSize: "1.15rem" }}
                        >
                          <span style={{ color: C.accent }}>
                            QUESTION {String(quizIndex + 1).padStart(2, "0")}/{String(quizQuestions.length).padStart(2, "0")}:
                          </span>
                          <div className="mt-2" style={{ color: C.primary }}>
                            {currentQuestion.q}
                          </div>
                        </div>

                        <div className="space-y-2">
                          {currentQuestion.options.map((opt, i) => {
                            const isSelected = selectedAnswer === i
                            const isCorrect = quizSubmitted && i === currentQuestion.correct
                            const isWrong = quizSubmitted && isSelected && i !== currentQuestion.correct

                            let optColor = C.dimText
                            let optBg = "transparent"
                            if (isSelected && !quizSubmitted) {
                              optColor = C.primary
                              optBg = `${C.primary}15`
                            }
                            if (isCorrect) {
                              optColor = C.primary
                              optBg = `${C.primary}22`
                            }
                            if (isWrong) {
                              optColor = C.error
                              optBg = `${C.error}22`
                            }

                            return (
                              <motion.button
                                key={i}
                                whileHover={{ x: 4 }}
                                className="flex w-full items-center gap-3 rounded-sm border px-4 py-3 text-left text-sm transition-all"
                                style={{
                                  borderColor: isSelected || isCorrect ? optColor : C.border,
                                  background: optBg,
                                  fontFamily: "'Fira Code', monospace",
                                  color: optColor,
                                }}
                                onClick={() => !quizSubmitted && setSelectedAnswer(i)}
                                disabled={quizSubmitted}
                              >
                                <span
                                  className="flex size-7 shrink-0 items-center justify-center rounded-sm border font-bold"
                                  style={{
                                    borderColor: optColor,
                                    fontFamily: "'VT323', monospace",
                                    fontSize: "1.1rem",
                                    color: optColor,
                                  }}
                                >
                                  {isCorrect ? "✓" : isWrong ? "✗" : optionLabels[i]}
                                </span>
                                {opt}
                              </motion.button>
                            )
                          })}
                        </div>

                        <div className="mt-6 flex items-center gap-3">
                          {!quizSubmitted ? (
                            <Button
                              className="border text-xs"
                              style={{
                                background: selectedAnswer !== null ? `${C.primary}22` : "transparent",
                                borderColor: C.border,
                                color: C.primary,
                                fontFamily: "'VT323', monospace",
                                fontSize: "1rem",
                              }}
                              onClick={handleQuizSubmit}
                              disabled={selectedAnswer === null}
                            >
                              <Play className="mr-1 size-3" /> SUBMIT
                            </Button>
                          ) : (
                            <>
                              <span
                                className="text-xs"
                                style={{
                                  color: selectedAnswer === currentQuestion.correct ? C.primary : C.error,
                                  fontFamily: "'VT323', monospace",
                                  fontSize: "1rem",
                                }}
                              >
                                {selectedAnswer === currentQuestion.correct
                                  ? ">> CORRECT! +1 point"
                                  : `>> INCORRECT. Answer: [${optionLabels[currentQuestion.correct]}]`}
                              </span>
                              {quizIndex < quizQuestions.length - 1 && (
                                <Button
                                  className="ml-auto border text-xs"
                                  style={{
                                    background: "transparent",
                                    borderColor: C.border,
                                    color: C.accent,
                                    fontFamily: "'VT323', monospace",
                                    fontSize: "1rem",
                                  }}
                                  onClick={handleNextQuestion}
                                >
                                  NEXT &gt;&gt;
                                </Button>
                              )}
                              {quizIndex === quizQuestions.length - 1 && (
                                <Button
                                  className="ml-auto border text-xs"
                                  style={{
                                    background: "transparent",
                                    borderColor: C.border,
                                    color: C.warning,
                                    fontFamily: "'VT323', monospace",
                                    fontSize: "1rem",
                                  }}
                                  onClick={() => {
                                    setQuizIndex(0)
                                    setSelectedAnswer(null)
                                    setQuizSubmitted(false)
                                    setScore(0)
                                    setQuestionsAnswered(0)
                                  }}
                                >
                                  <RotateCcw className="mr-1 size-3" /> RESTART
                                </Button>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                    </ScrollArea>
                  </motion.div>
                </TabsContent>

                {/* TUTOR TAB */}
                <TabsContent value="tutor" className="h-full">
                  <motion.div
                    key="tutor"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex h-full flex-col"
                  >
                    <ScrollArea className="h-[calc(100vh-290px)]">
                      <div className="space-y-4 p-6" style={{ background: C.screen }}>
                        <div
                          className="mb-4 text-xs"
                          style={{ color: C.dim, fontFamily: "'VT323', monospace", fontSize: "1rem" }}
                        >
                          ──── SESSION START ── {new Date().toLocaleDateString()} ── TUTOR v3.2 ────
                        </div>
                        {messages.map((msg, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="text-sm"
                            style={{ fontFamily: "'Fira Code', monospace" }}
                          >
                            {msg.role === "user" ? (
                              <div>
                                <span style={{ color: C.accent }}>user@openstudy</span>
                                <span style={{ color: C.dim }}>:</span>
                                <span style={{ color: C.warning }}>~</span>
                                <span style={{ color: C.dim }}>$ </span>
                                <span style={{ color: C.text }}>{msg.text}</span>
                              </div>
                            ) : (
                              <div
                                className="mt-1 rounded-sm border-l-2 py-1 pl-4"
                                style={{ borderColor: C.accent }}
                              >
                                <span
                                  className="mb-1 block text-xs"
                                  style={{ color: C.accent, fontFamily: "'VT323', monospace", fontSize: "1rem" }}
                                >
                                  [TUTOR]:
                                </span>
                                <span style={{ color: C.dimText, whiteSpace: "pre-wrap", lineHeight: "1.7" }}>
                                  {msg.text}
                                </span>
                              </div>
                            )}
                          </motion.div>
                        ))}
                      </div>
                    </ScrollArea>
                    <div
                      className="border-t p-4"
                      style={{ borderColor: C.border, background: `${C.bg}ee` }}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="shrink-0 text-xs"
                          style={{ color: C.accent, fontFamily: "'VT323', monospace", fontSize: "1rem" }}
                        >
                          user@openstudy:~$
                        </span>
                        <Input
                          value={chatInput}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChatInput(e.target.value)}
                          onKeyDown={(e: React.KeyboardEvent) => e.key === "Enter" && handleSendMessage()}
                          placeholder="type your question..."
                          className="flex-1 rounded-none border-0 border-b bg-transparent text-sm focus-visible:ring-0"
                          style={{
                            fontFamily: "'Fira Code', monospace",
                            color: C.text,
                            borderColor: C.border,
                            caretColor: C.primary,
                          }}
                        />
                        <Button
                          size="sm"
                          className="border"
                          style={{
                            background: "transparent",
                            borderColor: C.border,
                            color: C.primary,
                          }}
                          onClick={handleSendMessage}
                        >
                          <Send className="size-3.5" />
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                </TabsContent>

                {/* CODE LAB TAB */}
                <TabsContent value="codelab" className="h-full">
                  <motion.div
                    key="codelab"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full"
                  >
                    <ScrollArea className="h-[calc(100vh-220px)]">
                      <div className="p-6" style={{ background: C.screen }}>
                        <div
                          className="mb-4 flex items-center justify-between"
                          style={{ fontFamily: "'VT323', monospace", fontSize: "1.1rem" }}
                        >
                          <span style={{ color: C.warning }}>
                            ┌─ CODE LAB ── neural_network.py ──┐
                          </span>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              className="h-7 border px-2"
                              style={{
                                background: "transparent",
                                borderColor: C.border,
                                color: C.dimText,
                                fontFamily: "'VT323', monospace",
                              }}
                              onClick={() => setShowLineNumbers(!showLineNumbers)}
                            >
                              {showLineNumbers ? <EyeOff className="mr-1 size-3" /> : <Eye className="mr-1 size-3" />}
                              LINES
                            </Button>
                            <Button
                              size="sm"
                              className="h-7 border px-2"
                              style={{
                                background: "transparent",
                                borderColor: C.border,
                                color: C.dimText,
                                fontFamily: "'VT323', monospace",
                              }}
                              onClick={() => navigator.clipboard?.writeText(codeSnippet)}
                            >
                              <Copy className="mr-1 size-3" /> COPY
                            </Button>
                          </div>
                        </div>

                        <div
                          className="ascii-border overflow-hidden rounded-sm"
                          style={{ background: "#080c08" }}
                        >
                          <div className="overflow-x-auto p-4">
                            {codeLines.map((line, i) => (
                              <div key={i} className="flex whitespace-pre text-sm" style={{ fontFamily: "'Fira Code', monospace", lineHeight: "1.8" }}>
                                {showLineNumbers && (
                                  <span
                                    className="mr-4 inline-block w-8 shrink-0 select-none text-right"
                                    style={{ color: C.dim }}
                                  >
                                    {i + 1}
                                  </span>
                                )}
                                <CodeLine line={line} />
                              </div>
                            ))}
                          </div>
                        </div>

                        <Separator className="my-6" style={{ background: C.border }} />

                        <div style={{ fontFamily: "'VT323', monospace", fontSize: "1.1rem" }}>
                          <span style={{ color: C.accent }}>
                            ┌─ AI EXPLANATION ──┐
                          </span>
                        </div>
                        <Card
                          className="mt-3 border-0"
                          style={{ background: `${C.accent}08`, border: `1px solid ${C.accent}33` }}
                        >
                          <CardContent className="pt-4 text-sm" style={{ fontFamily: "'Fira Code', monospace", color: C.dimText, lineHeight: 1.8 }}>
                            <p style={{ color: C.accent }}>{">"} This code defines a simple neural network class:</p>
                            <br />
                            <p>• <span style={{ color: C.warning }}>__init__</span>: Initializes weight matrices with small random values and zero biases for each layer connection.</p>
                            <p>• <span style={{ color: C.warning }}>relu</span>: Implements the ReLU activation — returns max(0, x) element-wise.</p>
                            <p>• <span style={{ color: C.warning }}>forward</span>: Performs a forward pass — multiplies inputs by weights, adds bias, applies ReLU for hidden layers.</p>
                            <p>• <span style={{ color: C.warning }}>compute_loss</span>: Calculates Mean Squared Error between predictions and targets.</p>
                            <br />
                            <p style={{ color: C.dim }}>Architecture: 784 (input) → 128 → 64 → 10 (output)</p>
                            <p style={{ color: C.dim }}>Suitable for: MNIST digit classification (28×28 images → 10 digits)</p>
                          </CardContent>
                        </Card>
                      </div>
                    </ScrollArea>
                  </motion.div>
                </TabsContent>

                {/* CONFIG TAB */}
                <TabsContent value="config" className="h-full">
                  <motion.div
                    key="config"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full"
                  >
                    <ScrollArea className="h-[calc(100vh-220px)]">
                      <div className="p-6" style={{ background: C.screen }}>
                        <div
                          className="mb-4"
                          style={{ fontFamily: "'VT323', monospace", fontSize: "1.1rem", color: C.warning }}
                        >
                          ┌─ CONFIGURATION ── openstudy.conf ──┐
                        </div>
                        <div
                          className="mb-2 text-xs"
                          style={{ color: C.dim, fontFamily: "'VT323', monospace", fontSize: "0.95rem" }}
                        >
                          # Edit settings below. Changes auto-save.
                        </div>

                        <Separator className="my-4" style={{ background: C.border }} />

                        <div className="space-y-6">
                          <ConfigSection title="[general]">
                            <ConfigRow label="ai_model">
                              <Select defaultValue="gpt4">
                                <SelectTrigger
                                  className="h-8 w-48 rounded-none border text-xs"
                                  style={{
                                    background: "transparent",
                                    borderColor: C.border,
                                    color: C.primary,
                                    fontFamily: "'Fira Code', monospace",
                                  }}
                                >
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent
                                  style={{ background: C.bg, borderColor: C.border }}
                                >
                                  <SelectItem value="gpt4" style={{ color: C.text, fontFamily: "'Fira Code', monospace" }}>
                                    gpt-4-turbo
                                  </SelectItem>
                                  <SelectItem value="claude" style={{ color: C.text, fontFamily: "'Fira Code', monospace" }}>
                                    claude-3-opus
                                  </SelectItem>
                                  <SelectItem value="gemini" style={{ color: C.text, fontFamily: "'Fira Code', monospace" }}>
                                    gemini-pro
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                            </ConfigRow>
                            <ConfigRow label="language">
                              <Input
                                defaultValue="en-US"
                                className="h-8 w-48 rounded-none border text-xs"
                                style={{
                                  background: "transparent",
                                  borderColor: C.border,
                                  color: C.primary,
                                  fontFamily: "'Fira Code', monospace",
                                }}
                              />
                            </ConfigRow>
                            <ConfigRow label="theme">
                              <Input
                                defaultValue="phosphor-green"
                                disabled
                                className="h-8 w-48 rounded-none border text-xs"
                                style={{
                                  background: "transparent",
                                  borderColor: C.border,
                                  color: C.dim,
                                  fontFamily: "'Fira Code', monospace",
                                }}
                              />
                            </ConfigRow>
                          </ConfigSection>

                          <ConfigSection title="[study]">
                            <ConfigRow label="flashcard_count">
                              <div className="flex w-48 items-center gap-3">
                                <Slider
                                  defaultValue={[20]}
                                  min={5}
                                  max={50}
                                  className="flex-1"
                                />
                                <span className="w-8 text-right text-xs" style={{ color: C.primary, fontFamily: "'Fira Code', monospace" }}>
                                  20
                                </span>
                              </div>
                            </ConfigRow>
                            <ConfigRow label="quiz_questions">
                              <div className="flex w-48 items-center gap-3">
                                <Slider
                                  defaultValue={[10]}
                                  min={5}
                                  max={30}
                                  className="flex-1"
                                />
                                <span className="w-8 text-right text-xs" style={{ color: C.primary, fontFamily: "'Fira Code', monospace" }}>
                                  10
                                </span>
                              </div>
                            </ConfigRow>
                            <ConfigRow label="difficulty">
                              <Select defaultValue="medium">
                                <SelectTrigger
                                  className="h-8 w-48 rounded-none border text-xs"
                                  style={{
                                    background: "transparent",
                                    borderColor: C.border,
                                    color: C.primary,
                                    fontFamily: "'Fira Code', monospace",
                                  }}
                                >
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent style={{ background: C.bg, borderColor: C.border }}>
                                  <SelectItem value="easy" style={{ color: C.text, fontFamily: "'Fira Code', monospace" }}>easy</SelectItem>
                                  <SelectItem value="medium" style={{ color: C.text, fontFamily: "'Fira Code', monospace" }}>medium</SelectItem>
                                  <SelectItem value="hard" style={{ color: C.text, fontFamily: "'Fira Code', monospace" }}>hard</SelectItem>
                                </SelectContent>
                              </Select>
                            </ConfigRow>
                          </ConfigSection>

                          <ConfigSection title="[features]">
                            <ConfigRow label="auto_summary">
                              <Switch defaultChecked />
                            </ConfigRow>
                            <ConfigRow label="spaced_repetition">
                              <Switch defaultChecked />
                            </ConfigRow>
                            <ConfigRow label="code_analysis">
                              <Switch />
                            </ConfigRow>
                            <ConfigRow label="sound_effects">
                              <Switch />
                            </ConfigRow>
                          </ConfigSection>

                          <ConfigSection title="[tutor]">
                            <ConfigRow label="system_prompt">
                              <Textarea
                                defaultValue="You are a helpful study tutor. Explain concepts clearly with examples. Use analogies when possible."
                                className="w-80 rounded-none border text-xs"
                                rows={3}
                                style={{
                                  background: "transparent",
                                  borderColor: C.border,
                                  color: C.primary,
                                  fontFamily: "'Fira Code', monospace",
                                  resize: "none",
                                }}
                              />
                            </ConfigRow>
                            <ConfigRow label="temperature">
                              <div className="flex w-48 items-center gap-3">
                                <Slider
                                  defaultValue={[70]}
                                  min={0}
                                  max={100}
                                  className="flex-1"
                                />
                                <span className="w-8 text-right text-xs" style={{ color: C.primary, fontFamily: "'Fira Code', monospace" }}>
                                  0.7
                                </span>
                              </div>
                            </ConfigRow>
                          </ConfigSection>
                        </div>

                        <Separator className="my-6" style={{ background: C.border }} />

                        <div className="flex gap-3">
                          <Button
                            className="border text-xs"
                            style={{
                              background: `${C.primary}22`,
                              borderColor: C.border,
                              color: C.primary,
                              fontFamily: "'VT323', monospace",
                              fontSize: "1rem",
                            }}
                          >
                            <Check className="mr-1 size-3" /> SAVE CONFIG
                          </Button>
                          <Button
                            className="border text-xs"
                            style={{
                              background: "transparent",
                              borderColor: C.border,
                              color: C.warning,
                              fontFamily: "'VT323', monospace",
                              fontSize: "1rem",
                            }}
                          >
                            <RotateCcw className="mr-1 size-3" /> RESET DEFAULTS
                          </Button>
                        </div>
                      </div>
                    </ScrollArea>
                  </motion.div>
                </TabsContent>
              </AnimatePresence>
            </div>
          </Tabs>
        </div>

        {/* Status Bar */}
        <div
          className="flex items-center justify-between border-t px-4 py-1.5"
          style={{
            borderColor: C.border,
            fontFamily: "'VT323', monospace",
            fontSize: "0.9rem",
            color: C.dim,
            background: `${C.bg}ee`,
          }}
        >
          <div className="flex items-center gap-4">
            <span>
              <span style={{ color: C.primary }}>●</span> READY
            </span>
            <span>MEM: 42.7MB</span>
            <span>CPU: 3.2%</span>
          </div>
          <div className="flex items-center gap-4">
            <span>UTF-8</span>
            <span>LF</span>
            <span style={{ color: C.accent }}>Tab: /{activeTab}</span>
            <span>{new Date().toLocaleTimeString()}</span>
          </div>
        </div>
      </div>
    </>
  )
}

function ConfigSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <Label
        className="mb-3 block text-sm font-bold"
        style={{ color: C.accent, fontFamily: "'VT323', monospace", fontSize: "1.1rem" }}
      >
        {title}
      </Label>
      <div className="space-y-3 pl-4">{children}</div>
    </div>
  )
}

function ConfigRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <Label
        className="w-44 shrink-0 text-xs"
        style={{ color: C.dimText, fontFamily: "'Fira Code', monospace" }}
      >
        {label} =
      </Label>
      {children}
    </div>
  )
}

function CodeLine({ line }: { line: string }) {
  const keywords = ["import", "class", "def", "return", "for", "in", "if", "else", "self"]
  const builtins = ["np", "len", "range", "print", "zip", "enumerate", "max"]

  const tokens = line.split(/(\s+|[()[\]{},.:@=*+\-/#]|"[^"]*"|'[^']*'|\b\w+\b)/).filter(Boolean)

  return (
    <span>
      {tokens.map((token, i) => {
        if (keywords.includes(token)) {
          return <span key={i} style={{ color: C.accent }}>{token}</span>
        }
        if (builtins.includes(token)) {
          return <span key={i} style={{ color: C.warning }}>{token}</span>
        }
        if (/^["']/.test(token)) {
          return <span key={i} style={{ color: "#e6db74" }}>{token}</span>
        }
        if (/^\d+/.test(token) && !/^\w/.test(token.charAt(token.length - 1) || "")) {
          return <span key={i} style={{ color: "#ae81ff" }}>{token}</span>
        }
        if (token.startsWith("#")) {
          return <span key={i} style={{ color: C.dim }}>{token}</span>
        }
        if (/^[()[\]{},.:@=*+\-/]$/.test(token)) {
          return <span key={i} style={{ color: C.dimText }}>{token}</span>
        }
        return <span key={i} style={{ color: C.text }}>{token}</span>
      })}
    </span>
  )
}
