import { useState } from "react"
import type { QuizItem } from "@/data/lessons"
import { CheckCircle2, XCircle } from "lucide-react"

interface QuizSectionProps {
  items: QuizItem[]
  title: string
}

interface AnswerState {
  answered: boolean
  selected: boolean
}

export default function QuizSection({ items, title }: QuizSectionProps) {
  const [answers, setAnswers] = useState<AnswerState[]>(items.map(() => ({ answered: false, selected: false })))
  const [showAll, setShowAll] = useState(false)

  function handleAnswer(idx: number, value: boolean) {
    setAnswers(prev => prev.map((a, i) => i === idx ? { answered: true, selected: value } : a))
  }

  function resetQuiz() {
    setAnswers(items.map(() => ({ answered: false, selected: false })))
    setShowAll(false)
  }

  function revealAll() {
    setShowAll(true)
    setAnswers(items.map(() => ({ answered: true, selected: false })))
  }

  const correct = answers.filter(a => a.answered && a.selected === items[answers.indexOf(a)].answer).length
  const totalAnswered = answers.filter(a => a.answered).length

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-white">{title}</h3>
        <div className="flex gap-2">
          {totalAnswered > 0 && (
            <span className="text-sm text-zinc-400">
              {correct}/{totalAnswered} correct
            </span>
          )}
        </div>
      </div>

      <div className="space-y-3">
        {items.map((item, idx) => {
          const state = answers[idx]
          const isCorrect = state.answered && state.selected === item.answer
          const showCorrection = state.answered || showAll
          const correctAnswer = item.answer

          return (
            <div
              key={idx}
              className={`rounded-lg border p-4 transition-colors ${
                showCorrection
                  ? isCorrect
                    ? "border-green-700 bg-green-950/30"
                    : state.answered
                      ? "border-red-700 bg-red-950/30"
                      : showAll && !state.answered
                        ? "border-zinc-700 bg-zinc-900/50"
                        : "border-zinc-700 bg-zinc-900/50"
                  : "border-zinc-700 bg-zinc-900/50 hover:border-zinc-600"
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex-shrink-0 text-sm font-medium text-zinc-500">
                  {idx + 1}.
                </span>
                <div className="flex-1">
                  <p className="text-sm text-zinc-200">{item.statement}</p>
                  {!showCorrection ? (
                    <div className="mt-3 flex gap-2">
                      <button
                        onClick={() => handleAnswer(idx, true)}
                        className="rounded-md border border-zinc-600 px-4 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-500 hover:bg-zinc-800"
                      >
                        True
                      </button>
                      <button
                        onClick={() => handleAnswer(idx, false)}
                        className="rounded-md border border-zinc-600 px-4 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-500 hover:bg-zinc-800"
                      >
                        False
                      </button>
                    </div>
                  ) : (
                    <div className="mt-3 flex items-center gap-2">
                      {isCorrect ? (
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-500" />
                      )}
                      <span className={`text-xs font-medium ${isCorrect ? "text-green-400" : "text-red-400"}`}>
                        {isCorrect ? "Correct" : `Incorrect — answer is ${correctAnswer ? "True" : "False"}`}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="flex gap-3 pt-2">
        {totalAnswered < items.length && (
          <button
            onClick={revealAll}
            className="rounded-md border border-zinc-600 px-4 py-2 text-xs font-medium text-zinc-400 transition-colors hover:border-zinc-500 hover:text-zinc-300"
          >
            Reveal All Answers
          </button>
        )}
        {totalAnswered > 0 && (
          <button
            onClick={resetQuiz}
            className="rounded-md border border-zinc-600 px-4 py-2 text-xs font-medium text-zinc-400 transition-colors hover:border-zinc-500 hover:text-zinc-300"
          >
            Reset
          </button>
        )}
      </div>
    </div>
  )
}
