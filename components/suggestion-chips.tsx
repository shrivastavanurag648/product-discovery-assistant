"use client"

import {
  Headphones,
  Watch,
  Camera,
  Keyboard,
  Tablet,
  Speaker,
} from "lucide-react"
import type { ReactNode } from "react"

interface SuggestionChipsProps {
  onSelect: (text: string) => void
}

const suggestions: { icon: ReactNode; label: string; query: string }[] = [
  {
    icon: <Headphones className="h-4 w-4" />,
    label: "Best headphones for work",
    query: "I'm looking for premium headphones for working from home. I need great noise cancellation.",
  },
  {
    icon: <Watch className="h-4 w-4" />,
    label: "Fitness smartwatch",
    query: "Can you recommend a smartwatch for fitness tracking and health monitoring?",
  },
  {
    icon: <Camera className="h-4 w-4" />,
    label: "Camera for creators",
    query: "I want a professional camera for photography and video content creation.",
  },
  {
    icon: <Keyboard className="h-4 w-4" />,
    label: "Mechanical keyboard",
    query: "I need a premium mechanical keyboard for coding and writing.",
  },
  {
    icon: <Tablet className="h-4 w-4" />,
    label: "Creative tablet",
    query: "What tablet would you recommend for digital art and design work?",
  },
  {
    icon: <Speaker className="h-4 w-4" />,
    label: "Portable speaker",
    query: "I'm looking for a portable speaker for outdoor use. It needs to be waterproof.",
  },
]

export function SuggestionChips({ onSelect }: SuggestionChipsProps) {
  return (
    <div className="flex flex-col items-center gap-8">
      <div className="flex flex-col items-center gap-3">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-7 w-7 text-primary"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
            />
          </svg>
        </div>
        <div className="text-center">
          <h2 className="text-xl font-semibold text-foreground text-balance">
            What are you looking for?
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Describe what you need and I{"'"}ll find the perfect product for you.
          </p>
        </div>
      </div>

      <div className="grid w-full max-w-lg grid-cols-2 gap-2">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion.label}
            onClick={() => onSelect(suggestion.query)}
            className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-4 py-3 text-left text-sm text-card-foreground transition-all hover:border-primary/30 hover:bg-secondary"
          >
            <span className="text-muted-foreground">{suggestion.icon}</span>
            <span>{suggestion.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
