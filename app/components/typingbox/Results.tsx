import { formatPercentage, calculateWPM } from "@/lib/helpers"
import { motion } from "framer-motion"
import { State } from "@/app/hooks/useEngine"

const Results = ({
    state,
    errors,
    accuracyPercentage,
    total,
    className,
} : {
    state: State,
    errors: number,
    accuracyPercentage: number,
    total: number,
    className?: string,
}) => {
    const initial = { opacity: 0 }
    const animate = { opacity: 1 }
    const duration = { duration: 0.3 }

    if (state !== "finish") return null

    return (
        <motion.ul className={`flex flex-col items-center space-y-3 ${className}`}>
            <motion.li 
                initial={initial}
                animate={animate}
                transition={{ ...duration, delay: 0.3 }}
                className="text-xl font-bold"
            >
                Results:
            </motion.li>
            <motion.li initial={initial} animate={animate} transition={{ ...duration, delay: 0.5 }}>Accuracy: {formatPercentage(accuracyPercentage)}</motion.li>
            <motion.li initial={initial} animate={animate} transition={{ ...duration, delay: 0.7 }} className="text-red-500">Errors: {errors}</motion.li>
            <motion.li initial={initial} animate={animate} transition={{ ...duration, delay: 0.9 }}>Total: {total} characters</motion.li>
            <motion.li initial={initial} animate={animate} transition={{ ...duration, delay: 1.1 }}>WPM: {calculateWPM(total, 30)}</motion.li>
        </motion.ul>
    )
}

export default Results;