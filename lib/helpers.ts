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

export const calculateWPM = (totalCharacters: number, timeInSeconds: number) => {
    if (timeInSeconds === 0) {
        return 0
    }
    
    // Standard WPM calculation: (characters / 5) / (time in minutes)
    // Divide by 5 because average word length is considered 5 characters
    const wordsTyped = totalCharacters / 5
    const timeInMinutes = timeInSeconds / 60
    
    return Math.round(wordsTyped / timeInMinutes)
}