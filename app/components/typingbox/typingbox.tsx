"use client"
import React, { useState, useEffect } from 'react'
import { faker } from "@faker-js/faker"
import RestartButton from './RestartButton'
import Results from './Results'
import UserTypings from './UserTypings'
import useEngine from '@/app/hooks/useEngine'
import { calculateAccuracyPercentage } from '@/lib/helpers'

export default function TypingBox() {
    const { state, words, timeLeft, typed, errors, restart, totalTyped } = useEngine()

    // user auth check
    const [mounted, setMounted] = useState(false)
    useEffect(() => setMounted(true), [])
    if (!mounted) return null
    
    return (
        <>
            <CountdownTimer timeLeft={timeLeft} />
            <WordsContainer>
                <GeneratedWords words={words} />
                <UserTypings className="absolute inset-0" words={words} userInput={typed} />
            </WordsContainer>
            <RestartButton
                className="mx-auto mt-10 text-slate-500"
                onRestart={restart}
            />
            <Results
                state={state}
                className="mt-10"
                errors={errors}
                accuracyPercentage={calculateAccuracyPercentage(errors, totalTyped)}
                total={totalTyped}
            />
        </>
    )
}

const WordsContainer = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="relative text-3xl leading-relaxed break-all mt-3">
            {children}
        </div>
    )
}

const GeneratedWords = ({ words }: { words: string }) => {
    return (
        <div className="text-slate-500">{words}</div>
    )
}

const CountdownTimer = ({ timeLeft }: { timeLeft: number }) => {
    return (
        <h2 className="text-2xl">Time: {timeLeft}</h2>
    )
}