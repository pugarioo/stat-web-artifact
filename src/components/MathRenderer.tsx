import katex from "katex"
import { useEffect } from "react"

function renderInline(latex: string): string {
  try {
    return katex.renderToString(latex, { throwOnError: false })
  } catch {
    return `<span class="text-red-400">${latex}</span>`
  }
}

function renderBlock(latex: string): string {
  try {
    return katex.renderToString(latex, { displayMode: true, throwOnError: false })
  } catch {
    return `<div class="text-red-400">${latex}</div>`
  }
}

function shouldAutoBlock(latex: string): boolean {
  if (latex.length < 30) return false
  const complexOps = /\\\\frac|\\\\sum|\\\\cup|\\\\cap|\\\\times|\\\\cdot|\\\\binom|\\\\prod/
  if (complexOps.test(latex)) return true
  if (latex.length > 50) return true
  if (latex.includes('=') && latex.length > 35) return true
  return false
}

interface Segment {
  type: "text" | "inline" | "block"
  content: string
}

function parseText(text: string): Segment[] {
  const segments: Segment[] = []
  let i = 0

  while (i < text.length) {
    const blockStart = text.indexOf("$$", i)
    const inlineStart = text.indexOf("$", i)

    if (blockStart === -1 && inlineStart === -1) {
      segments.push({ type: "text", content: text.slice(i) })
      break
    }

    let nextSpecial: number
    let isBlock = false

    if (blockStart !== -1 && (inlineStart === -1 || blockStart < inlineStart)) {
      nextSpecial = blockStart
      isBlock = true
    } else if (inlineStart !== -1 && text[inlineStart + 1] !== "$") {
      nextSpecial = inlineStart
      isBlock = false
    } else if (inlineStart !== -1 && text[inlineStart + 1] === "$") {
      nextSpecial = inlineStart
      isBlock = true
    } else {
      segments.push({ type: "text", content: text.slice(i) })
      break
    }

    if (nextSpecial > i) {
      segments.push({ type: "text", content: text.slice(i, nextSpecial) })
    }

    if (isBlock) {
      const end = text.indexOf("$$", nextSpecial + 2)
      if (end === -1) {
        segments.push({ type: "text", content: text.slice(nextSpecial) })
        break
      }
      segments.push({ type: "block", content: text.slice(nextSpecial + 2, end) })
      i = end + 2
    } else {
      const end = text.indexOf("$", nextSpecial + 1)
      if (end === -1) {
        segments.push({ type: "text", content: text.slice(nextSpecial) })
        break
      }
      segments.push({ type: "inline", content: text.slice(nextSpecial + 1, end) })
      i = end + 1
    }
  }

  return segments
}

function segmentsToHtml(segments: Segment[]): string {
  return segments.map(s => {
    switch (s.type) {
      case "inline":
        if (shouldAutoBlock(s.content)) {
          return '<div class="my-3 flex justify-center">' + renderBlock(s.content) + '</div>'
        }
        return renderInline(s.content)
      case "block":
        return '<div class="my-3 flex justify-center">' + renderBlock(s.content) + '</div>'
      case "text":
        return s.content
    }
  }).join("")
}

interface MathRendererProps {
  text: string
  as?: "p" | "span" | "div"
  className?: string
}

export default function MathRenderer({ text, as: Tag = "p", className }: MathRendererProps) {
  useEffect(() => {
    if (!document.getElementById("katex-css")) {
      const link = document.createElement("link")
      link.id = "katex-css"
      link.rel = "stylesheet"
      link.href = "https://cdn.jsdelivr.net/npm/katex@0.17.0/dist/katex.min.css"
      document.head.appendChild(link)
    }
  }, [])

  const segments = parseText(text)
  const hasMath = segments.some(s => s.type !== "text")

  if (!hasMath) {
    return <Tag className={className}>{text}</Tag>
  }

  const html = segmentsToHtml(segments)

  return (
    <Tag
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
