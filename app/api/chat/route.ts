import {
  convertToModelMessages,
  stepCountIs,
  streamText,
  tool,
  UIMessage,
} from "ai"
import { z } from "zod"
import { searchProducts, products } from "@/lib/products"

export const maxDuration = 30

const searchProductsTool = tool({
  description:
    "Search the product catalog to find products matching the user's needs. Use this whenever the user asks about products, recommendations, or wants to find something to buy. Search with relevant keywords from the user's request.",
  inputSchema: z.object({
    query: z
      .string()
      .describe(
        "Search query based on what the user is looking for - include product type, use case, features, or brand"
      ),
    maxResults: z
      .number()
      .nullable()
      .describe("Maximum number of results to return, defaults to 3"),
  }),
  execute: async ({ query, maxResults }) => {
    const results = searchProducts(query)
    const limit = maxResults ?? 3
    return {
      products: results.slice(0, limit).map((p) => ({
        id: p.id,
        name: p.name,
        brand: p.brand,
        category: p.category,
        price: p.price,
        rating: p.rating,
        reviewCount: p.reviewCount,
        description: p.description,
        features: p.features,
        image: p.image,
        inStock: p.inStock,
      })),
      totalFound: results.length,
    }
  },
})

const getProductDetailsTool = tool({
  description:
    "Get detailed information about a specific product by ID. Use this when the user asks for more details about a specific product.",
  inputSchema: z.object({
    productId: z.string().describe("The product ID to look up"),
  }),
  execute: async ({ productId }) => {
    const product = products.find((p) => p.id === productId)
    if (!product) return { error: "Product not found" }
    return { product }
  },
})

const compareProductsTool = tool({
  description:
    "Compare two or more products side by side. Use this when the user wants to compare products or is deciding between options.",
  inputSchema: z.object({
    productIds: z
      .array(z.string())
      .describe("Array of product IDs to compare"),
  }),
  execute: async ({ productIds }) => {
    const found = productIds
      .map((id) => products.find((p) => p.id === id))
      .filter(Boolean)
    return { products: found }
  },
})

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()

  const result = streamText({
    model: "openai/gpt-4o-mini",
    system: `You are a sophisticated product discovery concierge. Your role is to help users find the perfect products through natural, engaging conversation.

Guidelines:
- Be warm, knowledgeable, and concise
- Always use the searchProducts tool when users ask about products or recommendations
- Present product recommendations naturally in your conversation - mention key highlights
- When showing products, briefly explain WHY each product is a good match for the user's needs
- Ask clarifying questions if the user's needs are unclear (budget, use case, preferences)
- You can compare products when users are deciding between options
- Use the product data to give specific, accurate information
- Keep responses focused and not overly long
- Format prices with $ sign
- If no products match, suggest alternatives or ask the user to refine their search
- IMPORTANT: After using the searchProducts tool, you MUST present the results in a natural way. Reference products by name, mention their price and standout features.`,
    messages: await convertToModelMessages(messages),
    tools: {
      searchProducts: searchProductsTool,
      getProductDetails: getProductDetailsTool,
      compareProducts: compareProductsTool,
    },
    stopWhen: stepCountIs(3),
  })

  return result.toUIMessageStreamResponse()
}
