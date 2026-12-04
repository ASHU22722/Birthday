import { useEffect, useMemo, useRef, useState } from 'react'

/**
 * Types an array of paragraphs one character at a time.
 * Returns the visible text, a `done` flag and a `skip` function.
 */
export function useTypewriter(paragraphs, { speed = 15, start = true, linePause = 320 } = {}) {
  const full = useMemo(() => paragraphs.join('\n\n'), [paragraphs])
  const [index, setIndex] = useState(0)
  const [done, setDone] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    if (!start) return undefined
    setIndex(0)
    setDone(false)

    let i = 0
    const tick = () => {
      i += 1
      setIndex(i)
      if (i >= full.length) {
        setDone(true)
        return
      }
      const char = full[i - 1]
      let delay = speed
      if (char === '\n') delay = linePause
      else if ('.,!?'.includes(char)) delay = speed + 210
      else if (char === '️') delay = speed
      timerRef.current = window.setTimeout(tick, delay)
    }

    timerRef.current = window.setTimeout(tick, 500)
    return () => window.clearTimeout(timerRef.current)
  }, [full, speed, linePause, start])

  const skip = () => {
    window.clearTimeout(timerRef.current)
    setIndex(full.length)
    setDone(true)
  }

  return { text: full.slice(0, index), done, skip }
}
