import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
    args: {},
    handler: async (ctx) => {
        return await ctx.db.query("games").collect();
    },
});

export const getGame = query({
    args: { id: v.id("games") },
    handler: async (ctx, args) => {
        return await ctx.db.get(args.id);
    },
});

export const purchaseGame = mutation({
    args: { gameId: v.id("games"), stripeSessionId: v.string() },
    handler: async (ctx, args) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) {
            throw new Error("Not authenticated");
        }

        // Find or create user
        const user = await ctx.db
            .query("users")
            .withIndex("by_token", (q) => q.eq("tokenIdentifier", identity.tokenIdentifier))
            .first();

        // Note: robust user creation should handle race conditions or be separate
        if (!user) throw new Error("User not found");

        await ctx.db.insert("purchases", {
            userId: user._id,
            gameId: args.gameId,
            stripeSessionId: args.stripeSessionId,
            status: "completed", // In real app, confirm via Stripe webhook
        });
    },
});
