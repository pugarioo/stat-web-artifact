import type { Lesson } from "@/data/lessons"
import QuizSection from "@/components/QuizSection"
import MathRenderer from "@/components/MathRenderer"
import { FileText, Target, BookOpen, ListChecks, BookMarked, GraduationCap } from "lucide-react"

interface LessonViewProps {
  lesson: Lesson
}

const sectionIcons: Record<string, React.ReactNode> = {
  outcomes: <Target className="h-4 w-4" />,
  resources: <BookOpen className="h-4 w-4" />,
  pretest: <ListChecks className="h-4 w-4" />,
  discussion: <FileText className="h-4 w-4" />,
  examples: <FileText className="h-4 w-4" />,
  "why-matters": <GraduationCap className="h-4 w-4" />,
  summary: <BookMarked className="h-4 w-4" />,
  posttest: <ListChecks className="h-4 w-4" />
}

function guessIcon(sectionId: string): React.ReactNode | null {
  if (sectionId.startsWith("discussion")) return <FileText className="h-4 w-4" />
  if (sectionId.startsWith("examples")) return <FileText className="h-4 w-4" />
  if (sectionId.startsWith("keyterms")) return <BookMarked className="h-4 w-4" />
  if (sectionId.startsWith("why")) return <GraduationCap className="h-4 w-4" />
  return null
}

function getSectionColor(sectionId: string): string {
  if (sectionId === "pretest" || sectionId === "posttest") return "border-l-blue-600"
  if (sectionId === "summary") return "border-l-amber-600"
  if (sectionId.startsWith("discussion")) return "border-l-emerald-600"
  if (sectionId.startsWith("examples")) return "border-l-purple-600"
  if (sectionId.startsWith("keyterms")) return "border-l-violet-600"
  return "border-l-zinc-600"
}

function getSectionBg(sectionId: string): string {
  if (sectionId === "pretest" || sectionId === "posttest") return "bg-blue-950/20"
  if (sectionId === "summary") return "bg-amber-950/20"
  if (sectionId.startsWith("discussion") || sectionId.startsWith("examples")) return "bg-emerald-950/10"
  if (sectionId.startsWith("keyterms")) return "bg-zinc-900/50"
  return ""
}

export default function LessonView({ lesson }: LessonViewProps) {
  return (
    <div className="px-4 py-6 md:px-8 md:py-8">
      <div className="mb-8">
        <span className="inline-block rounded-full bg-blue-600/20 px-3 py-1 text-xs font-medium text-blue-400">
          Lesson {lesson.number}
        </span>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-white">
          {lesson.title}
        </h2>
      </div>

      <div className="space-y-6">
        {lesson.sections.map(section => {
          const icon = sectionIcons[section.id] || guessIcon(section.id)
          const borderColor = getSectionColor(section.id)
          const bgColor = getSectionBg(section.id)

          if (section.type === "quiz") {
            return (
              <section
                key={section.id}
                id={`section-${section.id}`}
                className={`rounded-lg border border-zinc-800 ${bgColor}`}
              >
                <div className="p-5">
                  <QuizSection items={section.quiz!} title={section.title} />
                </div>
              </section>
            )
          }

          if (section.type === "bullets") {
            return (
              <section
                key={section.id}
                id={`section-${section.id}`}
                className={`rounded-lg border border-zinc-800 ${bgColor}`}
              >
                <div className={`border-l-2 ${borderColor} p-5`}>
                  <div className="mb-3 flex items-center gap-2">
                    {icon && <span className="text-zinc-400">{icon}</span>}
                    <h3 className="text-lg font-semibold text-white">{section.title}</h3>
                  </div>
                  <ul className="space-y-2">
                    {section.bullets!.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-zinc-300">
                        <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-zinc-600" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )
          }

          if (section.type === "keyterms") {
            return (
              <section
                key={section.id}
                id={`section-${section.id}`}
                className="rounded-lg border border-zinc-800 bg-zinc-900/50"
              >
                <div className="border-l-2 border-l-violet-600 p-5">
                  <div className="mb-3 flex items-center gap-2">
                    <BookMarked className="h-4 w-4 text-zinc-400" />
                    <h3 className="text-lg font-semibold text-white">{section.title}</h3>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {section.terms!.map((term, i) => (
                      <div key={i} className="rounded-md border border-zinc-800 bg-zinc-950 p-3">
                        <dt className="text-sm font-semibold text-violet-400">{term.term}</dt>
                        <dd className="mt-1 text-xs leading-relaxed text-zinc-400"><MathRenderer text={term.def} as="span" /></dd>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )
          }

          if (section.type === "references") {
            return (
              <section
                key={section.id}
                id={`section-${section.id}`}
                className="rounded-lg border border-zinc-800 bg-zinc-900/50"
              >
                <div className="border-l-2 border-l-zinc-600 p-5">
                  <h3 className="mb-4 text-lg font-semibold text-white">{section.title}</h3>
                  <ol className="space-y-2">
                    {section.refs!.map((ref, i) => (
                      <li key={i} className="text-xs leading-relaxed text-zinc-400">
                        <span className="mr-1.5 font-medium text-zinc-500">[{i + 1}]</span>
                        {ref.author} ({ref.title}). {ref.publisher}.
                      </li>
                    ))}
                  </ol>
                </div>
              </section>
            )
          }

          if (section.type === "text") {
            return (
              <section
                key={section.id}
                id={`section-${section.id}`}
                className={`rounded-lg border border-zinc-800 ${bgColor}`}
              >
                <div className={`border-l-2 ${borderColor} p-5`}>
                  <div className="mb-3 flex items-center gap-2">
                    {icon && <span className="text-zinc-400">{icon}</span>}
                    <h3 className="text-lg font-semibold text-white">{section.title}</h3>
                  </div>
                  <div className="space-y-3">
                    {section.paragraphs!.map((para, i) => (
                      <MathRenderer key={i} text={para} className="text-sm leading-relaxed text-zinc-300" />
                    ))}
                  </div>
                </div>
              </section>
            )
          }

          return null
        })}
      </div>
    </div>
  )
}
