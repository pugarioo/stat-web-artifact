import { useState, useEffect } from "react"
import { loadLessons, type LessonsData } from "@/data/lessons"
import Sidebar from "@/components/Sidebar"
import LessonView from "@/components/LessonView"
import { GraduationCap, Menu, X } from "lucide-react"

function LoadingScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950">
      <div className="text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600">
          <GraduationCap className="h-8 w-8 text-white" />
        </div>
        <h1 className="mb-2 text-xl font-bold text-white">Prob & Stats</h1>
        <p className="text-sm text-zinc-500">Loading module...</p>
        <div className="mx-auto mt-6 h-1 w-32 overflow-hidden rounded-full bg-zinc-800">
          <div className="h-full w-full origin-left animate-pulse rounded-full bg-blue-600" />
        </div>
      </div>
    </div>
  )
}

function ErrorScreen({ message }: { message: string }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950">
      <div className="max-w-md text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-900/50">
          <span className="text-2xl text-red-400">!</span>
        </div>
        <h2 className="mb-2 text-lg font-semibold text-white">Failed to Load</h2>
        <p className="text-sm text-zinc-500">{message}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 rounded-md bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-700"
        >
          Retry
        </button>
      </div>
    </div>
  )
}

export default function App() {
  const [data, setData] = useState<LessonsData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [activeLesson, setActiveLesson] = useState("lesson1")
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  useEffect(() => {
    loadLessons()
      .then(setData)
      .catch(err => setError(err.message))
  }, [])

  if (error) return <ErrorScreen message={error} />
  if (!data) return <LoadingScreen />

  const currentLesson = data.prelim.find(l => l.id === activeLesson) || data.prelim[0]

  function handleSelectLesson(id: string) {
    setActiveLesson(id)
    setMobileSidebarOpen(false)
  }

  return (
    <div className="flex min-h-screen bg-zinc-950">
      <Sidebar
        lessons={data.prelim}
        activeLesson={activeLesson}
        onSelectLesson={handleSelectLesson}
        mobileOpen={mobileSidebarOpen}
        onMobileClose={() => setMobileSidebarOpen(false)}
      />

      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      <main className="min-h-screen flex-1 overflow-y-auto">
        <div className="sticky top-0 z-20 flex items-center gap-3 border-b border-zinc-800 bg-zinc-950/95 px-4 py-3 backdrop-blur md:hidden">
          <button
            onClick={() => setMobileSidebarOpen(true)}
            className="rounded-md p-2 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <p className="text-sm font-semibold text-white">Prob & Stats</p>
            <p className="text-xs text-zinc-500">CPS 101</p>
          </div>
        </div>
        <LessonView lesson={currentLesson} />
      </main>
    </div>
  )
}
