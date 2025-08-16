import { useCallback, useState, useRef, useEffect } from "react"

const useCountdown = (seconds: number) => {
    const [timeLeft, setTimeLeft] = useState(seconds)
    const intervalRef = useRef<NodeJS.Timeout | null>(null)

    const startCountdown = useCallback(() => {
        console.log("Starting countdown...")

        intervalRef.current = setInterval(() => {
            setTimeLeft((timeLeft) => timeLeft - 1)
        }, 1000)
    }, [setTimeLeft])

    const resetCountdown = useCallback(() => {
        console.log("Resetting countdown...")

        if (intervalRef.current) {
            clearInterval(intervalRef.current)
        }

        setTimeLeft(seconds)
    }, [seconds])

    // when the countdown reaches 0, stop the countdown
    useEffect(() => {
        if (!timeLeft && intervalRef.current) {
            console.log("Countdown reached 0")

            clearInterval(intervalRef.current)
        }
    }, [timeLeft, intervalRef])

    return { timeLeft, startCountdown, resetCountdown }
}

export default useCountdown