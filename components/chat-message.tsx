"use client"

import { type UIMessage } from "ai"
import { Bot, User } from "lucide-react"
import { ProductCard, ProductCardSkeleton } from "@/components/product-card"

interface ChatMessageProps {
  message: UIMessage
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isAssistant = message.role === "assistant"

  return (
    <div className={`flex gap-3 ${isAssistant ? "" : "flex-row-reverse"}`}>
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
          isAssistant
            ? "bg-primary/10 text-primary"
            : "bg-secondary text-secondary-foreground"
        }`}
      >
        {isAssistant ? (
          <Bot className="h-4 w-4" />
        ) : (
          <User className="h-4 w-4" />
        )}
      </div>

      <div
        className={`flex max-w-[85%] flex-col gap-3 ${
          isAssistant ? "" : "items-end"
        }`}
      >
        {message.parts.map((part, index) => {
          switch (part.type) {
            case "text":
              if (!part.text) return null
              return (
                <div
                  key={index}
                  className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    isAssistant
                      ? "bg-card text-card-foreground border border-border"
                      : "bg-primary text-primary-foreground"
                  }`}
                >
                  <MessageText text={part.text} />
                </div>
              )

            case "tool-searchProducts":
              if (part.state === "output-available" && part.output?.products) {
                const products = part.output.products
                if (products.length === 0) return null
                return (
                  <div key={index} className="w-full">
                    <div
                      className={`grid gap-3 ${
                        products.length === 1
                          ? "grid-cols-1 max-w-xs"
                          : products.length === 2
                          ? "grid-cols-1 sm:grid-cols-2"
                          : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                      }`}
                    >
                      {products.map(
                        (product: {
                          id: string
                          name: string
                          brand: string
                          category: string
                          price: number
                          rating: number
                          reviewCount: number
                          description: string
                          features: string[]
                          image: string
                          inStock: boolean
                        }) => (
                          <ProductCard key={product.id} product={product} />
                        )
                      )}
                    </div>
                  </div>
                )
              }
              if (
                part.state === "input-available" ||
                part.state === "input-streaming"
              ) {
                return (
                  <div key={index} className="w-full">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      <ProductCardSkeleton />
                      <ProductCardSkeleton />
                      <ProductCardSkeleton />
                    </div>
                  </div>
                )
              }
              return null

            case "tool-getProductDetails":
              if (part.state === "output-available" && part.output?.product) {
                return (
                  <div key={index} className="w-full max-w-xs">
                    <ProductCard product={part.output.product} />
                  </div>
                )
              }
              if (
                part.state === "input-available" ||
                part.state === "input-streaming"
              ) {
                return (
                  <div key={index} className="w-full max-w-xs">
                    <ProductCardSkeleton />
                  </div>
                )
              }
              return null

            case "tool-compareProducts":
              if (part.state === "output-available" && part.output?.products) {
                return (
                  <div key={index} className="w-full">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {part.output.products.map(
                        (product: {
                          id: string
                          name: string
                          brand: string
                          category: string
                          price: number
                          rating: number
                          reviewCount: number
                          description: string
                          features: string[]
                          image: string
                          inStock: boolean
                        }) => (
                          <ProductCard key={product.id} product={product} />
                        )
                      )}
                    </div>
                  </div>
                )
              }
              return null

            default:
              return null
          }
        })}
      </div>
    </div>
  )
}

function MessageText({ text }: { text: string }) {
  const lines = text.split("\n")
  return (
    <div className="flex flex-col gap-1">
      {lines.map((line, i) => {
        if (!line.trim()) return <br key={i} />

        // Bold text
        const formatted = line.replace(
          /\*\*(.*?)\*\*/g,
          '<strong class="font-semibold text-foreground">$1</strong>'
        )

        return (
          <p
            key={i}
            dangerouslySetInnerHTML={{ __html: formatted }}
          />
        )
      })}
    </div>
  )
}

export function TypingIndicator() {
  return (
    <div className="flex gap-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Bot className="h-4 w-4" />
      </div>
      <div className="flex items-center gap-1.5 rounded-2xl bg-card border border-border px-4 py-3">
        <div className="h-2 w-2 rounded-full bg-muted-foreground animate-pulse-dot" />
        <div
          className="h-2 w-2 rounded-full bg-muted-foreground animate-pulse-dot"
          style={{ animationDelay: "0.2s" }}
        />
        <div
          className="h-2 w-2 rounded-full bg-muted-foreground animate-pulse-dot"
          style={{ animationDelay: "0.4s" }}
        />
      </div>
    </div>
  )
}
