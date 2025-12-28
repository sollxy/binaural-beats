import { useState, useEffect, useRef } from 'react'

const CountdownTimer = ({ duration, isPlaying, onComplete, currentPresetName, isSmall }) => {
  const [timeLeft, setTimeLeft] = useState(duration)
  const hasCompletedRef = useRef(false)

  // Reset completion guard when duration changes (new preset or manual reset)
  useEffect(() => {
    setTimeLeft(duration)
    hasCompletedRef.current = false
  }, [duration])

  useEffect(() => {
    if (!isPlaying) return

    if (timeLeft <= 0) {
      if (!hasCompletedRef.current && onComplete) {
        hasCompletedRef.current = true
        onComplete()
      }
      return
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        const next = prev - 1
        if (next <= 0) {
          clearInterval(interval)
          if (!hasCompletedRef.current && onComplete) {
            hasCompletedRef.current = true
            onComplete()
          }
          return 0
        }
        return next
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isPlaying, timeLeft, onComplete])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const progress = duration > 0 ? (timeLeft / duration) * 100 : 0

  if (isSmall) {
    return (
      <div className="flex flex-col items-end gap-1">
        <span className="text-xl font-black text-white font-mono leading-none">
          {formatTime(timeLeft)}
        </span>
        <div className="w-16 bg-slate-700 rounded-full h-1 overflow-hidden">
          <div
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-full transition-all duration-1000"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="w-full mb-6">
      <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
        <div className="flex items-center justify-between mb-2">
          <div>
            <span className="text-slate-300 text-sm font-medium">Timer</span>
            {currentPresetName && (
              <div className="text-xs text-slate-400 mt-1">{currentPresetName}</div>
            )}
          </div>
          <span className="text-2xl font-bold text-white font-mono">
            {formatTime(timeLeft)}
          </span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  )
}

export default CountdownTimer


