"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence, type Variants } from "framer-motion"
import {
  BookOpen,
  Upload,
  FileText,
  Sparkles,
  Brain,
  MessageCircle,
  Timer,
  Settings,
  Send,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  SkipForward,
  Coffee,
  Check,
  X,
  Zap,
  Star,
  Heart,
  GraduationCap,
  Bot,
  User,
  Volume2,
  Moon,
  Sun,
  Palette,
  Key,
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

const bounceIn: Variants = {
  initial: { opacity: 0, scale: 0.8, y: 20 },
  animate: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 20 } },
}

const staggerContainer: Variants = {
  initial: {},
  animate: { transition: { staggerChildren: 0.08 } },
}

const staggerChild: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 22 } },
}

const summaryData = {
  title: "Chapter 5: Neural Networks & Deep Learning",
  content: `Neural networks are computational models inspired by the biological neural networks in the human brain. They consist of layers of interconnected nodes (neurons) that process information using connectionist approaches to computation.

A typical neural network has three types of layers: the input layer receives data, hidden layers perform transformations through weighted connections, and the output layer produces the final result. Each connection has an associated weight that is adjusted during training.

Deep learning extends neural networks by using multiple hidden layers, enabling the model to learn hierarchical representations of data. This architecture is particularly effective for tasks like image recognition, natural language processing, and speech synthesis.

The training process uses backpropagation combined with gradient descent to minimize a loss function. The network iteratively adjusts weights to reduce the difference between predicted and actual outputs.`,
  keyTerms: [
    { term: "Neural Network", color: "#8b5cf6" },
    { term: "Backpropagation", color: "#f472b6" },
    { term: "Gradient Descent", color: "#34d399" },
    { term: "Hidden Layers", color: "#fbbf24" },
    { term: "Loss Function", color: "#60a5fa" },
    { term: "Deep Learning", color: "#8b5cf6" },
    { term: "Activation Function", color: "#f472b6" },
    { term: "Epoch", color: "#34d399" },
  ],
}

const flashcardsData = [
  { id: 1, front: "What is a Neural Network?", back: "A computational model inspired by biological neural networks, consisting of interconnected nodes that process information.", color: "#f3e8ff" },
  { id: 2, front: "What is Backpropagation?", back: "An algorithm used to train neural networks by computing the gradient of the loss function with respect to each weight.", color: "#fce7f3" },
  { id: 3, front: "Define Gradient Descent", back: "An optimization algorithm that iteratively adjusts parameters in the direction of steepest descent of the loss function.", color: "#d1fae5" },
  { id: 4, front: "What are Hidden Layers?", back: "Intermediate layers between input and output that perform nonlinear transformations on the data.", color: "#fef3c7" },
  { id: 5, front: "What is an Activation Function?", back: "A mathematical function applied to a neuron's output to introduce non-linearity (e.g., ReLU, sigmoid, tanh).", color: "#dbeafe" },
  { id: 6, front: "What is an Epoch?", back: "One complete pass through the entire training dataset during the learning process.", color: "#ede9fe" },
]

const quizData = [
  {
    question: "Which algorithm is used to train neural networks by computing gradients?",
    options: ["K-means Clustering", "Backpropagation", "Random Forest", "Linear Regression"],
    correct: 1,
    emoji: "🧠",
  },
  {
    question: "What type of layer is between input and output layers?",
    options: ["Secret Layer", "Hidden Layer", "Ghost Layer", "Middle Layer"],
    correct: 1,
    emoji: "🔮",
  },
  {
    question: "What does ReLU stand for?",
    options: ["Really Exciting Learning Unit", "Rectified Linear Unit", "Recursive Learning Update", "Reduced Linear Utility"],
    correct: 1,
    emoji: "⚡",
  },
  {
    question: "What is one complete pass through the training data called?",
    options: ["Iteration", "Batch", "Epoch", "Cycle"],
    correct: 2,
    emoji: "🔄",
  },
]

const chatMessages = [
  { role: "assistant" as const, content: "Hey there! 👋 I'm your AI study buddy. I've read through your notes on Neural Networks. What would you like to explore?" },
  { role: "user" as const, content: "Can you explain backpropagation in simple terms?" },
  { role: "assistant" as const, content: "Sure! Think of it like this: imagine you're throwing darts at a target 🎯\n\n1. You throw a dart (forward pass)\n2. You see how far off you are (calculate loss)\n3. You figure out what to adjust (compute gradients)\n4. You adjust your aim (update weights)\n\nBackpropagation is step 3 — it works backwards from the output to figure out how much each weight contributed to the error. Pretty cool, right?" },
  { role: "user" as const, content: "That makes sense! What about vanishing gradients?" },
]

export default function CandyCampusPage() {
  const [activeTab, setActiveTab] = useState("summary")
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set())
  const [currentQuiz, setCurrentQuiz] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState(0)
  const [chatInput, setChatInput] = useState("")
  const [timerRunning, setTimerRunning] = useState(false)
  const [timerSeconds, setTimerSeconds] = useState(25 * 60)
  const [isBreak, setIsBreak] = useState(false)
  const [pomodoroCount, setPomodoroCount] = useState(0)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [darkMode, setDarkMode] = useState(false)
  const [flashcardIndex, setFlashcardIndex] = useState(0)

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

  const toggleFlip = (id: number) => {
    setFlippedCards((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const handleAnswer = (idx: number) => {
    if (selectedAnswer !== null) return
    setSelectedAnswer(idx)
    setAnswered((a) => a + 1)
    if (idx === quizData[currentQuiz]!.correct) setScore((s) => s + 1)
  }

  const nextQuestion = () => {
    if (currentQuiz < quizData.length - 1) {
      setCurrentQuiz((q) => q + 1)
      setSelectedAnswer(null)
    }
  }

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60)
    const secs = s % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const timerProgress = isBreak
    ? ((5 * 60 - timerSeconds) / (5 * 60)) * 100
    : ((25 * 60 - timerSeconds) / (25 * 60)) * 100

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=DM+Sans:wght@400;500;600;700&display=swap');

        .candy-bg {
          background: #fef7ff;
          font-family: 'DM Sans', sans-serif;
        }
        .candy-heading {
          font-family: 'Nunito', sans-serif;
        }
        .blob-1 {
          position: fixed;
          width: 400px;
          height: 400px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%);
          top: -100px;
          right: -100px;
          pointer-events: none;
          z-index: 0;
        }
        .blob-2 {
          position: fixed;
          width: 350px;
          height: 350px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(244,114,182,0.08) 0%, transparent 70%);
          bottom: -80px;
          left: -80px;
          pointer-events: none;
          z-index: 0;
        }
        .blob-3 {
          position: fixed;
          width: 250px;
          height: 250px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(52,211,153,0.06) 0%, transparent 70%);
          top: 50%;
          left: 50%;
          pointer-events: none;
          z-index: 0;
        }
        .floating-circle {
          position: fixed;
          border-radius: 50%;
          pointer-events: none;
          z-index: 0;
          animation: float 6s ease-in-out infinite;
        }
        .floating-circle:nth-child(1) { width: 20px; height: 20px; background: rgba(251,191,36,0.2); top: 15%; left: 8%; animation-delay: 0s; }
        .floating-circle:nth-child(2) { width: 14px; height: 14px; background: rgba(244,114,182,0.2); top: 25%; right: 12%; animation-delay: 1s; }
        .floating-circle:nth-child(3) { width: 24px; height: 24px; background: rgba(96,165,250,0.15); bottom: 30%; left: 5%; animation-delay: 2s; }
        .floating-circle:nth-child(4) { width: 16px; height: 16px; background: rgba(52,211,153,0.2); bottom: 15%; right: 8%; animation-delay: 3s; }
        .floating-circle:nth-child(5) { width: 10px; height: 10px; background: rgba(139,92,246,0.2); top: 60%; left: 15%; animation-delay: 4s; }
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          33% { transform: translateY(-15px) rotate(5deg); }
          66% { transform: translateY(10px) rotate(-3deg); }
        }
        .upload-zone {
          border: 3px dashed rgba(139,92,246,0.3);
          border-radius: 20px;
          background: linear-gradient(135deg, rgba(139,92,246,0.03) 0%, rgba(244,114,182,0.03) 100%);
          transition: all 0.3s ease;
        }
        .upload-zone:hover {
          border-color: rgba(139,92,246,0.5);
          background: linear-gradient(135deg, rgba(139,92,246,0.06) 0%, rgba(244,114,182,0.06) 100%);
          transform: scale(1.01);
        }
        .card-border-purple { border-left: 4px solid #8b5cf6; }
        .card-border-pink { border-left: 4px solid #f472b6; }
        .card-border-green { border-left: 4px solid #34d399; }
        .card-border-yellow { border-left: 4px solid #fbbf24; }
        .card-border-blue { border-left: 4px solid #60a5fa; }
        .timer-ring {
          stroke-dasharray: 565;
          transform: rotate(-90deg);
          transform-origin: center;
          transition: stroke-dashoffset 1s linear;
        }
        .typing-dot {
          animation: typingBounce 1.4s infinite ease-in-out;
        }
        .typing-dot:nth-child(1) { animation-delay: 0s; }
        .typing-dot:nth-child(2) { animation-delay: 0.2s; }
        .typing-dot:nth-child(3) { animation-delay: 0.4s; }
        @keyframes typingBounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-8px); }
        }
        .flashcard-flip {
          perspective: 1000px;
        }
        .flashcard-inner {
          transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
          transform-style: preserve-3d;
        }
        .flashcard-inner.flipped {
          transform: rotateY(180deg);
        }
        .flashcard-front, .flashcard-back {
          backface-visibility: hidden;
        }
        .flashcard-back {
          transform: rotateY(180deg);
        }
      `}</style>

      <div className="candy-bg min-h-screen relative overflow-x-hidden">
        <div className="blob-1" />
        <div className="blob-2" />
        <div className="blob-3" />
        <div className="floating-circle" />
        <div className="floating-circle" />
        <div className="floating-circle" />
        <div className="floating-circle" />
        <div className="floating-circle" />

        <motion.header
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="sticky top-0 z-50 backdrop-blur-xl border-b"
          style={{ background: "rgba(254,247,255,0.85)", borderColor: "rgba(139,92,246,0.1)" }}
        >
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <motion.div
              className="flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              <div
                className="w-10 h-10 rounded-2xl flex items-center justify-center text-white text-lg"
                style={{ background: "linear-gradient(135deg, #8b5cf6, #f472b6)" }}
              >
                🎓
              </div>
              <h1 className="candy-heading text-xl font-extrabold" style={{ color: "#1e1b4b" }}>
                OpenStudy
              </h1>
              <Badge className="text-xs" style={{ background: "#34d399", color: "white", border: "none" }}>
                v2
              </Badge>
            </motion.div>

            <div className="flex items-center gap-3">
              <motion.div
                className="upload-zone px-4 py-2 cursor-pointer flex items-center gap-2"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <Upload className="w-4 h-4" style={{ color: "#8b5cf6" }} />
                <span className="text-sm font-medium hidden sm:inline" style={{ color: "#6b7280" }}>
                  Drop PDF, PPTX, DOCX
                </span>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.1, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
                className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
                style={{ background: "linear-gradient(135deg, #fbbf24, #f472b6)" }}
              >
                <User className="w-5 h-5 text-white" />
              </motion.div>
            </div>
          </div>
        </motion.header>

        <main className="max-w-6xl mx-auto px-4 py-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, type: "spring", stiffness: 200, damping: 20 }}
            className="mb-6"
          >
            <div className="upload-zone p-8 text-center">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <FileText className="w-12 h-12 mx-auto mb-3" style={{ color: "#8b5cf6" }} />
              </motion.div>
              <p className="candy-heading text-lg font-bold mb-1" style={{ color: "#1e1b4b" }}>
                Drop your study materials here!
              </p>
              <p className="text-sm" style={{ color: "#6b7280" }}>
                PDF, PPTX, DOCX — we&apos;ll turn them into study magic ✨
              </p>
              <div className="flex gap-2 justify-center mt-4">
                {["PDF", "PPTX", "DOCX"].map((fmt) => (
                  <Badge
                    key={fmt}
                    className="text-xs px-3 py-1"
                    style={{
                      background: fmt === "PDF" ? "#fee2e2" : fmt === "PPTX" ? "#fef3c7" : "#dbeafe",
                      color: fmt === "PDF" ? "#dc2626" : fmt === "PPTX" ? "#d97706" : "#2563eb",
                      border: "none",
                    }}
                  >
                    .{fmt.toLowerCase()}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <motion.div
              variants={bounceIn}
              initial="initial"
              animate="animate"
              className="flex justify-center mb-6"
            >
              <TabsList
                className="rounded-full px-2 py-1 gap-1"
                style={{ background: "rgba(139,92,246,0.08)" }}
              >
                {[
                  { value: "summary", icon: BookOpen, label: "Summary" },
                  { value: "flashcards", icon: Sparkles, label: "Flash Cards" },
                  { value: "quiz", icon: Brain, label: "Quiz" },
                  { value: "tutor", icon: MessageCircle, label: "AI Tutor" },
                  { value: "timer", icon: Timer, label: "Timer" },
                  { value: "settings", icon: Settings, label: "Settings" },
                ].map((tab) => (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className="rounded-full px-3 py-1.5 text-xs font-semibold transition-all data-active:text-white data-active:shadow-md"
                    style={activeTab === tab.value ? {
                      background: "linear-gradient(135deg, #8b5cf6, #f472b6)",
                      color: "white",
                    } : { color: "#6b7280" }}
                  >
                    <tab.icon className="w-3.5 h-3.5" />
                    <span className="hidden md:inline">{tab.label}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </motion.div>

            <AnimatePresence mode="wait">
              {/* SUMMARY TAB */}
              <TabsContent value="summary" key="summary">
                <motion.div variants={staggerContainer} initial="initial" animate="animate">
                  <Card className="card-border-purple bg-white/80 backdrop-blur-sm" style={{ borderColor: "transparent" }}>
                    <CardHeader>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "rgba(139,92,246,0.1)" }}>
                          <BookOpen className="w-4 h-4" style={{ color: "#8b5cf6" }} />
                        </div>
                        <div>
                          <CardTitle className="candy-heading text-lg font-bold" style={{ color: "#1e1b4b" }}>
                            {summaryData.title}
                          </CardTitle>
                          <CardDescription style={{ color: "#6b7280" }}>
                            Auto-generated summary from your uploaded notes
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="mb-4">
                        <p className="text-sm leading-relaxed" style={{ color: "#1e1b4b" }}>
                          {summaryData.content}
                        </p>
                      </div>
                      <Separator className="my-4" />
                      <div>
                        <h3 className="candy-heading text-sm font-bold mb-3 flex items-center gap-2" style={{ color: "#1e1b4b" }}>
                          <Zap className="w-4 h-4" style={{ color: "#fbbf24" }} />
                          Key Terms
                        </h3>
                        <motion.div className="flex flex-wrap gap-2" variants={staggerContainer} initial="initial" animate="animate">
                          {summaryData.keyTerms.map((term, i) => (
                            <motion.div key={term.term} variants={staggerChild}>
                              <Badge
                                className="px-3 py-1 text-xs font-semibold cursor-pointer"
                                style={{ background: `${term.color}20`, color: term.color, border: `1px solid ${term.color}30` }}
                              >
                                {term.term}
                              </Badge>
                            </motion.div>
                          ))}
                        </motion.div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              {/* FLASH CARDS TAB */}
              <TabsContent value="flashcards" key="flashcards">
                <motion.div variants={bounceIn} initial="initial" animate="animate">
                  <div className="text-center mb-6">
                    <h2 className="candy-heading text-2xl font-extrabold mb-1" style={{ color: "#1e1b4b" }}>
                      Flash Cards ✨
                    </h2>
                    <p className="text-sm" style={{ color: "#6b7280" }}>
                      Tap a card to flip it! Card {flashcardIndex + 1} of {flashcardsData.length}
                    </p>
                  </div>

                  <div className="flex items-center justify-center gap-4 mb-6">
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                      <Button
                        variant="outline"
                        size="icon"
                        className="rounded-full"
                        onClick={() => setFlashcardIndex((i) => Math.max(0, i - 1))}
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </Button>
                    </motion.div>

                    <motion.div
                      className="flashcard-flip w-full max-w-md cursor-pointer"
                      onClick={() => toggleFlip(flashcardsData[flashcardIndex]!.id)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div
                        className={`flashcard-inner relative w-full min-h-[220px] ${flippedCards.has(flashcardsData[flashcardIndex]!.id) ? "flipped" : ""}`}
                      >
                        <div
                          className="flashcard-front absolute inset-0 rounded-3xl p-8 flex flex-col items-center justify-center shadow-lg"
                          style={{ background: flashcardsData[flashcardIndex]!.color, border: "2px solid rgba(139,92,246,0.1)" }}
                        >
                          <Sparkles className="w-8 h-8 mb-4" style={{ color: "#8b5cf6" }} />
                          <p className="candy-heading text-lg font-bold text-center" style={{ color: "#1e1b4b" }}>
                            {flashcardsData[flashcardIndex]!.front}
                          </p>
                          <p className="text-xs mt-4" style={{ color: "#6b7280" }}>tap to reveal</p>
                        </div>
                        <div
                          className="flashcard-back absolute inset-0 rounded-3xl p-8 flex flex-col items-center justify-center shadow-lg"
                          style={{ background: "linear-gradient(135deg, #8b5cf6, #f472b6)" }}
                        >
                          <p className="text-sm text-center leading-relaxed text-white font-medium">
                            {flashcardsData[flashcardIndex]!.back}
                          </p>
                        </div>
                      </div>
                    </motion.div>

                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                      <Button
                        variant="outline"
                        size="icon"
                        className="rounded-full"
                        onClick={() => setFlashcardIndex((i) => Math.min(flashcardsData.length - 1, i + 1))}
                      >
                        <ChevronRight className="w-5 h-5" />
                      </Button>
                    </motion.div>
                  </div>

                  <div className="flex justify-center gap-2 mb-6">
                    {flashcardsData.map((card, i) => (
                      <motion.button
                        key={card.id}
                        className="w-3 h-3 rounded-full transition-all"
                        style={{
                          background: i === flashcardIndex ? "#8b5cf6" : "rgba(139,92,246,0.2)",
                          transform: i === flashcardIndex ? "scale(1.3)" : "scale(1)",
                        }}
                        onClick={() => setFlashcardIndex(i)}
                        whileHover={{ scale: 1.5 }}
                      />
                    ))}
                  </div>

                  <motion.div
                    className="grid grid-cols-2 md:grid-cols-3 gap-3"
                    variants={staggerContainer}
                    initial="initial"
                    animate="animate"
                  >
                    {flashcardsData.map((card, i) => (
                      <motion.div
                        key={card.id}
                        variants={staggerChild}
                        whileHover={{ scale: 1.04, y: -4 }}
                        whileTap={{ scale: 0.97 }}
                        className="rounded-2xl p-4 cursor-pointer shadow-sm transition-shadow hover:shadow-md"
                        style={{ background: card.color, border: "1px solid rgba(0,0,0,0.04)" }}
                        onClick={() => { setFlashcardIndex(i); toggleFlip(card.id) }}
                      >
                        <p className="candy-heading text-xs font-bold" style={{ color: "#1e1b4b" }}>
                          {card.front}
                        </p>
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>
              </TabsContent>

              {/* QUIZ TAB */}
              <TabsContent value="quiz" key="quiz">
                <motion.div variants={bounceIn} initial="initial" animate="animate">
                  <div className="text-center mb-6">
                    <span className="text-4xl mb-2 block">{quizData[currentQuiz]!.emoji}</span>
                    <h2 className="candy-heading text-2xl font-extrabold" style={{ color: "#1e1b4b" }}>
                      Quiz Time!
                    </h2>
                    <div className="flex items-center justify-center gap-4 mt-3">
                      <Badge style={{ background: "#34d39920", color: "#34d399", border: "1px solid #34d39930" }}>
                        <Star className="w-3 h-3 mr-1" /> Score: {score}/{answered}
                      </Badge>
                      <Badge style={{ background: "#60a5fa20", color: "#60a5fa", border: "1px solid #60a5fa30" }}>
                        Q{currentQuiz + 1}/{quizData.length}
                      </Badge>
                    </div>
                  </div>

                  <Progress value={(currentQuiz / quizData.length) * 100} className="mb-6 max-w-md mx-auto" />

                  <Card className="card-border-yellow bg-white/80 backdrop-blur-sm max-w-lg mx-auto" style={{ borderColor: "transparent" }}>
                    <CardContent className="pt-6">
                      <p className="candy-heading text-base font-bold mb-6 text-center" style={{ color: "#1e1b4b" }}>
                        {quizData[currentQuiz]!.question}
                      </p>
                      <div className="space-y-3">
                        {quizData[currentQuiz]!.options.map((option, idx) => {
                          const isCorrect = idx === quizData[currentQuiz]!.correct
                          const isSelected = selectedAnswer === idx
                          const showResult = selectedAnswer !== null

                          let bg = "white"
                          let border = "rgba(139,92,246,0.15)"
                          const textColor = "#1e1b4b"

                          if (showResult && isCorrect) {
                            bg = "#d1fae5"
                            border = "#34d399"
                          } else if (showResult && isSelected && !isCorrect) {
                            bg = "#fee2e2"
                            border = "#f87171"
                          } else if (!showResult) {
                            bg = "white"
                          }

                          return (
                            <motion.button
                              key={idx}
                              className="w-full p-3 rounded-2xl text-left text-sm font-medium transition-all flex items-center gap-3"
                              style={{ background: bg, border: `2px solid ${border}`, color: textColor }}
                              onClick={() => handleAnswer(idx)}
                              whileHover={!showResult ? { scale: 1.02, x: 4 } : {}}
                              whileTap={!showResult ? { scale: 0.98 } : {}}
                            >
                              <span
                                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                                style={{
                                  background: showResult && isCorrect ? "#34d399" : showResult && isSelected ? "#f87171" : "rgba(139,92,246,0.1)",
                                  color: showResult && (isCorrect || isSelected) ? "white" : "#8b5cf6",
                                }}
                              >
                                {showResult && isCorrect ? <Check className="w-3.5 h-3.5" /> : showResult && isSelected ? <X className="w-3.5 h-3.5" /> : String.fromCharCode(65 + idx)}
                              </span>
                              {option}
                            </motion.button>
                          )
                        })}
                      </div>

                      {selectedAnswer !== null && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-4 text-center"
                        >
                          <p className="text-lg mb-3">
                            {selectedAnswer === quizData[currentQuiz]!.correct ? "🎉 Correct!" : "😅 Not quite!"}
                          </p>
                          {currentQuiz < quizData.length - 1 && (
                            <Button
                              onClick={nextQuestion}
                              className="rounded-full px-6"
                              style={{ background: "linear-gradient(135deg, #8b5cf6, #f472b6)", border: "none" }}
                            >
                              Next Question <ChevronRight className="w-4 h-4 ml-1" />
                            </Button>
                          )}
                        </motion.div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              {/* AI TUTOR TAB */}
              <TabsContent value="tutor" key="tutor">
                <motion.div variants={bounceIn} initial="initial" animate="animate">
                  <Card className="card-border-blue bg-white/80 backdrop-blur-sm" style={{ borderColor: "transparent" }}>
                    <CardHeader>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "rgba(96,165,250,0.1)" }}>
                          <Bot className="w-4 h-4" style={{ color: "#60a5fa" }} />
                        </div>
                        <div>
                          <CardTitle className="candy-heading text-lg font-bold" style={{ color: "#1e1b4b" }}>
                            AI Study Buddy
                          </CardTitle>
                          <CardDescription style={{ color: "#6b7280" }}>
                            Ask anything about your study materials!
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ScrollArea className="h-[350px] pr-4">
                        <div className="space-y-4">
                          {chatMessages.map((msg, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, y: 10, scale: 0.95 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              transition={{ type: "spring", stiffness: 300, damping: 22, delay: i * 0.1 }}
                              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                            >
                              <div
                                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${msg.role === "user" ? "rounded-br-md" : "rounded-bl-md"}`}
                                style={{
                                  background: msg.role === "user"
                                    ? "linear-gradient(135deg, #8b5cf6, #7c3aed)"
                                    : "rgba(139,92,246,0.06)",
                                  color: msg.role === "user" ? "white" : "#1e1b4b",
                                }}
                              >
                                <p className="whitespace-pre-line leading-relaxed">{msg.content}</p>
                              </div>
                            </motion.div>
                          ))}
                          <div className="flex justify-start">
                            <div
                              className="rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1.5"
                              style={{ background: "rgba(139,92,246,0.06)" }}
                            >
                              <div className="typing-dot w-2 h-2 rounded-full" style={{ background: "#8b5cf6" }} />
                              <div className="typing-dot w-2 h-2 rounded-full" style={{ background: "#8b5cf6" }} />
                              <div className="typing-dot w-2 h-2 rounded-full" style={{ background: "#8b5cf6" }} />
                            </div>
                          </div>
                        </div>
                      </ScrollArea>
                      <Separator className="my-4" />
                      <div className="flex gap-2">
                        <Input
                          placeholder="Ask your study buddy anything..."
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          className="rounded-full flex-1"
                          style={{ borderColor: "rgba(139,92,246,0.2)" }}
                        />
                        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                          <Button
                            size="icon"
                            className="rounded-full shrink-0"
                            style={{ background: "linear-gradient(135deg, #8b5cf6, #f472b6)", border: "none" }}
                          >
                            <Send className="w-4 h-4" />
                          </Button>
                        </motion.div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              {/* TIMER TAB */}
              <TabsContent value="timer" key="timer">
                <motion.div variants={bounceIn} initial="initial" animate="animate">
                  <div className="text-center mb-6">
                    <h2 className="candy-heading text-2xl font-extrabold" style={{ color: "#1e1b4b" }}>
                      {isBreak ? "☕ Break Time!" : "📚 Focus Mode"}
                    </h2>
                    <p className="text-sm mt-1" style={{ color: "#6b7280" }}>
                      {isBreak ? "Take a rest, you earned it!" : "Stay focused, you got this!"}
                    </p>
                  </div>

                  <div className="flex justify-center mb-8">
                    <motion.div
                      className="relative w-56 h-56"
                      animate={{ rotate: timerRunning ? 360 : 0 }}
                      transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                      style={{ animationPlayState: timerRunning ? "running" : "paused" }}
                    >
                      <svg className="w-56 h-56" viewBox="0 0 200 200">
                        <circle
                          cx="100"
                          cy="100"
                          r="90"
                          fill="none"
                          stroke="rgba(139,92,246,0.08)"
                          strokeWidth="8"
                        />
                        <circle
                          cx="100"
                          cy="100"
                          r="90"
                          fill="none"
                          stroke={isBreak ? "#34d399" : "#8b5cf6"}
                          strokeWidth="8"
                          strokeLinecap="round"
                          className="timer-ring"
                          style={{
                            strokeDashoffset: 565 - (565 * timerProgress) / 100,
                          }}
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="candy-heading text-4xl font-extrabold" style={{ color: "#1e1b4b" }}>
                          {formatTime(timerSeconds)}
                        </span>
                        <span className="text-xs font-medium mt-1" style={{ color: "#6b7280" }}>
                          {isBreak ? "break" : "focus"}
                        </span>
                      </div>
                    </motion.div>
                  </div>

                  <div className="flex justify-center gap-3 mb-8">
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                      <Button
                        onClick={() => setTimerRunning(!timerRunning)}
                        className="rounded-full px-6"
                        style={{
                          background: timerRunning
                            ? "linear-gradient(135deg, #f472b6, #f87171)"
                            : "linear-gradient(135deg, #8b5cf6, #f472b6)",
                          border: "none",
                        }}
                      >
                        {timerRunning ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                        {timerRunning ? "Pause" : "Start"}
                      </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                      <Button
                        variant="outline"
                        className="rounded-full px-4"
                        onClick={() => {
                          setTimerRunning(false)
                          setTimerSeconds(isBreak ? 5 * 60 : 25 * 60)
                        }}
                      >
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Reset
                      </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                      <Button
                        variant="outline"
                        className="rounded-full px-4"
                        onClick={() => {
                          setTimerRunning(false)
                          setIsBreak(!isBreak)
                          setTimerSeconds(!isBreak ? 5 * 60 : 25 * 60)
                        }}
                      >
                        <SkipForward className="w-4 h-4 mr-2" />
                        Skip
                      </Button>
                    </motion.div>
                  </div>

                  <div className="flex justify-center gap-6">
                    {[1, 2, 3, 4].map((i) => (
                      <motion.div
                        key={i}
                        className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                        style={{
                          background: i <= pomodoroCount ? "linear-gradient(135deg, #8b5cf6, #f472b6)" : "rgba(139,92,246,0.08)",
                          color: i <= pomodoroCount ? "white" : "#6b7280",
                        }}
                        whileHover={{ scale: 1.2 }}
                      >
                        {i <= pomodoroCount ? <Check className="w-4 h-4" /> : i}
                      </motion.div>
                    ))}
                  </div>
                  <p className="text-center text-xs mt-3" style={{ color: "#6b7280" }}>
                    {pomodoroCount}/4 pomodoros completed — {4 - pomodoroCount} to go for a long break! 🎉
                  </p>
                </motion.div>
              </TabsContent>

              {/* SETTINGS TAB */}
              <TabsContent value="settings" key="settings">
                <motion.div
                  variants={staggerContainer}
                  initial="initial"
                  animate="animate"
                  className="grid md:grid-cols-2 gap-4"
                >
                  <motion.div variants={staggerChild}>
                    <Card className="card-border-purple bg-white/80 backdrop-blur-sm" style={{ borderColor: "transparent" }}>
                      <CardHeader>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "rgba(139,92,246,0.1)" }}>
                            <Key className="w-4 h-4" style={{ color: "#8b5cf6" }} />
                          </div>
                          <CardTitle className="candy-heading text-base font-bold" style={{ color: "#1e1b4b" }}>
                            AI Provider
                          </CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label className="text-xs mb-1.5" style={{ color: "#6b7280" }}>Provider</Label>
                          <Select defaultValue="openai">
                            <SelectTrigger className="rounded-xl w-full" style={{ borderColor: "rgba(139,92,246,0.2)" }}>
                              <SelectValue placeholder="Select provider" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="openai">🤖 OpenAI (GPT-4)</SelectItem>
                              <SelectItem value="anthropic">🧠 Anthropic (Claude)</SelectItem>
                              <SelectItem value="gemini">✨ Google (Gemini)</SelectItem>
                              <SelectItem value="local">💻 Local (Ollama)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-xs mb-1.5" style={{ color: "#6b7280" }}>API Key</Label>
                          <Input
                            type="password"
                            placeholder="sk-..."
                            className="rounded-xl"
                            style={{ borderColor: "rgba(139,92,246,0.2)" }}
                          />
                        </div>
                        <div>
                          <Label className="text-xs mb-2" style={{ color: "#6b7280" }}>Temperature</Label>
                          <Slider defaultValue={[70]} max={100} />
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div variants={staggerChild}>
                    <Card className="card-border-pink bg-white/80 backdrop-blur-sm" style={{ borderColor: "transparent" }}>
                      <CardHeader>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "rgba(244,114,182,0.1)" }}>
                            <Palette className="w-4 h-4" style={{ color: "#f472b6" }} />
                          </div>
                          <CardTitle className="candy-heading text-base font-bold" style={{ color: "#1e1b4b" }}>
                            Personality & Style
                          </CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label className="text-xs mb-1.5" style={{ color: "#6b7280" }}>Tutor Personality</Label>
                          <Select defaultValue="friendly">
                            <SelectTrigger className="rounded-xl w-full" style={{ borderColor: "rgba(244,114,182,0.2)" }}>
                              <SelectValue placeholder="Select personality" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="friendly">😊 Friendly & Encouraging</SelectItem>
                              <SelectItem value="strict">📏 Strict & Focused</SelectItem>
                              <SelectItem value="socratic">🤔 Socratic Method</SelectItem>
                              <SelectItem value="fun">🎉 Fun & Playful</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <Label className="text-xs" style={{ color: "#6b7280" }}>
                              <Volume2 className="w-3.5 h-3.5 inline mr-1.5" />
                              Sound Effects
                            </Label>
                            <Switch checked={soundEnabled} onCheckedChange={setSoundEnabled} />
                          </div>
                          <div className="flex items-center justify-between">
                            <Label className="text-xs" style={{ color: "#6b7280" }}>
                              <Moon className="w-3.5 h-3.5 inline mr-1.5" />
                              Dark Mode
                            </Label>
                            <Switch checked={darkMode} onCheckedChange={setDarkMode} />
                          </div>
                          <div className="flex items-center justify-between">
                            <Label className="text-xs" style={{ color: "#6b7280" }}>
                              <Heart className="w-3.5 h-3.5 inline mr-1.5" />
                              Emoji Reactions
                            </Label>
                            <Switch defaultChecked />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div variants={staggerChild} className="md:col-span-2">
                    <Card className="card-border-green bg-white/80 backdrop-blur-sm" style={{ borderColor: "transparent" }}>
                      <CardHeader>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "rgba(52,211,153,0.1)" }}>
                            <Sparkles className="w-4 h-4" style={{ color: "#34d399" }} />
                          </div>
                          <CardTitle className="candy-heading text-base font-bold" style={{ color: "#1e1b4b" }}>
                            Custom Instructions
                          </CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <Textarea
                          placeholder="Tell your AI tutor how you like to learn! e.g., 'Explain things with analogies' or 'Quiz me after every section'..."
                          className="rounded-xl min-h-[100px]"
                          style={{ borderColor: "rgba(52,211,153,0.2)" }}
                        />
                        <div className="flex justify-end mt-3">
                          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Button
                              className="rounded-full px-6"
                              style={{ background: "linear-gradient(135deg, #34d399, #60a5fa)", border: "none" }}
                            >
                              <Check className="w-4 h-4 mr-2" />
                              Save Preferences
                            </Button>
                          </motion.div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </motion.div>
              </TabsContent>
            </AnimatePresence>
          </Tabs>
        </main>

        <footer className="text-center py-6 relative z-10">
          <p className="text-xs" style={{ color: "#6b7280" }}>
            Made with 💜 by OpenStudy — Happy studying! 🎓
          </p>
        </footer>
      </div>
    </>
  )
}
