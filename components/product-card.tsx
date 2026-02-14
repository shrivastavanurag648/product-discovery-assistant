"use client"

import Image from "next/image"
import { Star, Check } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface ProductCardProps {
  product: {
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
  }
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group overflow-hidden rounded-lg border border-border bg-card transition-all hover:border-primary/30">
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 300px"
        />
      </div>
      <div className="flex flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {product.brand}
            </p>
            <h3 className="mt-1 font-semibold text-card-foreground leading-snug">
              {product.name}
            </h3>
          </div>
          <span className="shrink-0 text-lg font-bold text-primary">
            ${product.price}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2">
          {product.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {product.features.slice(0, 3).map((feature) => (
            <Badge
              key={feature}
              variant="secondary"
              className="text-[11px] font-normal bg-secondary text-secondary-foreground"
            >
              {feature}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-border">
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-0.5">
              <Star className="h-3.5 w-3.5 fill-primary text-primary" />
              <span className="text-sm font-medium text-card-foreground">
                {product.rating}
              </span>
            </div>
            <span className="text-xs text-muted-foreground">
              ({product.reviewCount.toLocaleString()})
            </span>
          </div>
          {product.inStock && (
            <div className="flex items-center gap-1 text-xs text-emerald-400">
              <Check className="h-3 w-3" />
              <span>In Stock</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card">
      <div className="aspect-[4/3] animate-pulse bg-secondary" />
      <div className="flex flex-col gap-3 p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="h-3 w-16 animate-pulse rounded bg-secondary" />
            <div className="mt-2 h-5 w-32 animate-pulse rounded bg-secondary" />
          </div>
          <div className="h-6 w-14 animate-pulse rounded bg-secondary" />
        </div>
        <div className="h-4 w-full animate-pulse rounded bg-secondary" />
        <div className="h-4 w-3/4 animate-pulse rounded bg-secondary" />
        <div className="flex gap-1.5">
          <div className="h-5 w-20 animate-pulse rounded-full bg-secondary" />
          <div className="h-5 w-16 animate-pulse rounded-full bg-secondary" />
        </div>
      </div>
    </div>
  )
}
