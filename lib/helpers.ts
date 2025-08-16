export const formatPercentage = (percentage: number) => {
    return percentage.toFixed(0) + "%"
}

export const countErrors = (actual: string, expected: string) => {
    const expectedArray = expected.split("")

    return expectedArray.reduce((acc, expectedChar, index) => {
        const actualChar = actual[index]
        if (actualChar !== expectedChar) {
            acc += 1
        }
        return acc
    }, 0)
}

export const calculateAccuracyPercentage = (errors: number, total: number) => {
    if (total > 0) {
        const correct = total - errors
        return (correct / total) * 100
    }
    
    return 0
}