import { ChevronDown, ChevronRight, BookOpen, GraduationCap, X } from "lucide-react"
import { useState } from "react"
import type { Lesson } from "@/data/lessons"

interface SidebarProps {
  lessons: Lesson[]
  activeLesson: string
  onSelectLesson: (id: string) => void
  mobileOpen: boolean
  onMobileClose: () => void
}

interface TermGroup {
  label: string
  lessons: { id: string; title: string }[]
  active?: boolean
  dimmed?: boolean
}

export default function Sidebar({ lessons, activeLesson, onSelectLesson, mobileOpen, onMobileClose }: SidebarProps) {
  const [prelimOpen, setPrelimOpen] = useState(true)

  const groups: TermGroup[] = [
    {
      label: "Prelim",
      lessons: lessons.map(l => ({ id: l.id, title: `Lesson ${l.number}: ${l.title}` })),
      active: true
    },
    {
      label: "Midterm",
      lessons: [{ id: "midterm-placeholder", title: "Coming Soon" }],
      dimmed: true
    },
    {
      label: "Finals",
      lessons: [{ id: "finals-placeholder", title: "Coming Soon" }],
      dimmed: true
    }
  ]

  return (
    <>
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-zinc-800 bg-zinc-950 transition-transform duration-200 md:static md:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-semibold text-white">Prob & Stats</h1>
              <p className="text-xs text-zinc-500">CPS 101</p>
            </div>
          </div>
          <button
            onClick={onMobileClose}
            className="rounded-md p-1 text-zinc-500 hover:text-zinc-300 md:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {groups.map(group => (
            <div key={group.label} className="mb-2">
              <button
                onClick={() => group.active && setPrelimOpen(!prelimOpen)}
                className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-xs font-semibold uppercase tracking-wider ${
                  group.dimmed ? "text-zinc-700" : "text-zinc-400 hover:text-zinc-300"
                }`}
              >
                {group.active ? (
                  prelimOpen ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />
                ) : (
                  <span className="w-3.5" />
                )}
                {group.label}
              </button>

              {(!group.active || prelimOpen) && (
                <div className="ml-2 mt-1 space-y-0.5">
                  {group.lessons.map(l => {
                    const isActive = l.id === activeLesson
                    return (
                      <button
                        key={l.id}
                        onClick={() => !group.dimmed && onSelectLesson(l.id)}
                        disabled={group.dimmed}
                        className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm transition-colors ${
                          group.dimmed
                            ? "text-zinc-700 cursor-not-allowed"
                            : isActive
                              ? "bg-blue-600/15 text-blue-400"
                              : "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-300"
                        }`}
                      >
                        {!group.dimmed && <BookOpen className="h-3.5 w-3.5 flex-shrink-0" />}
                        <span className="truncate">{l.title}</span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="border-t border-zinc-800 px-5 py-3">
          <p className="text-xs text-zinc-600">Joshua Lopez</p>
        </div>
      </aside>
    </>
  )
}
