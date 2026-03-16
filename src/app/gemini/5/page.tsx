import React from "react";
import {
  UploadCloud,
  BookOpen,
  Layers,
  Target,
  Settings,
  Zap,
  ArrowRight,
  Terminal,
  FileText,
  Cpu,
  AlertTriangle,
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

export default function CyberTerminalStudyApp() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black font-mono text-green-500 selection:bg-green-500 selection:text-black">
      {/* Scanline Overlay */}
      <div className="pointer-events-none fixed inset-0 z-50 h-full w-full bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] opacity-20" />

      {/* Matrix background glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-900/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl p-4 sm:p-8">
        {/* SYS Header */}
        <header className="relative mb-8 flex flex-col items-start justify-between gap-4 border-b border-green-500/50 pb-4 md:flex-row md:items-end">
          <div className="absolute top-0 right-0 hidden text-[10px] text-green-500/50 md:block">
            SYS.STAT: ONLINE | MEM: 1024TB | NET: SECURE
          </div>
          <div className="flex items-center gap-4">
            <div className="animate-pulse bg-green-500 p-2 text-black">
              <Terminal size={32} />
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-widest uppercase drop-shadow-[0_0_8px_rgba(34,197,94,0.8)]">
                OpenStudy<span className="animate-ping">_</span>
              </h1>
              <p className="mt-1 text-xs tracking-widest text-green-400/70 uppercase">
                {">"} Neural Interface v1.0.4
              </p>
            </div>
          </div>
          <button className="flex items-center gap-2 border border-green-500 bg-transparent px-6 py-2 text-sm font-bold text-green-500 uppercase shadow-[0_0_10px_rgba(34,197,94,0.2)] transition-all hover:bg-green-500 hover:text-black hover:shadow-[0_0_20px_rgba(34,197,94,0.6)]">
            <UploadCloud size={16} /> [Initialize_Upload]
          </button>
        </header>

        <main className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_2.5fr]">
          <aside className="space-y-8">
            {/* Input Node */}
            <div className="group relative overflow-hidden border border-green-500/30 bg-black/50 p-6">
              <div className="absolute top-0 left-0 h-2 w-2 border-t border-l border-green-500" />
              <div className="absolute top-0 right-0 h-2 w-2 border-t border-r border-green-500" />
              <div className="absolute bottom-0 left-0 h-2 w-2 border-b border-l border-green-500" />
              <div className="absolute right-0 bottom-0 h-2 w-2 border-r border-b border-green-500" />

              <div className="flex cursor-crosshair flex-col items-center justify-center text-center">
                <UploadCloud
                  size={48}
                  className="mb-4 text-green-500/50 transition-colors group-hover:text-green-400"
                />
                <h2 className="mb-2 text-sm font-bold text-green-400 uppercase drop-shadow-[0_0_5px_rgba(34,197,94,0.5)]">
                  Data_Ingestion_Port
                </h2>
                <p className="mb-6 text-xs text-green-600">
                  Supported: PDF / PPTX / DOCX
                </p>
                <div className="mb-6 h-px w-full bg-green-500/20" />
                <button className="w-full border border-green-500/50 bg-green-950/30 py-2 text-xs font-bold text-green-500 uppercase transition-all hover:bg-green-500 hover:text-black">
                  Execute.Select()
                </button>
              </div>
            </div>

            {/* Active Databank */}
            <div className="relative border border-green-500/30 bg-green-950/10 p-6">
              <h3 className="mb-4 flex justify-between border-b border-green-500/30 pb-2 text-xs tracking-widest text-green-400 uppercase">
                <span>Active_Buffer</span>
                <span className="animate-pulse text-green-500">● REC</span>
              </h3>
              <div className="flex items-start gap-4">
                <FileText size={24} className="text-green-500" />
                <div>
                  <p className="mb-1 text-sm leading-none font-bold text-green-300">
                    biology_chapter_4.pdf
                  </p>
                  <p className="text-xs text-green-600">
                    Vol: 2.4MB | Sectors: 32
                  </p>
                </div>
              </div>
              {/* Fake progress bar */}
              <div className="mt-4 flex gap-1">
                {Array.from({ length: 20 }).map((_, i) => (
                  <div
                    key={i}
                    className={`h-2 flex-1 ${i < 15 ? "bg-green-500" : "bg-green-950"}`}
                  />
                ))}
              </div>
            </div>
          </aside>

          <section>
            <Tabs defaultValue="tutor" className="w-full">
              <TabsList className="mb-6 flex h-auto flex-wrap gap-2 border-b border-green-500/30 bg-transparent p-0 pb-4">
                {[
                  { id: "summary", icon: BookOpen, label: "SYS.SUMMARY" },
                  { id: "flashcards", icon: Layers, label: "MEM.CARDS" },
                  { id: "quizzes", icon: Target, label: "TEST.SIM" },
                  { id: "tutor", icon: Cpu, label: "AI.TUTOR" },
                  { id: "settings", icon: Settings, label: "CONFIG" },
                ].map((tab) => (
                  <TabsTrigger
                    key={tab.id}
                    value={tab.id}
                    className="rounded-none border border-green-500/30 bg-black px-4 py-2 text-xs font-bold text-green-600 uppercase transition-all hover:bg-green-950 hover:text-green-400 data-[state=active]:bg-green-500 data-[state=active]:text-black data-[state=active]:shadow-[0_0_15px_rgba(34,197,94,0.4)]"
                  >
                    <tab.icon className="mr-2" size={14} />
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              <div className="relative">
                <TabsContent value="tutor" className="mt-0 outline-none">
                  <Card className="overflow-hidden rounded-none border border-green-500 bg-black shadow-[0_0_30px_rgba(0,255,0,0.05)]">
                    <CardHeader className="rounded-none border-b border-green-500/30 bg-green-950/20 pb-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Cpu size={24} className="text-green-400" />
                          <div>
                            <CardTitle className="text-xl font-bold tracking-widest text-green-400 uppercase drop-shadow-[0_0_5px_rgba(34,197,94,0.8)]">
                              Tutor.Daemon
                            </CardTitle>
                            <CardDescription className="font-mono text-xs text-green-600">
                              Neural learning coprocessor active.
                            </CardDescription>
                          </div>
                        </div>
                        <div className="border border-green-500/50 bg-black px-2 py-1 text-xs text-green-500">
                          PING: 12ms
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="relative flex h-[450px] flex-col p-0 font-mono">
                      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,255,0,0.02)_50%)] bg-[length:100%_4px]" />

                      <div className="relative z-10 flex-1 space-y-6 overflow-y-auto p-6 text-sm">
                        <div className="mb-8 border-l-2 border-green-600 pl-4 text-green-600">
                          <p>
                            Initializing connection to biology_chapter_4.pdf...
                          </p>
                          <p>Context loaded. 32 pages indexed.</p>
                          <p>Ready for queries.</p>
                        </div>

                        <div className="flex items-start gap-4">
                          <span className="shrink-0 font-bold text-green-400">
                            {">"} TUTOR:
                          </span>
                          <div className="leading-relaxed text-green-300">
                            Greetings. I have parsed the cellular respiration
                            document. Please specify the parameters of your
                            inquiry.
                          </div>
                        </div>

                        <div className="flex items-start gap-4">
                          <span className="shrink-0 font-bold text-green-500">
                            {">"} USER:
                          </span>
                          <div className="leading-relaxed text-green-400">
                            Explain the electron transport chain briefly.
                          </div>
                        </div>

                        <div className="flex items-start gap-4">
                          <span className="shrink-0 animate-pulse font-bold text-green-400">
                            {">"} _
                          </span>
                        </div>
                      </div>

                      <div className="relative z-10 border-t border-green-500/30 bg-green-950/30 p-4">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-green-500">
                            {">"}
                          </span>
                          <Input
                            className="h-10 w-full rounded-none border-none bg-transparent font-mono text-sm text-green-400 placeholder:text-green-800 focus-visible:ring-0"
                            placeholder="Enter command sequence..."
                          />
                          <button className="flex shrink-0 items-center gap-2 bg-green-500 px-4 py-2 text-xs font-bold text-black uppercase transition-colors hover:bg-green-400">
                            Execute <ArrowRight size={14} />
                          </button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="settings" className="mt-0 outline-none">
                  <Card className="rounded-none border border-green-500 bg-black shadow-[0_0_30px_rgba(0,255,0,0.05)]">
                    <CardHeader className="border-b border-green-500/30 bg-green-950/20 pb-4">
                      <CardTitle className="text-xl font-bold tracking-widest text-green-400 uppercase">
                        System.Config
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-8 p-6">
                      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label className="text-xs tracking-widest text-green-600 uppercase">
                            [LLM_Provider]
                          </Label>
                          <Select defaultValue="anthropic">
                            <SelectTrigger className="h-10 w-full rounded-none border border-green-500/50 bg-black text-green-400 focus:ring-1 focus:ring-green-500">
                              <SelectValue placeholder="Select provider" />
                            </SelectTrigger>
                            <SelectContent className="rounded-none border border-green-500 bg-black font-mono text-green-400">
                              <SelectItem value="openai">
                                OpenAI.GPT4o
                              </SelectItem>
                              <SelectItem value="anthropic">
                                Anthropic.Claude3
                              </SelectItem>
                              <SelectItem value="google">
                                Google.Gemini
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-xs tracking-widest text-green-600 uppercase">
                            [Auth_Token]
                          </Label>
                          <Input
                            type="password"
                            placeholder="****************"
                            className="h-10 w-full rounded-none border border-green-500/50 bg-black font-mono text-green-400 focus-visible:ring-1 focus-visible:ring-green-500"
                          />
                        </div>
                      </div>

                      <div className="relative border border-green-500/30 p-4">
                        <div className="absolute -top-3 left-4 flex items-center gap-2 bg-black px-2 text-xs text-green-500">
                          <AlertTriangle size={14} /> Persona_Override
                        </div>
                        <div className="mt-2 space-y-6">
                          <div className="space-y-2">
                            <Label className="text-xs text-green-600 uppercase">
                              Base_Protocol
                            </Label>
                            <Select defaultValue="direct">
                              <SelectTrigger className="h-10 w-full rounded-none border border-green-500/50 bg-black text-green-400 focus:ring-1 focus:ring-green-500">
                                <SelectValue placeholder="Select mode" />
                              </SelectTrigger>
                              <SelectContent className="rounded-none border border-green-500 bg-black font-mono text-green-400">
                                <SelectItem value="socratic">
                                  Method: Socratic
                                </SelectItem>
                                <SelectItem value="direct">
                                  Method: Direct
                                </SelectItem>
                                <SelectItem value="harsh">
                                  Method: Strict_Compilation
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <Label className="text-xs text-green-600 uppercase">
                                Custom_Directives
                              </Label>
                              <Switch className="data-[state=checked]:bg-green-500" />
                            </div>
                            <Textarea
                              placeholder="// Input behavioral algorithms here..."
                              className="min-h-[100px] w-full resize-none rounded-none border border-green-500/50 bg-green-950/20 font-mono text-sm text-green-400 focus-visible:ring-1 focus-visible:ring-green-500"
                            />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-end border-t border-green-500/30 bg-green-950/20 p-4">
                      <button className="flex items-center gap-2 bg-green-500 px-8 py-2 text-xs font-bold text-black uppercase shadow-[0_0_15px_rgba(34,197,94,0.4)] transition-colors hover:bg-green-400">
                        Commit_Changes()
                      </button>
                    </CardFooter>
                  </Card>
                </TabsContent>

                {/* Empty placeholders */}
                {["summary", "flashcards", "quizzes"].map((tab) => (
                  <TabsContent
                    key={tab}
                    value={tab}
                    className="mt-0 outline-none"
                  >
                    <div className="flex h-[400px] flex-col items-center justify-center gap-4 border border-green-500/30 bg-black font-mono text-green-600">
                      <Terminal
                        size={48}
                        className="mb-4 animate-pulse opacity-50"
                      />
                      <p className="border-b border-green-600/50 pb-2 text-xl tracking-widest uppercase">
                        Module Offline
                      </p>
                      <p className="text-xs">
                        Awaiting initialization sequence for [
                        {tab.toUpperCase()}]
                      </p>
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
