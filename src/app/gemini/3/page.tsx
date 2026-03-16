import React from "react";
import {
  UploadCloud,
  BookOpen,
  Layers,
  Target,
  Settings,
  Zap,
  ArrowRight,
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

export default function AcademicStudyApp() {
  return (
    <div className="min-h-screen bg-[#fdfbf7] font-sans text-stone-900 selection:bg-stone-200">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8">
        {/* Header - Editorial Style */}
        <header className="mb-12 flex items-end justify-between border-b-2 border-stone-800 pb-8">
          <div className="space-y-2">
            <h1 className="font-serif text-5xl tracking-tight text-stone-900">
              OpenStudy
              <span className="font-sans text-3xl text-stone-400">.</span>
            </h1>
            <p className="text-xs font-medium tracking-widest text-stone-500 uppercase">
              An Open-Source AI Learning Environment
            </p>
          </div>
          <button className="flex items-center gap-2 rounded-sm border border-stone-300 px-5 py-2.5 text-sm font-medium shadow-sm transition-colors hover:border-stone-800 hover:bg-stone-50">
            <UploadCloud size={16} className="text-stone-500" />
            <span>Upload Syllabus or Text</span>
          </button>
        </header>

        <Tabs defaultValue="summary" orientation="vertical" className="w-full">
        <main className="grid grid-cols-1 gap-12 lg:grid-cols-[300px_1fr]">
          {/* Sidebar */}
          <aside className="space-y-12">
            {/* Context Section */}
            <div className="space-y-4">
              <h2 className="flex items-center justify-between border-b border-stone-200 pb-2 font-serif text-xl">
                Current Context
                <span className="font-sans text-xs tracking-widest text-stone-400 uppercase">
                  Active
                </span>
              </h2>
              <div className="rounded-sm border border-stone-200 bg-white p-4 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="rounded-sm border border-stone-100 bg-stone-50 p-2">
                    <FileText size={20} className="text-stone-600" />
                  </div>
                  <div>
                    <h3 className="text-sm leading-tight font-medium">
                      biology_chapter_4.pdf
                    </h3>
                    <p className="mt-1 flex gap-2 text-xs text-stone-500">
                      <span>32 pp.</span>
                      <span className="text-stone-300">|</span>
                      <span>2.4 MB</span>
                    </p>
                  </div>
                </div>
              </div>
              <button className="w-full rounded-sm border border-stone-200 bg-white py-3 text-xs font-medium tracking-widest text-stone-500 uppercase shadow-sm transition-colors hover:bg-stone-100">
                Change Context
              </button>
            </div>

            {/* Navigation / Tabs List */}
            <div className="space-y-4">
              <h2 className="border-b border-stone-200 pb-2 font-serif text-xl">
                Modules
              </h2>
              
              
                <TabsList className="flex h-auto w-full flex-col items-start gap-1 bg-transparent p-0">
                  {[
                    { id: "summary", icon: BookOpen, label: "Chapter Summary" },
                    { id: "flashcards", icon: Layers, label: "Flashcards" },
                    { id: "quizzes", icon: Target, label: "Assessments" },
                    { id: "tutor", icon: Bot, label: "AI Preceptor" },
                    { id: "settings", icon: Settings, label: "Configuration" },
                  ].map((tab) => (
                    <TabsTrigger
                      key={tab.id}
                      value={tab.id}
                      className="w-full justify-start rounded-sm border border-transparent px-4 py-3 text-left text-sm text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-900 data-[state=active]:border-stone-800 data-[state=active]:bg-stone-800 data-[state=active]:text-white"
                    >
                      <tab.icon className="mr-3" size={16} />
                      <span className="font-medium">{tab.label}</span>
                    </TabsTrigger>
                  ))}
                </TabsList>
            </div>
          </aside>

          {/* Main Content Area */}
          <section className="min-h-[600px] rounded-sm border border-stone-200 bg-white p-8 shadow-sm sm:p-12">
            <TabsContent value="summary" className="mt-0 h-full outline-none">
              <div className="mx-auto max-w-[600px]">
                <header className="mb-10 space-y-4 text-center">
                  <p className="text-xs font-medium tracking-widest text-stone-400 uppercase">
                    Module I
                  </p>
                  <h2 className="font-serif text-4xl text-stone-900">
                    Cellular Respiration
                  </h2>
                  <div className="mx-auto h-px w-12 bg-stone-300" />
                </header>

                <div className="prose prose-stone prose-p:text-stone-600 prose-headings:font-serif prose-headings:font-normal prose-h3:text-2xl prose-h3:border-b prose-h3:border-stone-200 prose-h3:pb-2 h-[500px] overflow-y-auto pr-4 leading-relaxed">
                  <p className="text-lg text-stone-700 first-letter:float-left first-letter:mr-2 first-letter:font-serif first-letter:text-5xl first-line:tracking-widest first-line:uppercase">
                    Cellular respiration is a set of metabolic reactions and
                    processes that take place in the cells of organisms to
                    convert biochemical energy from nutrients into ATP, and then
                    release waste products. The reactions involved in
                    respiration are catabolic reactions, which break large
                    molecules into smaller ones, releasing energy.
                  </p>
                  <h3>Key Stages</h3>
                  <ul>
                    <li>
                      <strong>Glycolysis:</strong> Occurs in the cytoplasm;
                      breaks down glucose into pyruvate, yielding 2 ATP.
                    </li>
                    <li>
                      <strong>Krebs Cycle:</strong> Takes place in the
                      mitochondrial matrix; produces NADH and FADH2.
                    </li>
                    <li>
                      <strong>Electron Transport Chain:</strong> Situated on the
                      inner mitochondrial membrane; produces the majority of ATP
                      through oxidative phosphorylation.
                    </li>
                  </ul>
                  <blockquote className="my-8 border-l-2 border-stone-800 pl-4 font-serif text-lg text-stone-600 italic">
                    &quot;The beauty of cellular respiration lies in its universal
                    application across aerobic life, a microscopic engine
                    driving the macro-world.&quot;
                  </blockquote>
                </div>

                <footer className="mt-8 flex items-center justify-between border-t border-stone-200 pt-6">
                  <button className="flex items-center gap-2 text-xs font-medium tracking-widest text-stone-500 uppercase transition-colors hover:text-stone-900">
                    <FileText size={14} /> Export to PDF
                  </button>
                  <button className="flex items-center gap-2 rounded-sm bg-stone-800 px-6 py-2.5 text-xs font-medium tracking-widest text-white uppercase transition-colors hover:bg-stone-900">
                    Next Section <ArrowRight size={14} />
                  </button>
                </footer>
              </div>
            </TabsContent>

            <TabsContent value="settings" className="mt-0 outline-none">
              <div className="mx-auto max-w-[600px]">
                <header className="mb-10 space-y-4">
                  <h2 className="font-serif text-3xl text-stone-900">
                    Preferences & Models
                  </h2>
                  <p className="text-sm text-stone-500">
                    Configure your AI preceptor&apos;s capabilities and stylistic
                    approach.
                  </p>
                  <div className="h-px w-full bg-stone-200" />
                </header>

                <div className="space-y-10">
                  <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                    <div className="space-y-3">
                      <Label className="font-serif text-lg text-stone-900">
                        Provider
                      </Label>
                      <Select defaultValue="openai">
                        <SelectTrigger className="w-full rounded-sm border-stone-300 text-stone-700 shadow-sm focus:ring-stone-400">
                          <SelectValue placeholder="Select provider" />
                        </SelectTrigger>
                        <SelectContent className="rounded-sm border-stone-200 font-medium text-stone-700">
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
                    <div className="space-y-3">
                      <Label className="font-serif text-lg text-stone-900">
                        API Key
                      </Label>
                      <Input
                        type="password"
                        placeholder="sk-..."
                        className="w-full rounded-sm border-stone-300 font-mono text-sm shadow-sm focus-visible:ring-stone-400"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label className="font-serif text-lg text-stone-900">
                      Preceptor Personality
                    </Label>
                    <Select defaultValue="academic">
                      <SelectTrigger className="w-full rounded-sm border-stone-300 text-stone-700 shadow-sm focus:ring-stone-400">
                        <SelectValue placeholder="Select personality" />
                      </SelectTrigger>
                      <SelectContent className="rounded-sm border-stone-200 font-medium text-stone-700">
                        <SelectItem value="academic">
                          Academic / Formal
                        </SelectItem>
                        <SelectItem value="socratic">
                          Socratic Questioning
                        </SelectItem>
                        <SelectItem value="simplified">
                          Layman&apos;s Terms
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-4 border-t border-stone-200 pt-6">
                    <div className="flex items-center justify-between">
                      <Label className="font-serif text-lg text-stone-900">
                        Custom Instructions
                      </Label>
                      <Switch className="data-[state=checked]:bg-stone-800" />
                    </div>
                    <Textarea
                      placeholder="e.g. Always provide historical context for scientific discoveries."
                      className="min-h-[120px] w-full resize-none rounded-sm border-stone-300 text-stone-700 shadow-sm focus-visible:ring-stone-400"
                    />
                  </div>

                  <div className="pt-8 text-right">
                    <button className="rounded-sm bg-stone-800 px-8 py-3 text-sm font-medium tracking-widest text-white uppercase shadow-sm transition-colors hover:bg-stone-900">
                      Save Configuration
                    </button>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Other tabs placeholders */}
            {["flashcards", "quizzes", "tutor"].map((tab) => (
              <TabsContent
                key={tab}
                value={tab}
                className="mt-0 flex h-full flex-col items-center justify-center gap-4 text-stone-400 outline-none"
              >
                {tab === "flashcards" && (
                  <Layers size={48} className="opacity-20" />
                )}
                {tab === "quizzes" && (
                  <Target size={48} className="opacity-20" />
                )}
                {tab === "tutor" && <Bot size={48} className="opacity-20" />}
                <p className="font-serif text-2xl text-stone-300 capitalize">
                  {tab} Environment
                </p>
                <p className="text-sm">
                  Please select a section from the syllabus to begin.
                </p>
              </TabsContent>
            ))}
          </section>
        </main>
        </Tabs>
      </div>
    </div>
  );
}
