import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    games: defineTable({
        title: v.string(),
        description: v.string(),
        thumbnail: v.string(),
        genre: v.optional(v.string()), // Added genre
        isPremium: v.boolean(),
        rating: v.number(),
        plays: v.string(),
        playUrl: v.string(), // URL to the actual game file/iframe
        priceId: v.optional(v.string()), // Stripe Price ID
    }),
    users: defineTable({
        name: v.string(),
        email: v.string(),
        tokenIdentifier: v.string(),
        balance: v.number(), // In-game currency
        isMember: v.boolean(),
        avatar: v.optional(v.string()),
        inventory: v.array(v.string()), // IDs of owned items
    }).index("by_token", ["tokenIdentifier"]),

    store_items: defineTable({
        type: v.string(), // "currency", "avatar", "skin", "game"
        itemId: v.string(),
        name: v.string(),
        description: v.string(),
        price: v.number(),
        assetUrl: v.string(),
    }),

    purchases: defineTable({
        userId: v.id("users"),
        itemId: v.string(),
        type: v.string(),
        cost: v.number(),
        timestamp: v.number(),
    }).index("by_user", ["userId"]),
});
