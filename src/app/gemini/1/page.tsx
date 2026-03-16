import React from "react";
import {
  UploadCloud,
  BookOpen,
  Layers,
  Target,
  Settings,
  Zap,
  ArrowRight,
  BrainCircuit,
  FileText,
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

export default function NeoBrutalistStudyApp() {
  return (
    <div className="min-h-screen bg-[#FFF000] p-6 font-sans text-black selection:bg-black selection:text-[#FFF000] md:p-12">
      <header className="mx-auto mb-12 flex max-w-6xl items-center justify-between border-4 border-black bg-white p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-3">
          <div className="border-4 border-black bg-black p-2 text-[#FFF000]">
            <BrainCircuit size={32} strokeWidth={3} />
          </div>
          <h1 className="text-4xl font-black tracking-tighter uppercase">
            OpenStudy
          </h1>
        </div>
        <button className="border-4 border-black bg-[#FF00FF] px-6 py-3 font-bold text-white uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all hover:translate-x-1 hover:translate-y-1 hover:bg-black hover:text-[#FF00FF] hover:shadow-none">
          Upload Material
        </button>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-12">
        <section className="flex flex-col gap-8 lg:col-span-4">
          {/* Upload Area */}
          <div className="flex cursor-pointer flex-col items-center justify-center border-4 border-black bg-white p-8 text-center shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-colors hover:bg-gray-100">
            <div className="mb-6 flex h-20 w-20 items-center justify-center border-4 border-black bg-[#00FFFF] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <UploadCloud size={40} className="text-black" strokeWidth={2.5} />
            </div>
            <h2 className="mb-2 text-2xl font-black uppercase">Drag & Drop</h2>
            <p className="mb-6 font-bold text-gray-600">
              PDF, PPTX, DOCX only.
            </p>
            <button className="w-full border-2 border-black bg-black px-6 py-2 font-bold text-white uppercase">
              Select File
            </button>
          </div>

          {/* Current Material Details */}
          <div className="border-4 border-black bg-[#FF5555] p-6 text-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <h3 className="mb-4 border-b-4 border-black pb-2 text-xl font-black uppercase">
              Active File
            </h3>
            <div className="flex items-center gap-4 border-4 border-black bg-white p-4 text-black">
              <FileText size={32} />
              <div>
                <p className="text-lg leading-tight font-bold">
                  biology_chapter_4.pdf
                </p>
                <p className="text-sm font-medium text-gray-600">
                  32 Pages • 2.4 MB
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="lg:col-span-8">
          <Tabs defaultValue="summary" className="w-full">
            <TabsList className="mb-8 flex h-auto flex-wrap gap-2 bg-transparent">
              {["summary", "flashcards", "quizzes", "tutor", "settings"].map(
                (tab) => (
                  <TabsTrigger
                    key={tab}
                    value={tab}
                    className="border-4 border-black bg-white px-6 py-3 font-black text-black uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all data-[state=active]:translate-x-1 data-[state=active]:translate-y-1 data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-[inset_4px_4px_0px_0px_rgba(255,255,255,0.2)]"
                  >
                    {tab === "summary" && (
                      <BookOpen className="mr-2" size={18} />
                    )}
                    {tab === "flashcards" && (
                      <Layers className="mr-2" size={18} />
                    )}
                    {tab === "quizzes" && <Target className="mr-2" size={18} />}
                    {tab === "tutor" && <Zap className="mr-2" size={18} />}
                    {tab === "settings" && (
                      <Settings className="mr-2" size={18} />
                    )}
                    {tab}
                  </TabsTrigger>
                ),
              )}
            </TabsList>

            <TabsContent value="summary" className="mt-0 outline-none">
              <Card className="rounded-none border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <CardHeader className="border-b-4 border-black bg-[#00FFFF] pb-6">
                  <CardTitle className="text-3xl font-black uppercase">
                    Chapter Summary
                  </CardTitle>
                  <CardDescription className="text-base font-bold text-black">
                    Distilled knowledge from your upload.
                  </CardDescription>
                </CardHeader>
                <CardContent className="prose prose-black p-8 text-lg leading-relaxed font-medium">
                  <h3 className="mb-4 text-2xl font-black">
                    Cellular Respiration Overview
                  </h3>
                  <p className="mb-4 border-l-8 border-black bg-gray-100 p-4">
                    Cellular respiration is a set of metabolic reactions and
                    processes that take place in the cells of organisms to
                    convert biochemical energy from nutrients into ATP, and then
                    release waste products.
                  </p>
                  <ul className="list-disc space-y-2 pl-6 font-bold">
                    <li>Glycolysis occurs in the cytoplasm.</li>
                    <li>Krebs cycle happens in the mitochondrial matrix.</li>
                    <li>Electron transport chain yields the most ATP.</li>
                  </ul>
                </CardContent>
                <CardFooter className="flex justify-between border-t-4 border-black bg-gray-100 p-6">
                  <button className="border-b-4 border-black pb-1 font-black hover:border-[#FF00FF] hover:text-[#FF00FF]">
                    Export Text
                  </button>
                  <button className="flex items-center bg-black px-6 py-2 font-black text-white uppercase hover:bg-[#FF00FF]">
                    Next Section <ArrowRight className="ml-2" size={20} />
                  </button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* Empty Tabs for structural demonstration */}
            <TabsContent value="flashcards">
              <div className="flex h-96 flex-col items-center justify-center border-4 border-black bg-[#FF00FF] p-12 text-center text-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <Layers size={64} className="mb-6" />
                <h2 className="mb-4 text-4xl font-black uppercase">
                  Printable Flashcards
                </h2>
                <p className="text-xl font-bold">
                  Generate, study, and print physical cards.
                </p>
              </div>
            </TabsContent>

            <TabsContent value="quizzes">
              <div className="flex h-96 flex-col items-center justify-center border-4 border-black bg-[#00FFFF] p-12 text-center text-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <Target size={64} className="mb-6" />
                <h2 className="mb-4 text-4xl font-black uppercase">
                  Interactive Quizzes
                </h2>
                <p className="text-xl font-bold">
                  Test your knowledge immediately.
                </p>
              </div>
            </TabsContent>

            <TabsContent value="tutor">
              <div className="flex h-[500px] flex-col border-4 border-black bg-white p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <div className="mb-4 flex items-center justify-between border-4 border-black bg-black p-4 font-black text-white uppercase">
                  <span>AI Tutor Active</span>
                  <div className="h-4 w-4 animate-pulse rounded-full border-2 border-white bg-green-500"></div>
                </div>
                <div className="mb-4 flex-1 overflow-y-auto border-4 border-black bg-gray-50 p-4 font-mono font-bold">
                  <p className="mb-4 text-blue-700">
                    {">"} Hello! I&apos;m ready to answer any questions about
                    biology_chapter_4.pdf
                  </p>
                </div>
                <div className="flex gap-4">
                  <Input
                    className="rounded-none border-4 border-black p-6 text-lg font-bold focus-visible:border-[#FF00FF] focus-visible:ring-0"
                    placeholder="Ask me anything..."
                  />
                  <button className="border-4 border-black bg-black px-8 font-black text-white uppercase transition-colors hover:bg-[#FFF000] hover:text-black">
                    Send
                  </button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="settings" className="mt-0">
              <Card className="rounded-none border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <CardHeader className="border-b-4 border-black bg-[#FFF000] pb-6">
                  <CardTitle className="text-3xl font-black uppercase">
                    Tutor Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-8 p-8">
                  <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    <div className="space-y-3">
                      <Label className="text-lg font-black uppercase">
                        AI Provider
                      </Label>
                      <Select defaultValue="openai">
                        <SelectTrigger className="h-14 rounded-none border-4 border-black bg-white text-base font-bold">
                          <SelectValue placeholder="Select a provider" />
                        </SelectTrigger>
                        <SelectContent className="rounded-none border-4 border-black bg-white font-bold">
                          <SelectItem value="openai">
                            OpenAI (GPT-4o)
                          </SelectItem>
                          <SelectItem value="anthropic">
                            Anthropic (Claude 3.5)
                          </SelectItem>
                          <SelectItem value="google">
                            Google (Gemini 1.5)
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-3">
                      <Label className="text-lg font-black uppercase">
                        API Key
                      </Label>
                      <Input
                        type="password"
                        placeholder="sk-..."
                        className="h-14 rounded-none border-4 border-black bg-white font-mono font-bold focus-visible:border-[#00FFFF] focus-visible:ring-0"
                      />
                    </div>
                  </div>

                  <div className="space-y-4 border-t-4 border-black pt-6">
                    <h4 className="text-xl font-black uppercase">
                      Personality Config
                    </h4>
                    <div className="space-y-3">
                      <Label className="font-black uppercase">Tutor Tone</Label>
                      <Select defaultValue="socratic">
                        <SelectTrigger className="h-14 rounded-none border-4 border-black bg-white text-base font-bold">
                          <SelectValue placeholder="Select tone" />
                        </SelectTrigger>
                        <SelectContent className="rounded-none border-4 border-black bg-white font-bold">
                          <SelectItem value="socratic">
                            Socratic (Asks questions back)
                          </SelectItem>
                          <SelectItem value="direct">
                            Direct & Concise
                          </SelectItem>
                          <SelectItem value="encouraging">
                            Warm & Encouraging
                          </SelectItem>
                          <SelectItem value="harsh">
                            Strict Drill Instructor
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-3 pt-4">
                      <Label className="flex items-center justify-between text-lg font-black uppercase">
                        <span>Custom System Instructions</span>
                        <div className="flex items-center gap-2 text-sm">
                          <span>Enable</span>
                          <Switch className="data-[state=checked]:bg-[#FF00FF]" />
                        </div>
                      </Label>
                      <Textarea
                        placeholder="Tell the AI how to behave... e.g., &apos;Always use analogies involving food.&apos;"
                        className="min-h-[120px] resize-none rounded-none border-4 border-black font-medium focus-visible:border-[#FF00FF] focus-visible:ring-0"
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end bg-black p-6 text-white">
                  <button className="border-4 border-white bg-white px-8 py-3 font-black text-black uppercase transition-all hover:border-[#FFF000] hover:bg-[#FFF000] hover:text-black">
                    Save Configuration
                  </button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </section>
      </main>
    </div>
  );
}
