import React from "react";
import {
  UploadCloud,
  BookOpen,
  Layers,
  Target,
  Settings,
  Zap,
  ArrowRight,
  Sparkles,
  FileText,
  Bot,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
import { Switch } from "@/components/ui/switch";

export default function GlassMorphicStudyApp() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 font-sans text-slate-100 selection:bg-indigo-500/30">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-indigo-600/20 blur-[120px]" />
      <div className="absolute right-[-10%] bottom-[-10%] h-[600px] w-[600px] rounded-full bg-fuchsia-600/20 blur-[150px]" />
      <div className="absolute top-[40%] left-[60%] h-[300px] w-[300px] rounded-full bg-cyan-500/10 blur-[90px]" />

      <div className="relative z-10 mx-auto max-w-7xl p-6 md:p-12">
        <header className="mb-16 flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 p-2 shadow-[0_0_20px_rgba(99,102,241,0.5)]">
              <Sparkles size={24} className="text-white" />
            </div>
            <h1 className="bg-gradient-to-r from-indigo-200 to-fuchsia-200 bg-clip-text text-2xl font-light tracking-widest text-transparent">
              Open<span className="font-semibold text-white">Study</span>
            </h1>
          </div>
          <button className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 px-6 py-2.5 transition-all hover:bg-white/10">
            <span className="relative z-10 flex items-center gap-2 text-sm font-medium tracking-wide">
              <UploadCloud size={16} /> New Material
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-fuchsia-500/20 opacity-0 transition-opacity group-hover:opacity-100" />
          </button>
        </header>

        <main className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <section className="flex flex-col gap-6 lg:col-span-3">
            {/* Upload Area */}
            <div className="group relative flex cursor-pointer flex-col items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 text-center shadow-2xl backdrop-blur-xl transition-all hover:bg-white/[0.07]">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-indigo-500/5 opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5 shadow-[0_0_30px_rgba(255,255,255,0.05)] transition-transform duration-500 group-hover:scale-110">
                <UploadCloud
                  size={28}
                  className="text-indigo-300"
                  strokeWidth={1.5}
                />
              </div>
              <h2 className="mb-1 text-lg font-medium text-slate-200">
                Import Document
              </h2>
              <p className="mb-6 text-xs text-slate-400">
                PDF, PPTX, or DOCX up to 50MB
              </p>
              <button className="w-full rounded-full border border-indigo-500/30 bg-indigo-500/20 px-6 py-2 text-sm text-indigo-200 backdrop-blur-sm transition-colors hover:bg-indigo-500/30">
                Browse Files
              </button>
            </div>

            {/* Current Material Details */}
            <div className="rounded-3xl border border-indigo-500/20 bg-indigo-950/40 p-6 shadow-2xl backdrop-blur-xl">
              <h3 className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-wider text-indigo-400 uppercase">
                <div className="h-2 w-2 animate-pulse rounded-full bg-indigo-400" />{" "}
                Active Context
              </h3>
              <div className="flex items-start gap-4">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <FileText
                    size={24}
                    className="text-slate-300"
                    strokeWidth={1.5}
                  />
                </div>
                <div>
                  <p className="mb-1 max-w-[150px] truncate text-sm leading-tight font-medium text-slate-200">
                    biology_chapter_4.pdf
                  </p>
                  <p className="text-xs text-slate-500">Analyzed • 32 Pages</p>
                </div>
              </div>
            </div>
          </section>

          <section className="lg:col-span-9">
            <Tabs defaultValue="tutor" className="w-full">
              <TabsList className="mb-8 flex h-auto flex-wrap gap-1 rounded-2xl border border-white/10 bg-white/5 p-1.5 backdrop-blur-md">
                {["summary", "flashcards", "quizzes", "tutor", "settings"].map(
                  (tab) => (
                    <TabsTrigger
                      key={tab}
                      value={tab}
                      className="flex-1 rounded-xl py-3 text-sm font-medium text-slate-400 capitalize transition-all data-[state=active]:bg-white/10 data-[state=active]:text-white data-[state=active]:shadow-lg"
                    >
                      {tab === "summary" && (
                        <BookOpen
                          className="mr-2"
                          size={16}
                          strokeWidth={1.5}
                        />
                      )}
                      {tab === "flashcards" && (
                        <Layers className="mr-2" size={16} strokeWidth={1.5} />
                      )}
                      {tab === "quizzes" && (
                        <Target className="mr-2" size={16} strokeWidth={1.5} />
                      )}
                      {tab === "tutor" && (
                        <Bot className="mr-2" size={16} strokeWidth={1.5} />
                      )}
                      {tab === "settings" && (
                        <Settings
                          className="mr-2"
                          size={16}
                          strokeWidth={1.5}
                        />
                      )}
                      {tab}
                    </TabsTrigger>
                  ),
                )}
              </TabsList>

              <div className="relative">
                {/* Subtle glow behind content */}
                <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-r from-indigo-500/10 to-fuchsia-500/10 blur-2xl" />

                <TabsContent value="tutor" className="mt-0 outline-none">
                  <Card className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-xl">
                    <CardHeader className="border-b border-white/10 bg-white/[0.02] pb-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="mb-1 text-2xl font-light text-white">
                            Neural Tutor
                          </CardTitle>
                          <CardDescription className="text-sm text-slate-400">
                            Real-time assistance based on your uploaded context.
                          </CardDescription>
                        </div>
                        <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_5px_rgba(52,211,153,1)]"></span>{" "}
                          Online
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="flex h-[450px] flex-col p-0">
                      <div className="flex-1 space-y-6 overflow-y-auto p-6">
                        <div className="flex items-start gap-4">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 shadow-lg shadow-indigo-500/20">
                            <Bot size={16} className="text-white" />
                          </div>
                          <div className="rounded-2xl rounded-tl-none border border-white/10 bg-white/5 p-4 text-sm leading-relaxed text-slate-200 shadow-sm">
                            Hello! I&apos;ve analyzed{" "}
                            <span className="font-medium text-indigo-300">
                              biology_chapter_4.pdf
                            </span>
                            . It looks like it covers Cellular Respiration. What
                            specific concept would you like to explore today?
                          </div>
                        </div>

                        <div className="flex flex-row-reverse items-start gap-4">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-700 bg-slate-800">
                            <span className="text-xs font-medium text-slate-300">
                              ME
                            </span>
                          </div>
                          <div className="rounded-2xl rounded-tr-none border border-indigo-500/30 bg-indigo-500/20 p-4 text-sm leading-relaxed text-slate-200 shadow-sm">
                            Can you explain the Krebs cycle in simple terms?
                          </div>
                        </div>
                      </div>
                      <div className="border-t border-white/10 bg-white/5 p-4">
                        <div className="relative">
                          <Input
                            className="h-14 w-full rounded-xl border-white/10 bg-white/5 pr-14 pl-4 text-slate-200 placeholder:text-slate-500 focus-visible:border-indigo-500/50 focus-visible:ring-indigo-500/50"
                            placeholder="Message Neural Tutor..."
                          />
                          <button className="absolute top-2 right-2 bottom-2 flex w-10 items-center justify-center rounded-lg bg-indigo-500 text-white transition-colors hover:bg-indigo-600">
                            <ArrowRight size={18} />
                          </button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="settings" className="mt-0 outline-none">
                  <Card className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-xl">
                    <CardHeader className="border-b border-white/10 bg-white/[0.02] pb-6">
                      <CardTitle className="text-2xl font-light text-white">
                        Engine Configuration
                      </CardTitle>
                      <CardDescription className="text-slate-400">
                        Customize the underlying AI models and behavior.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8 p-8">
                      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                        <div className="space-y-4">
                          <Label className="text-sm font-medium text-slate-300">
                            Model Provider
                          </Label>
                          <Select defaultValue="anthropic">
                            <SelectTrigger className="h-12 w-full rounded-xl border-white/10 bg-white/5 text-slate-200 focus:ring-indigo-500/50">
                              <SelectValue placeholder="Select provider" />
                            </SelectTrigger>
                            <SelectContent className="rounded-xl border-white/10 bg-slate-900 text-slate-200">
                              <SelectItem value="openai">
                                OpenAI (GPT-4o)
                              </SelectItem>
                              <SelectItem value="anthropic">
                                Anthropic (Claude 3.5)
                              </SelectItem>
                              <SelectItem value="google">
                                Google (Gemini Pro)
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-4">
                          <Label className="text-sm font-medium text-slate-300">
                            API Key{" "}
                            <span className="font-normal text-slate-500">
                              (Local Storage Only)
                            </span>
                          </Label>
                          <Input
                            type="password"
                            placeholder="sk-..."
                            className="h-12 w-full rounded-xl border-white/10 bg-white/5 font-mono text-slate-200 placeholder:text-slate-600 focus-visible:ring-indigo-500/50"
                          />
                        </div>
                      </div>

                      <div className="space-y-6 border-t border-white/10 pt-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-base font-medium text-slate-200">
                              System Instructions
                            </h4>
                            <p className="mt-1 text-sm text-slate-400">
                              Override default AI behavior with custom context.
                            </p>
                          </div>
                          <Switch className="data-[state=checked]:bg-indigo-500" />
                        </div>
                        <Textarea
                          placeholder="You are an expert tutor in..."
                          className="min-h-[120px] w-full resize-none rounded-xl border-white/10 bg-white/5 text-slate-200 placeholder:text-slate-600 focus-visible:ring-indigo-500/50"
                        />
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-end border-t border-white/10 bg-white/[0.02] p-6">
                      <button className="transform rounded-xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-6 py-2.5 text-sm font-medium text-white shadow-[0_0_15px_rgba(99,102,241,0.4)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_25px_rgba(99,102,241,0.6)]">
                        Apply Changes
                      </button>
                    </CardFooter>
                  </Card>
                </TabsContent>

                {/* Empty placeholders for the rest */}
                {["summary", "flashcards", "quizzes"].map((tab) => (
                  <TabsContent
                    key={tab}
                    value={tab}
                    className="mt-0 outline-none"
                  >
                    <div className="flex h-[400px] flex-col items-center justify-center gap-4 rounded-3xl border border-white/10 bg-white/5 text-slate-400 capitalize shadow-2xl backdrop-blur-xl">
                      {tab === "summary" && (
                        <BookOpen size={48} className="opacity-20" />
                      )}
                      {tab === "flashcards" && (
                        <Layers size={48} className="opacity-20" />
                      )}
                      {tab === "quizzes" && (
                        <Target size={48} className="opacity-20" />
                      )}
                      <span className="text-lg font-light">
                        {tab} Module Processing...
                      </span>
                    </div>
                  </TabsContent>
                ))}
              </div>
            </Tabs>
          </section>
        </main>
      </div>
    </div>
  );
}
