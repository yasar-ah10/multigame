import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const login = mutation({
    args: { name: v.string(), email: v.string() },
    handler: async (ctx, args) => {
        // Check if user exists
        const user = await ctx.db
            .query("users")
            .withIndex("by_token", (q) => q.eq("tokenIdentifier", args.email)) // Using email as token for simple simulation
            .first();

        if (user) {
            return user;
        }

        // Create new user
        const newUserId = await ctx.db.insert("users", {
            name: args.name,
            email: args.email,
            tokenIdentifier: args.email, // Simulating auth token with email
            balance: 100, // Starting balance
            isMember: false,
            inventory: [],
        });

        return await ctx.db.get(newUserId);
    },
});

export const getUser = query({
    args: { userId: v.id("users") },
    handler: async (ctx, args) => {
        return await ctx.db.get(args.userId);
    },
});

export const updateBalance = mutation({
    args: { userId: v.id("users"), amount: v.number() },
    handler: async (ctx, args) => {
        const user = await ctx.db.get(args.userId);
        if (!user) throw new Error("User not found");

        await ctx.db.patch(args.userId, {
            balance: user.balance + args.amount,
        });
    },
});

export const purchaseItem = mutation({
    args: { userId: v.id("users"), itemId: v.string(), cost: v.number(), type: v.string() },
    handler: async (ctx, args) => {
        const user = await ctx.db.get(args.userId);
        if (!user) throw new Error("User not found");

        if (user.balance < args.cost) {
            throw new Error("Insufficient funds");
        }

        // Deduct balance
        await ctx.db.patch(args.userId, {
            balance: user.balance - args.cost,
            inventory: [...user.inventory, args.itemId],
        });

        // Log purchase (optional, if purchased table exists)
        // await ctx.db.insert("purchases", { ... }) 

        return { success: true };
    }
});

export const upgradeMembership = mutation({
    args: { userId: v.id("users"), cost: v.number() },
    handler: async (ctx, args) => {
        const user = await ctx.db.get(args.userId);
        if (!user) throw new Error("User not found");

        if (user.balance < args.cost) { // Assuming upgrading costs coins? Or simulated real money?
            // If real money, we might not deduct balance, but for now let's assume it's valid
        }

        await ctx.db.patch(args.userId, {
            isMember: true,
            // optionally add bonus
            balance: user.balance + 1000,
        });

        return { success: true };
    }
});
