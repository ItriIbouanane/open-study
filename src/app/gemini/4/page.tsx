import React from "react";
import {
  UploadCloud,
  BookOpen,
  Layers,
  Target,
  Settings,
  Zap,
  ArrowRight,
  Brain,
  FileText,
  Bot,
  Sparkles,
  Smile,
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

export default function PlayfulStudyApp() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-violet-100 p-4 font-sans text-slate-800 selection:bg-pink-300 sm:p-8">
      {/* Decorative Blobs */}
      <div className="absolute top-[-100px] left-[-100px] h-96 w-96 rounded-full bg-pink-300/40 mix-blend-multiply blur-3xl" />
      <div className="absolute right-[-100px] bottom-[-100px] h-96 w-96 rounded-full bg-cyan-300/40 mix-blend-multiply blur-3xl" />
      <div className="absolute top-[20%] right-[10%] h-64 w-64 rounded-full bg-amber-300/30 mix-blend-multiply blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <header className="mb-12 flex flex-col items-center justify-between gap-6 rounded-[2rem] border-4 border-white bg-white/70 p-4 shadow-[0_8px_0_0_rgba(167,139,250,0.3)] backdrop-blur-md sm:p-6 md:flex-row">
          <div className="flex items-center gap-4">
            <div className="rotate-[-6deg] rounded-2xl border-2 border-pink-600 bg-pink-400 p-3 shadow-[0_4px_0_0_#d81b60]">
              <Brain size={32} className="text-white" strokeWidth={2.5} />
            </div>
            <h1 className="flex items-center gap-2 text-4xl font-black tracking-tight text-violet-900">
              OpenStudy
              <Sparkles size={24} className="animate-bounce text-amber-400" />
            </h1>
          </div>
          <button className="flex items-center gap-3 rounded-full border-4 border-cyan-500 bg-cyan-400 px-8 py-4 font-black text-cyan-950 shadow-[0_6px_0_0_#06b6d4] transition-all hover:translate-y-1 hover:bg-cyan-300 hover:shadow-[0_2px_0_0_#06b6d4]">
            <UploadCloud size={24} strokeWidth={3} />
            ADD NEW NOTES!
          </button>
        </header>

        <main className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <section className="flex flex-col gap-6 lg:col-span-4">
            {/* Upload Area */}
            <div className="group flex cursor-pointer flex-col items-center justify-center rounded-[2.5rem] border-4 border-violet-200 bg-white p-8 text-center shadow-[0_12px_0_0_rgba(167,139,250,0.2)] transition-colors hover:bg-violet-50">
              <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-violet-200 shadow-[0_4px_0_0_rgba(139,92,246,0.3)] transition-transform duration-300 ease-out group-hover:scale-110">
                <UploadCloud
                  size={40}
                  className="text-violet-600"
                  strokeWidth={3}
                />
              </div>
              <h2 className="mb-2 text-2xl font-black text-violet-900">
                Drop it like it&apos;s hot!
              </h2>
              <p className="mb-6 font-bold text-violet-500">
                PDF, PPTX, or DOCX
              </p>
              <button className="w-full rounded-full border-b-4 border-violet-700 bg-violet-500 px-8 py-3 font-black text-white shadow-sm">
                Choose a File
              </button>
            </div>

            {/* Current Material Details */}
            <div className="rounded-[2rem] border-4 border-amber-200 bg-amber-100 p-6 shadow-[0_8px_0_0_rgba(251,191,36,0.3)]">
              <h3 className="mb-4 flex items-center gap-2 text-sm font-black tracking-widest text-amber-600 uppercase">
                <div className="h-3 w-3 animate-pulse rounded-full bg-amber-500" />{" "}
                Learning Right Now
              </h3>
              <div className="flex items-center gap-4 rounded-2xl border-2 border-amber-200 bg-white p-4">
                <div className="rounded-xl bg-amber-100 p-2 text-amber-600">
                  <FileText size={28} strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-base leading-tight font-bold text-amber-900">
                    biology_chapter_4.pdf
                  </p>
                  <p className="text-sm font-bold text-amber-500">
                    32 Pages • 2.4 MB
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="lg:col-span-8">
            <Tabs defaultValue="quizzes" className="w-full">
              <TabsList className="mb-8 flex h-auto flex-wrap gap-2 rounded-[2rem] border-4 border-white bg-white/50 p-2 shadow-sm">
                {[
                  {
                    id: "summary",
                    icon: BookOpen,
                    color: "text-blue-500",
                    active: "data-[state=active]:bg-blue-400",
                  },
                  {
                    id: "flashcards",
                    icon: Layers,
                    color: "text-pink-500",
                    active: "data-[state=active]:bg-pink-400",
                  },
                  {
                    id: "quizzes",
                    icon: Target,
                    color: "text-amber-500",
                    active: "data-[state=active]:bg-amber-400",
                  },
                  {
                    id: "tutor",
                    icon: Bot,
                    color: "text-emerald-500",
                    active: "data-[state=active]:bg-emerald-400",
                  },
                  {
                    id: "settings",
                    icon: Settings,
                    color: "text-violet-500",
                    active: "data-[state=active]:bg-violet-400",
                  },
                ].map((tab) => (
                  <TabsTrigger
                    key={tab.id}
                    value={tab.id}
                    className={`min-w-[120px] flex-1 rounded-[1.5rem] py-3 text-sm font-black text-slate-500 capitalize transition-all hover:bg-white ${tab.active} data-[state=active]:translate-y-[-2px] data-[state=active]:text-white data-[state=active]:shadow-[0_4px_0_0_rgba(0,0,0,0.1)]`}
                  >
                    <tab.icon
                      className={`mr-2 ${tab.color} data-[state=active]:text-white`}
                      size={20}
                      strokeWidth={2.5}
                    />
                    {tab.id}
                  </TabsTrigger>
                ))}
              </TabsList>

              <div className="relative">
                <TabsContent value="quizzes" className="mt-0 outline-none">
                  <Card className="overflow-hidden rounded-[2.5rem] border-4 border-amber-200 bg-white shadow-[0_12px_0_0_rgba(251,191,36,0.2)]">
                    <CardHeader className="border-b-4 border-amber-200 bg-amber-100 pt-8 pb-8">
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="mb-2 flex items-center gap-3 text-3xl font-black text-amber-900">
                            <Target className="text-amber-500" size={32} />{" "}
                            Let&apos;s Play!
                          </CardTitle>
                          <CardDescription className="text-base font-bold text-amber-700">
                            Test your knowledge on Cellular Respiration.
                          </CardDescription>
                        </div>
                        <div className="rounded-2xl border-2 border-amber-300 bg-white px-4 py-2 font-black text-amber-600 shadow-[0_4px_0_0_#fcd34d]">
                          Score: 0
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-8">
                      <div className="mb-8">
                        <div className="mb-2 flex justify-between text-sm font-black text-amber-500">
                          <span>Question 1 of 5</span>
                          <span>Biology Ch 4</span>
                        </div>
                        <div className="h-4 w-full overflow-hidden rounded-full border-2 border-amber-200 bg-amber-100">
                          <div className="h-full w-1/5 rounded-full bg-amber-400"></div>
                        </div>
                      </div>

                      <h3 className="mb-8 px-4 text-center text-2xl leading-snug font-black text-slate-800">
                        Which of the following stages of cellular respiration
                        yields the{" "}
                        <span className="text-amber-500 underline decoration-amber-300 decoration-4 underline-offset-4">
                          most ATP
                        </span>
                        ?
                      </h3>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {[
                          "Glycolysis",
                          "Krebs Cycle",
                          "Electron Transport Chain",
                          "Fermentation",
                        ].map((option, idx) => (
                          <button
                            key={idx}
                            className="group rounded-[2rem] border-4 border-slate-200 bg-white p-6 text-left text-lg font-bold text-slate-700 shadow-[0_6px_0_0_#e2e8f0] transition-all hover:translate-y-[-2px] hover:border-amber-400 hover:bg-amber-50 hover:shadow-[0_6px_0_0_#fbbf24]"
                          >
                            <span className="mr-3 inline-block h-8 w-8 rounded-full border-2 border-transparent bg-slate-100 text-center leading-8 text-slate-400 group-hover:border-amber-300 group-hover:bg-amber-200 group-hover:text-amber-700">
                              {String.fromCharCode(65 + idx)}
                            </span>
                            {option}
                          </button>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter className="flex items-center justify-between border-t-4 border-slate-100 bg-slate-50 p-6">
                      <button className="font-black text-slate-400 transition-colors hover:text-slate-600">
                        Skip Question
                      </button>
                      <button className="flex items-center gap-2 rounded-full border-b-4 border-amber-600 bg-amber-400 px-8 py-4 font-black text-amber-950 shadow-sm transition-all hover:mb-1 hover:translate-y-1 hover:border-b-0">
                        Check Answer <Smile size={20} />
                      </button>
                    </CardFooter>
                  </Card>
                </TabsContent>

                <TabsContent value="settings" className="mt-0 outline-none">
                  <Card className="overflow-hidden rounded-[2.5rem] border-4 border-violet-200 bg-white shadow-[0_12px_0_0_rgba(167,139,250,0.2)]">
                    <CardHeader className="border-b-4 border-violet-200 bg-violet-100 pt-8 pb-8">
                      <CardTitle className="mb-2 flex items-center gap-3 text-3xl font-black text-violet-900">
                        <Settings className="text-violet-500" size={32} />{" "}
                        Settings & AI Brain
                      </CardTitle>
                      <CardDescription className="text-base font-bold text-violet-700">
                        Make your tutor act exactly how you want!
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8 p-8">
                      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                        <div className="space-y-3">
                          <Label className="pl-2 text-lg font-black text-slate-700">
                            Brain Provider
                          </Label>
                          <Select defaultValue="openai">
                            <SelectTrigger className="h-14 w-full rounded-[1.5rem] border-4 border-slate-200 bg-white font-bold text-slate-600 hover:border-violet-300 focus:ring-0">
                              <SelectValue placeholder="Select provider" />
                            </SelectTrigger>
                            <SelectContent className="rounded-2xl border-4 border-violet-200 font-bold shadow-xl">
                              <SelectItem value="openai">
                                OpenAI (Super Smart)
                              </SelectItem>
                              <SelectItem value="anthropic">
                                Anthropic (Very Detailed)
                              </SelectItem>
                              <SelectItem value="google">
                                Google (Fast & Fun)
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-3">
                          <Label className="pl-2 text-lg font-black text-slate-700">
                            Secret Key
                          </Label>
                          <Input
                            type="password"
                            placeholder="sk-..."
                            className="h-14 w-full rounded-[1.5rem] border-4 border-slate-200 bg-white font-mono font-bold text-slate-600 hover:border-violet-300 focus-visible:border-violet-400 focus-visible:ring-0"
                          />
                        </div>
                      </div>

                      <div className="space-y-4 rounded-[2rem] border-4 border-pink-200 bg-pink-50 p-6">
                        <h4 className="flex items-center gap-2 text-xl font-black text-pink-800">
                          <Smile className="text-pink-500" /> Tutor Personality
                        </h4>
                        <Select defaultValue="encouraging">
                          <SelectTrigger className="h-14 w-full rounded-[1.5rem] border-4 border-pink-200 bg-white font-bold text-pink-700 hover:border-pink-300 focus:ring-0">
                            <SelectValue placeholder="Select tone" />
                          </SelectTrigger>
                          <SelectContent className="rounded-2xl border-4 border-pink-200 font-bold shadow-xl">
                            <SelectItem value="encouraging">
                              Cheerleader (Super Supportive!)
                            </SelectItem>
                            <SelectItem value="socratic">
                              The Riddler (Asks questions)
                            </SelectItem>
                            <SelectItem value="direct">
                              Robot Mode (Just the facts)
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-3 pt-4">
                        <div className="flex items-center justify-between px-2">
                          <Label className="text-lg font-black text-slate-700">
                            Custom Rules
                          </Label>
                          <Switch className="shadow-sm data-[state=checked]:bg-emerald-400" />
                        </div>
                        <Textarea
                          placeholder="E.g., Always explain things using metaphors about video games!"
                          className="min-h-[120px] w-full resize-none rounded-[2rem] border-4 border-slate-200 bg-white p-6 font-bold text-slate-600 hover:border-emerald-300 focus-visible:border-emerald-400 focus-visible:ring-0"
                        />
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-end border-t-4 border-slate-100 bg-slate-50 p-6">
                      <button className="rounded-full border-b-4 border-violet-700 bg-violet-500 px-8 py-4 font-black text-white shadow-sm transition-all hover:mb-1 hover:translate-y-1 hover:border-b-0 hover:bg-violet-400">
                        Save Everything!
                      </button>
                    </CardFooter>
                  </Card>
                </TabsContent>

                {/* Empty placeholders for the rest */}
                {["summary", "flashcards", "tutor"].map((tab) => (
                  <TabsContent
                    key={tab}
                    value={tab}
                    className="mt-0 h-full outline-none"
                  >
                    <Card className="flex h-[500px] flex-col items-center justify-center gap-6 rounded-[2.5rem] border-4 border-slate-200 bg-white text-slate-400 shadow-[0_12px_0_0_#e2e8f0]">
                      <div className="animate-bounce rounded-full bg-slate-100 p-8">
                        {tab === "summary" && (
                          <BookOpen size={64} className="text-blue-300" />
                        )}
                        {tab === "flashcards" && (
                          <Layers size={64} className="text-pink-300" />
                        )}
                        {tab === "tutor" && (
                          <Bot size={64} className="text-emerald-300" />
                        )}
                      </div>
                      <p className="text-3xl font-black text-slate-300 capitalize">
                        Awesome {tab} coming soon!
                      </p>
                    </Card>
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
