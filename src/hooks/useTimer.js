import { useState, useEffect, useCallback, useRef } from 'react'

export function useTimer(initialMinutes = 45) {
  const [secondsLeft, setSecondsLeft] = useState(initialMinutes * 60)
  const [isRunning, setIsRunning] = useState(false)
  const intervalRef = useRef(null)

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const start = useCallback(() => setIsRunning(true), [])
  const pause = useCallback(() => setIsRunning(false), [])

  const reset = useCallback((minutes = initialMinutes) => {
    clearTimer()
    setIsRunning(false)
    setSecondsLeft(minutes * 60)
  }, [clearTimer, initialMinutes])

  useEffect(() => {
    if (isRunning && secondsLeft > 0) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft((prev) => prev - 1)
      }, 1000)
    } else if (secondsLeft === 0) {
      clearTimer()
      setIsRunning(false)
    }
    return clearTimer
  }, [isRunning, secondsLeft, clearTimer])

  const minutes = Math.floor(secondsLeft / 60)
  const seconds = secondsLeft % 60
  const progress = ((initialMinutes * 60 - secondsLeft) / (initialMinutes * 60)) * 100

  return {
    minutes,
    seconds,
    secondsLeft,
    isRunning,
    progress,
    start,
    pause,
    reset,
    formatted: `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`,
  }
}
