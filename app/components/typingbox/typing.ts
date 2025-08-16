// Types for formatted word
export type FormattedLetter = {
    char: string;
    id: string;
}

export type FormattedWord = {
    letters: FormattedLetter[];
    id: string;
}

const words = [
    // Common words
    "the", "and", "but", "for", "with", "from", "that", "this",
    "have", "will", "what", "when", "where", "why", "how", "who",
    
    // Actions
    "walk", "run", "jump", "dance", "sing", "laugh", "smile", "play",
    "write", "read", "speak", "listen", "think", "dream", "sleep", "eat",
    
    // Descriptions
    "happy", "bright", "quick", "slow", "soft", "hard", "warm", "cool",
    "sweet", "fresh", "clean", "clear", "light", "dark", "strong", "quiet",
    
    // Nature
    "tree", "flower", "river", "ocean", "mountain", "forest", "sky", "sun",
    "moon", "star", "rain", "snow", "wind", "cloud", "bird", "fish",
    
    // Everyday objects
    "book", "chair", "table", "door", "window", "house", "room", "bed",
    "phone", "clock", "glass", "plate", "food", "water", "paper", "pen",
    
    // Colors
    "blue", "green", "red", "yellow", "purple", "orange", "white", "black",
    "brown", "pink", "gray", "silver", "golden", "rainbow",
    
    // Time
    "today", "tomorrow", "yesterday", "morning", "evening", "night", "week",
    "month", "year", "spring", "summer", "autumn", "winter", "time",
    
    // People
    "friend", "family", "mother", "father", "sister", "brother", "child",
    "baby", "teacher", "student", "neighbor", "person", "people", "group",
    
    // Places
    "home", "school", "park", "store", "market", "garden", "beach", "city",
    "town", "street", "road", "path", "bridge", "building", "library"
]

function randomWord() {
    const randomIndex = Math.floor(Math.random() * words.length);
    return words[randomIndex];
}

export function formatWord(word: string, wordIndex: number): FormattedWord {
    return {
        id: `word-${wordIndex}`,
        letters: word.split('').map((char, letterIndex) => ({
            char,
            id: `${wordIndex}-${letterIndex}`
        }))
    };
}

export function generateWords(count: number = 100): FormattedWord[] {
    const generatedWords: FormattedWord[] = [];
    for (let i = 0; i < count; i++) {
        generatedWords.push(formatWord(randomWord(), i));
    }
    return generatedWords;
}