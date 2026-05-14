import { useState, useEffect, useCallback } from "react"

interface UseTimerProps {
  duration: number // in minutes
  onTimeUp?: () => void
  autoStart?: boolean
}

interface UseTimerReturn {
  timeLeft: number // in seconds
  isRunning: boolean
  isPaused: boolean
  isTimeUp: boolean
  start: () => void
  pause: () => void
  resume: () => void
  reset: () => void
  formatTime: () => string
}

export function useTimer({
  duration,
  onTimeUp,
  autoStart = false,
}: UseTimerProps): UseTimerReturn {
  const [timeLeft, setTimeLeft] = useState(duration * 60)
  const [isRunning, setIsRunning] = useState(autoStart)
  const [isPaused, setIsPaused] = useState(false)
  const [isTimeUp, setIsTimeUp] = useState(false)

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (isRunning && !isPaused && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false)
            setIsTimeUp(true)
            onTimeUp?.()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isRunning, isPaused, timeLeft, onTimeUp])

  const start = useCallback(() => {
    setIsRunning(true)
    setIsPaused(false)
  }, [])

  const pause = useCallback(() => {
    setIsPaused(true)
  }, [])

  const resume = useCallback(() => {
    setIsPaused(false)
  }, [])

  const reset = useCallback(() => {
    setTimeLeft(duration * 60)
    setIsRunning(false)
    setIsPaused(false)
    setIsTimeUp(false)
  }, [duration])

  const formatTime = useCallback(() => {
    const hours = Math.floor(timeLeft / 3600)
    const minutes = Math.floor((timeLeft % 3600) / 60)
    const seconds = timeLeft % 60

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
    }
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }, [timeLeft])

  return {
    timeLeft,
    isRunning,
    isPaused,
    isTimeUp,
    start,
    pause,
    resume,
    reset,
    formatTime,
  }
}

export default useTimer