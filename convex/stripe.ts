"use node"; // Helper to indicate this runs in Node environment
import { action } from "./_generated/server";
import { v } from "convex/values";
import Stripe from "stripe";

// Initialize Stripe (Env variable must be set in Convex Dashboard)
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: "2023-10-16",
});

export const createCheckoutSession = action({
    args: { gameId: v.id("games") },
    handler: async (ctx, args) => {
        const game = await ctx.runQuery("games:getGame", { id: args.gameId });
        if (!game) throw new Error("Game not found");
        if (!game.priceId) throw new Error("Game is free");

        const domain = process.env.HOST_URL || "http://localhost:3000";

        const session = await stripe.checkout.sessions.create({
            line_items: [
                {
                    price: game.priceId,
                    quantity: 1,
                },
            ],
            mode: "payment",
            success_url: `${domain}/success.html?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${domain}/cancel.html`,
            metadata: {
                gameId: args.gameId,
            },
        });

        return session.url;
    },
});
