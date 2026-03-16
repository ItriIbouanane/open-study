"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  BookOpen,
  Layers,
  HelpCircle,
  MessageCircle,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  Send,
  Sparkles,
  Brain,
  Clock,
  Target,
  TrendingUp,
  Check,
  X,
  RotateCcw,
  Zap,
  FileText,
  Star,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";

const fadeIn = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.5, ease: "easeOut" as const },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.08 } },
} as const;

const summaryInsights = [
  {
    title: "Core Concept",
    content:
      "Neural networks learn hierarchical representations through layers of nonlinear transformations, enabling pattern recognition in complex datasets.",
  },
  {
    title: "Key Mechanism",
    content:
      "Backpropagation computes gradients via the chain rule, allowing the network to update weights and minimize the loss function iteratively.",
  },
  {
    title: "Architecture",
    content:
      "Transformer models use self-attention to weigh input relevance, replacing recurrence with parallelizable computations for sequence tasks.",
  },
];

const flashcards = [
  {
    front: "What is gradient descent?",
    back: "An optimization algorithm that iteratively adjusts parameters in the direction of steepest decrease of the loss function.",
  },
  {
    front: "Define attention mechanism",
    back: "A technique that computes weighted sums of values based on query-key compatibility, enabling models to focus on relevant inputs.",
  },
  {
    front: "What is regularization?",
    back: "Techniques like L1/L2 penalties or dropout that constrain model complexity to prevent overfitting on training data.",
  },
  {
    front: "Explain embedding layers",
    back: "Learned dense vector representations that map discrete tokens into continuous vector spaces, capturing semantic relationships.",
  },
];

const quizQuestions = [
  {
    question: "Which activation function solves the vanishing gradient problem?",
    options: ["Sigmoid", "ReLU", "Tanh", "Softmax"],
    correct: 1,
  },
  {
    question: "What does the 'T' in GPT stand for?",
    options: ["Training", "Transformer", "Transfer", "Tensor"],
    correct: 1,
  },
  {
    question: "Batch normalization primarily helps with:",
    options: [
      "Data augmentation",
      "Internal covariate shift",
      "Memory usage",
      "Tokenization",
    ],
    correct: 1,
  },
];

const chatMessages = [
  {
    role: "user" as const,
    content: "Can you explain how self-attention works in transformers?",
  },
  {
    role: "assistant" as const,
    content:
      "Self-attention computes three vectors for each token — Query, Key, and Value. The attention score between tokens is the dot product of Query and Key vectors, scaled and passed through softmax. This score determines how much each token attends to every other token, producing a weighted sum of Value vectors as output.",
  },
  {
    role: "user" as const,
    content: "Why is the scaling factor important?",
  },
  {
    role: "assistant" as const,
    content:
      "The scaling factor (1/√d_k) prevents dot products from growing too large in high dimensions. Without it, softmax would push probabilities toward extremes — nearly 0 or 1 — resulting in vanishingly small gradients and unstable training.",
  },
];

const analyticsData = {
  weeklyStudy: [65, 42, 78, 55, 90, 72, 85],
  days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  topicMastery: [
    { topic: "Neural Networks", mastery: 87 },
    { topic: "Transformers", mastery: 72 },
    { topic: "Optimization", mastery: 65 },
    { topic: "Regularization", mastery: 91 },
  ],
};

export default function OpenStudyV4() {
  const [activeTab, setActiveTab] = useState("summary");
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [chatInput, setChatInput] = useState("");
  const [toneValue, setToneValue] = useState([50]);
  const [depthValue, setDepthValue] = useState([70]);
  const [darkMode, setDarkMode] = useState(false);
  const [autoSave, setAutoSave] = useState(true);

  const maxBar = Math.max(...analyticsData.weeklyStudy);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=IBM+Plex+Sans:wght@300;400;500;600&display=swap');

        @keyframes aurora {
          0% { background-position: 0% 50%; }
          25% { background-position: 50% 100%; }
          50% { background-position: 100% 50%; }
          75% { background-position: 50% 0%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }

        .aurora-bg {
          background: linear-gradient(
            135deg,
            rgba(99, 102, 241, 0.06) 0%,
            rgba(6, 182, 212, 0.04) 25%,
            rgba(52, 211, 153, 0.03) 50%,
            rgba(167, 139, 250, 0.05) 75%,
            rgba(99, 102, 241, 0.06) 100%
          );
          background-size: 400% 400%;
          animation: aurora 20s ease infinite;
        }

        .glass {
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(99, 102, 241, 0.1);
        }

        .glass-strong {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(99, 102, 241, 0.08);
        }

        .font-heading {
          font-family: 'Outfit', sans-serif;
        }

        .font-body {
          font-family: 'IBM Plex Sans', sans-serif;
        }
      `}</style>

      <div
        className="aurora-bg font-body relative min-h-screen"
        style={{ backgroundColor: "#f8fafb", color: "#1e293b" }}
      >
        {/* Subtle aurora orbs */}
        <div
          className="pointer-events-none fixed inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="absolute -top-32 -left-32 h-96 w-96 rounded-full opacity-30 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(99,102,241,0.15), transparent 70%)",
              animation: "float 12s ease-in-out infinite",
            }}
          />
          <div
            className="absolute top-1/3 -right-24 h-80 w-80 rounded-full opacity-20 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(6,182,212,0.15), transparent 70%)",
              animation: "float 15s ease-in-out infinite 3s",
            }}
          />
          <div
            className="absolute -bottom-20 left-1/3 h-72 w-72 rounded-full opacity-25 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(52,211,153,0.12), transparent 70%)",
              animation: "float 18s ease-in-out infinite 6s",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-8">
          {/* Header */}
          <motion.header
            className="mb-8"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-xl"
                  style={{
                    background:
                      "linear-gradient(135deg, #6366f1, #06b6d4)",
                  }}
                >
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <h1
                  className="font-heading text-xl font-semibold tracking-tight"
                  style={{ color: "#1e293b" }}
                >
                  OpenStudy
                </h1>
                <Badge variant="secondary" className="font-heading text-[10px] font-medium">
                  v4
                </Badge>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="font-body gap-1.5 text-xs font-normal" style={{ color: "#94a3b8" }}>
                  <FileText className="h-3 w-3" />
                  neural_networks.pdf
                </Badge>
              </div>
            </div>

            {/* Upload area */}
            <motion.div
              className="glass mt-6 flex cursor-pointer flex-col items-center justify-center rounded-2xl px-6 py-8 transition-all hover:shadow-sm"
              style={{
                borderStyle: "dashed",
                borderWidth: "1.5px",
                borderColor: "rgba(99, 102, 241, 0.2)",
              }}
              whileHover={{ scale: 1.005 }}
              transition={{ duration: 0.3 }}
            >
              <div
                className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(99,102,241,0.1), rgba(6,182,212,0.1))",
                }}
              >
                <Upload
                  className="h-5 w-5"
                  style={{ color: "#6366f1" }}
                />
              </div>
              <p
                className="font-heading text-sm font-medium"
                style={{ color: "#1e293b" }}
              >
                Drop your study material here
              </p>
              <p className="mt-1 text-xs" style={{ color: "#94a3b8" }}>
                PDF, DOCX, TXT — or paste text directly
              </p>
            </motion.div>
          </motion.header>

          {/* Main Content */}
          <motion.div
            className="flex-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Tabs
              value={activeTab}
              onValueChange={(val) => setActiveTab(val as string)}
            >
              <TabsList variant="line" className="mb-6 gap-0.5">
                {[
                  { value: "summary", icon: BookOpen, label: "Summary" },
                  { value: "flashcards", icon: Layers, label: "Flash Cards" },
                  { value: "quiz", icon: HelpCircle, label: "Quiz" },
                  { value: "tutor", icon: MessageCircle, label: "AI Tutor" },
                  { value: "analytics", icon: BarChart3, label: "Analytics" },
                  { value: "settings", icon: Settings, label: "Settings" },
                ].map((tab) => (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className="font-heading gap-1.5 px-3 py-2 text-xs font-medium tracking-wide"
                  >
                    <tab.icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              <AnimatePresence mode="wait">
                {/* ── Summary ── */}
                <TabsContent value="summary">
                  <motion.div {...fadeIn} key="summary">
                    <motion.div variants={stagger} initial="initial" animate="animate" className="space-y-5">
                      <div>
                        <h2
                          className="font-heading text-lg font-semibold"
                          style={{ color: "#1e293b" }}
                        >
                          Key Insights
                        </h2>
                        <p className="mt-1 text-sm" style={{ color: "#94a3b8" }}>
                          Extracted from your study material
                        </p>
                      </div>

                      <div className="grid gap-4 md:grid-cols-3">
                        {summaryInsights.map((insight, i) => (
                          <motion.div
                            key={insight.title}
                            variants={fadeIn}
                            whileHover={{ y: -3 }}
                            transition={{ duration: 0.3 }}
                          >
                            <Card
                              className="glass h-full border-0 shadow-none"
                              style={{ borderRadius: "16px" }}
                            >
                              <CardHeader>
                                <div className="flex items-center gap-2">
                                  <div
                                    className="flex h-6 w-6 items-center justify-center rounded-lg text-xs font-semibold text-white"
                                    style={{
                                      background: [
                                        "linear-gradient(135deg, #6366f1, #a78bfa)",
                                        "linear-gradient(135deg, #06b6d4, #34d399)",
                                        "linear-gradient(135deg, #a78bfa, #6366f1)",
                                      ][i],
                                    }}
                                  >
                                    {i + 1}
                                  </div>
                                  <CardTitle className="font-heading text-sm font-semibold">
                                    {insight.title}
                                  </CardTitle>
                                </div>
                              </CardHeader>
                              <CardContent>
                                <p
                                  className="text-[13px] leading-relaxed"
                                  style={{ color: "#475569" }}
                                >
                                  {insight.content}
                                </p>
                              </CardContent>
                            </Card>
                          </motion.div>
                        ))}
                      </div>

                      <Card
                        className="glass border-0 shadow-none"
                        style={{ borderRadius: "16px" }}
                      >
                        <CardHeader>
                          <CardTitle className="font-heading text-sm font-semibold">
                            Full Summary
                          </CardTitle>
                          <CardDescription className="text-xs">
                            Comprehensive overview of neural network fundamentals
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <p
                            className="text-[13px] leading-[1.8]"
                            style={{ color: "#475569" }}
                          >
                            Neural networks are computational models inspired by biological
                            neural structures. They consist of interconnected layers of
                            artificial neurons that process information through weighted
                            connections. Modern architectures like Transformers have
                            revolutionized the field by introducing self-attention mechanisms,
                            enabling models to capture long-range dependencies without
                            recurrence. Training involves backpropagation — computing
                            gradients through the chain rule — and optimization algorithms
                            like Adam that adaptively adjust learning rates. Regularization
                            techniques such as dropout, weight decay, and batch normalization
                            help prevent overfitting and stabilize training dynamics.
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </motion.div>
                </TabsContent>

                {/* ── Flash Cards ── */}
                <TabsContent value="flashcards">
                  <motion.div {...fadeIn} key="flashcards">
                    <div className="flex flex-col items-center">
                      <div className="mb-4 flex items-center gap-2">
                        <span className="text-xs font-medium" style={{ color: "#94a3b8" }}>
                          {cardIndex + 1} / {flashcards.length}
                        </span>
                        <div className="flex gap-1">
                          {flashcards.map((_, i) => (
                            <div
                              key={i}
                              className="h-1 w-6 rounded-full transition-all"
                              style={{
                                background:
                                  i === cardIndex
                                    ? "linear-gradient(90deg, #6366f1, #06b6d4)"
                                    : "rgba(99,102,241,0.12)",
                              }}
                            />
                          ))}
                        </div>
                      </div>

                      <motion.div
                        className="glass-strong w-full max-w-lg cursor-pointer rounded-2xl p-8 text-center"
                        onClick={() => setFlipped(!flipped)}
                        whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(99,102,241,0.08)" }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        style={{ minHeight: "220px" }}
                      >
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={flipped ? "back" : "front"}
                            initial={{ opacity: 0, rotateX: -15 }}
                            animate={{ opacity: 1, rotateX: 0 }}
                            exit={{ opacity: 0, rotateX: 15 }}
                            transition={{ duration: 0.4 }}
                            className="flex h-full flex-col items-center justify-center"
                            style={{ minHeight: "160px" }}
                          >
                            <Badge
                              variant="secondary"
                              className="mb-4 text-[10px]"
                              style={{
                                color: flipped ? "#06b6d4" : "#6366f1",
                              }}
                            >
                              {flipped ? "Answer" : "Question"}
                            </Badge>
                            <p
                              className="font-heading text-base font-medium leading-relaxed"
                              style={{ color: "#1e293b" }}
                            >
                              {flipped
                                ? flashcards[cardIndex]!.back
                                : flashcards[cardIndex]!.front}
                            </p>
                            <p
                              className="mt-4 text-[11px]"
                              style={{ color: "#94a3b8" }}
                            >
                              {flipped ? "Click to see question" : "Click to reveal answer"}
                            </p>
                          </motion.div>
                        </AnimatePresence>
                      </motion.div>

                      <div className="mt-6 flex items-center gap-3">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => {
                            setCardIndex(Math.max(0, cardIndex - 1));
                            setFlipped(false);
                          }}
                          disabled={cardIndex === 0}
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => {
                            setFlipped(false);
                            setCardIndex(0);
                          }}
                        >
                          <RotateCcw className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => {
                            setCardIndex(
                              Math.min(flashcards.length - 1, cardIndex + 1)
                            );
                            setFlipped(false);
                          }}
                          disabled={cardIndex === flashcards.length - 1}
                        >
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                </TabsContent>

                {/* ── Quiz ── */}
                <TabsContent value="quiz">
                  <motion.div {...fadeIn} key="quiz" className="mx-auto max-w-xl">
                    <div className="mb-6 flex items-center justify-between">
                      <div>
                        <h2 className="font-heading text-base font-semibold" style={{ color: "#1e293b" }}>
                          Question {quizIndex + 1} of {quizQuestions.length}
                        </h2>
                        <p className="mt-0.5 text-xs" style={{ color: "#94a3b8" }}>
                          Test your understanding
                        </p>
                      </div>
                      <Progress value={((quizIndex + 1) / quizQuestions.length) * 100} className="w-24" />
                    </div>

                    <Card
                      className="glass border-0 shadow-none"
                      style={{ borderRadius: "16px" }}
                    >
                      <CardContent className="pt-6">
                        <p
                          className="font-heading mb-6 text-base font-medium"
                          style={{ color: "#1e293b" }}
                        >
                          {quizQuestions[quizIndex]!.question}
                        </p>
                        <div className="space-y-3">
                          {quizQuestions[quizIndex]!.options.map((opt, i) => {
                            const isSelected = selectedAnswer === i;
                            const isCorrect = i === quizQuestions[quizIndex]!.correct;
                            const showResult = selectedAnswer !== null;

                            let borderColor = "rgba(99,102,241,0.1)";
                            let bg = "rgba(255,255,255,0.5)";
                            if (showResult && isCorrect) {
                              borderColor = "#34d399";
                              bg = "rgba(52,211,153,0.08)";
                            } else if (showResult && isSelected && !isCorrect) {
                              borderColor = "#f87171";
                              bg = "rgba(248,113,113,0.06)";
                            } else if (isSelected) {
                              borderColor = "#6366f1";
                              bg = "rgba(99,102,241,0.06)";
                            }

                            return (
                              <motion.button
                                key={i}
                                className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition-all"
                                style={{
                                  border: `1.5px solid ${borderColor}`,
                                  background: bg,
                                  color: "#1e293b",
                                }}
                                onClick={() =>
                                  selectedAnswer === null && setSelectedAnswer(i)
                                }
                                whileHover={
                                  selectedAnswer === null ? { x: 4 } : {}
                                }
                                transition={{ duration: 0.2 }}
                              >
                                <span
                                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-medium"
                                  style={{
                                    background:
                                      showResult && isCorrect
                                        ? "#34d399"
                                        : showResult && isSelected
                                          ? "#f87171"
                                          : "rgba(99,102,241,0.08)",
                                    color:
                                      showResult && (isCorrect || isSelected)
                                        ? "#fff"
                                        : "#6366f1",
                                  }}
                                >
                                  {showResult && isCorrect ? (
                                    <Check className="h-3.5 w-3.5" />
                                  ) : showResult && isSelected ? (
                                    <X className="h-3.5 w-3.5" />
                                  ) : (
                                    String.fromCharCode(65 + i)
                                  )}
                                </span>
                                <span className="font-body">{opt}</span>
                              </motion.button>
                            );
                          })}
                        </div>

                        {selectedAnswer !== null && (
                          <motion.div
                            className="mt-5 flex justify-end"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.4 }}
                          >
                            <Button
                              variant="outline"
                              className="font-heading gap-1.5 text-xs"
                              onClick={() => {
                                setSelectedAnswer(null);
                                setQuizIndex((quizIndex + 1) % quizQuestions.length);
                              }}
                            >
                              Next Question
                              <ChevronRight className="h-3.5 w-3.5" />
                            </Button>
                          </motion.div>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                </TabsContent>

                {/* ── AI Tutor ── */}
                <TabsContent value="tutor">
                  <motion.div {...fadeIn} key="tutor" className="mx-auto max-w-2xl">
                    <Card
                      className="glass flex flex-col border-0 shadow-none"
                      style={{ borderRadius: "16px", height: "480px" }}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-center gap-2">
                          <div
                            className="flex h-7 w-7 items-center justify-center rounded-lg"
                            style={{
                              background:
                                "linear-gradient(135deg, #6366f1, #06b6d4)",
                            }}
                          >
                            <Brain className="h-4 w-4 text-white" />
                          </div>
                          <div>
                            <CardTitle className="font-heading text-sm font-semibold">
                              AI Tutor
                            </CardTitle>
                            <CardDescription className="text-[11px]">
                              Ask anything about your material
                            </CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <Separator />
                      <ScrollArea className="flex-1 px-4 py-4">
                        <div className="space-y-4">
                          {chatMessages.map((msg, i) => (
                            <motion.div
                              key={i}
                              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                duration: 0.4,
                                delay: i * 0.1,
                              }}
                            >
                              <div
                                className="max-w-[80%] rounded-2xl px-4 py-3 text-[13px] leading-relaxed"
                                style={{
                                  background:
                                    msg.role === "user"
                                      ? "linear-gradient(135deg, #6366f1, #818cf8)"
                                      : "rgba(255,255,255,0.8)",
                                  color:
                                    msg.role === "user" ? "#fff" : "#1e293b",
                                  border:
                                    msg.role === "assistant"
                                      ? "1px solid rgba(99,102,241,0.1)"
                                      : "none",
                                  backdropFilter:
                                    msg.role === "assistant"
                                      ? "blur(12px)"
                                      : "none",
                                }}
                              >
                                {msg.content}
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </ScrollArea>
                      <Separator />
                      <div className="flex items-center gap-2 p-4">
                        <Input
                          placeholder="Ask a question..."
                          value={chatInput}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            setChatInput(e.target.value)
                          }
                          className="font-body flex-1 border-0 bg-white/60 text-sm shadow-none backdrop-blur-sm"
                          style={{ borderRadius: "12px" }}
                        />
                        <Button
                          size="icon"
                          className="shrink-0 rounded-xl"
                          style={{
                            background:
                              "linear-gradient(135deg, #6366f1, #06b6d4)",
                          }}
                        >
                          <Send className="h-4 w-4" />
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                </TabsContent>

                {/* ── Analytics ── */}
                <TabsContent value="analytics">
                  <motion.div {...fadeIn} key="analytics">
                    <motion.div variants={stagger} initial="initial" animate="animate" className="space-y-5">
                      {/* Stats row */}
                      <div className="grid gap-4 sm:grid-cols-4">
                        {[
                          { icon: Clock, label: "Study Time", value: "12.5h", sub: "This week" },
                          { icon: Target, label: "Accuracy", value: "84%", sub: "Quiz avg" },
                          { icon: Zap, label: "Streak", value: "7 days", sub: "Current" },
                          { icon: Star, label: "Cards Mastered", value: "28", sub: "Of 36" },
                        ].map((stat) => (
                          <motion.div key={stat.label} variants={fadeIn}>
                            <Card
                              className="glass border-0 shadow-none"
                              style={{ borderRadius: "16px" }}
                            >
                              <CardContent className="flex items-center gap-3 pt-4">
                                <div
                                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                                  style={{
                                    background:
                                      "linear-gradient(135deg, rgba(99,102,241,0.1), rgba(6,182,212,0.1))",
                                  }}
                                >
                                  <stat.icon
                                    className="h-4 w-4"
                                    style={{ color: "#6366f1" }}
                                  />
                                </div>
                                <div>
                                  <p
                                    className="font-heading text-lg font-semibold"
                                    style={{ color: "#1e293b" }}
                                  >
                                    {stat.value}
                                  </p>
                                  <p className="text-[11px]" style={{ color: "#94a3b8" }}>
                                    {stat.sub}
                                  </p>
                                </div>
                              </CardContent>
                            </Card>
                          </motion.div>
                        ))}
                      </div>

                      <div className="grid gap-4 md:grid-cols-2">
                        {/* Weekly bar chart */}
                        <Card
                          className="glass border-0 shadow-none"
                          style={{ borderRadius: "16px" }}
                        >
                          <CardHeader>
                            <CardTitle className="font-heading text-sm font-semibold">
                              Weekly Activity
                            </CardTitle>
                            <CardDescription className="text-xs">
                              Minutes studied per day
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="flex items-end justify-between gap-2" style={{ height: "140px" }}>
                              {analyticsData.weeklyStudy.map((val, i) => (
                                <div key={i} className="flex flex-1 flex-col items-center gap-2">
                                  <motion.div
                                    className="w-full rounded-lg"
                                    style={{
                                      background:
                                        "linear-gradient(to top, #6366f1, #06b6d4)",
                                      opacity: 0.8,
                                    }}
                                    initial={{ height: 0 }}
                                    animate={{
                                      height: `${(val / maxBar) * 110}px`,
                                    }}
                                    transition={{
                                      duration: 0.7,
                                      delay: i * 0.08,
                                      ease: "easeOut",
                                    }}
                                  />
                                  <span
                                    className="text-[10px] font-medium"
                                    style={{ color: "#94a3b8" }}
                                  >
                                    {analyticsData.days[i]}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>

                        {/* Topic mastery */}
                        <Card
                          className="glass border-0 shadow-none"
                          style={{ borderRadius: "16px" }}
                        >
                          <CardHeader>
                            <CardTitle className="font-heading text-sm font-semibold">
                              Topic Mastery
                            </CardTitle>
                            <CardDescription className="text-xs">
                              Comprehension by subject area
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="flex items-center justify-center py-4">
                              <div className="relative">
                                <svg width="120" height="120" viewBox="0 0 120 120">
                                  <circle
                                    cx="60"
                                    cy="60"
                                    r="48"
                                    fill="none"
                                    stroke="rgba(99,102,241,0.08)"
                                    strokeWidth="8"
                                  />
                                  <motion.circle
                                    cx="60"
                                    cy="60"
                                    r="48"
                                    fill="none"
                                    stroke="url(#auroraGrad)"
                                    strokeWidth="8"
                                    strokeLinecap="round"
                                    strokeDasharray={2 * Math.PI * 48}
                                    initial={{
                                      strokeDashoffset: 2 * Math.PI * 48,
                                    }}
                                    animate={{
                                      strokeDashoffset:
                                        2 * Math.PI * 48 * (1 - 0.79),
                                    }}
                                    transition={{
                                      duration: 1.2,
                                      ease: "easeOut",
                                    }}
                                    transform="rotate(-90 60 60)"
                                  />
                                  <defs>
                                    <linearGradient
                                      id="auroraGrad"
                                      x1="0%"
                                      y1="0%"
                                      x2="100%"
                                      y2="100%"
                                    >
                                      <stop offset="0%" stopColor="#6366f1" />
                                      <stop offset="50%" stopColor="#06b6d4" />
                                      <stop offset="100%" stopColor="#34d399" />
                                    </linearGradient>
                                  </defs>
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                  <span
                                    className="font-heading text-2xl font-semibold"
                                    style={{ color: "#1e293b" }}
                                  >
                                    79%
                                  </span>
                                  <span
                                    className="text-[10px]"
                                    style={{ color: "#94a3b8" }}
                                  >
                                    Overall
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="mt-2 space-y-3">
                              {analyticsData.topicMastery.map((t) => (
                                <div key={t.topic} className="flex items-center gap-3">
                                  <span
                                    className="w-28 shrink-0 truncate text-xs font-medium"
                                    style={{ color: "#475569" }}
                                  >
                                    {t.topic}
                                  </span>
                                  <div className="flex-1">
                                    <div
                                      className="h-1.5 overflow-hidden rounded-full"
                                      style={{
                                        background: "rgba(99,102,241,0.08)",
                                      }}
                                    >
                                      <motion.div
                                        className="h-full rounded-full"
                                        style={{
                                          background:
                                            "linear-gradient(90deg, #6366f1, #06b6d4)",
                                        }}
                                        initial={{ width: 0 }}
                                        animate={{
                                          width: `${t.mastery}%`,
                                        }}
                                        transition={{
                                          duration: 0.8,
                                          ease: "easeOut",
                                        }}
                                      />
                                    </div>
                                  </div>
                                  <span
                                    className="w-8 text-right text-[11px] font-medium tabular-nums"
                                    style={{ color: "#94a3b8" }}
                                  >
                                    {t.mastery}%
                                  </span>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </div>

                      {/* Trend line */}
                      <Card
                        className="glass border-0 shadow-none"
                        style={{ borderRadius: "16px" }}
                      >
                        <CardHeader>
                          <div className="flex items-center gap-2">
                            <TrendingUp className="h-4 w-4" style={{ color: "#6366f1" }} />
                            <CardTitle className="font-heading text-sm font-semibold">
                              Progress Trend
                            </CardTitle>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <svg
                            viewBox="0 0 600 80"
                            className="w-full"
                            style={{ height: "80px" }}
                          >
                            <defs>
                              <linearGradient
                                id="trendFill"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                              >
                                <stop
                                  offset="0%"
                                  stopColor="#6366f1"
                                  stopOpacity="0.15"
                                />
                                <stop
                                  offset="100%"
                                  stopColor="#6366f1"
                                  stopOpacity="0"
                                />
                              </linearGradient>
                            </defs>
                            <path
                              d="M0 70 Q50 60 100 55 T200 40 T300 35 T400 25 T500 20 T600 10"
                              fill="none"
                              stroke="#6366f1"
                              strokeWidth="2"
                              strokeLinecap="round"
                            />
                            <path
                              d="M0 70 Q50 60 100 55 T200 40 T300 35 T400 25 T500 20 T600 10 V80 H0 Z"
                              fill="url(#trendFill)"
                            />
                          </svg>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </motion.div>
                </TabsContent>

                {/* ── Settings ── */}
                <TabsContent value="settings">
                  <motion.div {...fadeIn} key="settings" className="mx-auto max-w-xl">
                    <Card
                      className="glass border-0 shadow-none"
                      style={{ borderRadius: "16px" }}
                    >
                      <CardHeader>
                        <CardTitle className="font-heading text-base font-semibold">
                          Configuration
                        </CardTitle>
                        <CardDescription className="text-xs">
                          Customize your study experience
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        {/* Provider */}
                        <div className="space-y-2">
                          <Label className="font-heading text-xs font-medium">
                            AI Provider
                          </Label>
                          <Select defaultValue="openai">
                            <SelectTrigger className="glass w-full border-0 shadow-none">
                              <SelectValue placeholder="Select provider" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="openai">OpenAI</SelectItem>
                              <SelectItem value="anthropic">Anthropic</SelectItem>
                              <SelectItem value="gemini">Google Gemini</SelectItem>
                              <SelectItem value="local">Local (Ollama)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        {/* API Key */}
                        <div className="space-y-2">
                          <Label className="font-heading text-xs font-medium">
                            API Key
                          </Label>
                          <Input
                            type="password"
                            placeholder="sk-••••••••••••••••"
                            className="glass border-0 font-mono text-sm shadow-none"
                          />
                          <p className="text-[11px]" style={{ color: "#94a3b8" }}>
                            Your key is stored locally and never sent to our servers
                          </p>
                        </div>

                        <Separator />

                        {/* Tone slider */}
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <Label className="font-heading text-xs font-medium">
                              Explanation Tone
                            </Label>
                            <span
                              className="text-[11px] tabular-nums"
                              style={{ color: "#94a3b8" }}
                            >
                              {toneValue[0]! < 33
                                ? "Simple"
                                : toneValue[0]! < 66
                                  ? "Balanced"
                                  : "Technical"}
                            </span>
                          </div>
                          <Slider
                            value={toneValue}
                            onValueChange={(v) => setToneValue(Array.isArray(v) ? [...v] : [v])}
                            min={0}
                            max={100}
                          />
                          <div
                            className="flex justify-between text-[10px]"
                            style={{ color: "#94a3b8" }}
                          >
                            <span>Simple</span>
                            <span>Technical</span>
                          </div>
                        </div>

                        {/* Depth slider */}
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <Label className="font-heading text-xs font-medium">
                              Response Depth
                            </Label>
                            <span
                              className="text-[11px] tabular-nums"
                              style={{ color: "#94a3b8" }}
                            >
                              {depthValue[0]}%
                            </span>
                          </div>
                          <Slider
                            value={depthValue}
                            onValueChange={(v) => setDepthValue(Array.isArray(v) ? [...v] : [v])}
                            min={0}
                            max={100}
                          />
                        </div>

                        <Separator />

                        {/* Toggles */}
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <Label className="font-heading text-xs font-medium">
                                Dark Mode
                              </Label>
                              <p className="text-[11px]" style={{ color: "#94a3b8" }}>
                                Switch to dark theme
                              </p>
                            </div>
                            <Switch
                              checked={darkMode}
                              onCheckedChange={setDarkMode}
                            />
                          </div>
                          <div className="flex items-center justify-between">
                            <div>
                              <Label className="font-heading text-xs font-medium">
                                Auto-save Progress
                              </Label>
                              <p className="text-[11px]" style={{ color: "#94a3b8" }}>
                                Automatically save your study sessions
                              </p>
                            </div>
                            <Switch
                              checked={autoSave}
                              onCheckedChange={setAutoSave}
                            />
                          </div>
                        </div>

                        <Separator />

                        {/* Study prompt */}
                        <div className="space-y-2">
                          <Label className="font-heading text-xs font-medium">
                            Custom Study Prompt
                          </Label>
                          <Textarea
                            placeholder="Add custom instructions for the AI tutor..."
                            className="glass min-h-[80px] resize-none border-0 text-sm shadow-none"
                          />
                        </div>

                        <div className="flex justify-end pt-2">
                          <Button
                            className="font-heading gap-1.5 rounded-xl text-xs"
                            style={{
                              background:
                                "linear-gradient(135deg, #6366f1, #06b6d4)",
                            }}
                          >
                            <Check className="h-3.5 w-3.5" />
                            Save Settings
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </TabsContent>
              </AnimatePresence>
            </Tabs>
          </motion.div>

          {/* Footer */}
          <motion.footer
            className="mt-12 pb-4 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <p className="text-[11px]" style={{ color: "#94a3b8" }}>
              OpenStudy v4 — Aurora Minimal
            </p>
          </motion.footer>
        </div>
      </div>
    </>
  );
}
