import { mutation } from "./_generated/server";

const games = [
    { title: 'Subway Run', genre: 'Action', rating: 4.8, plays: '2.5M', isPremium: false, thumbnail: 'linear-gradient(45deg, #FF416C, #FF4B2B)' },
    { title: 'Market Boss', genre: 'Simulation', rating: 4.6, plays: '800K', isPremium: false, thumbnail: 'linear-gradient(45deg, #F37335, #FDC830)' },
    { title: 'Stick Fighter', genre: 'Fighting', rating: 4.5, plays: '1.2M', isPremium: false, thumbnail: 'linear-gradient(45deg, #8E2DE2, #4A00E0)' },
    { title: 'Retro Bowl Pro', genre: 'Sports', rating: 4.9, plays: '3M', isPremium: true, thumbnail: 'linear-gradient(45deg, #00b09b, #96c93d)' },
    { title: 'Teacher Prank', genre: '3D', rating: 4.2, plays: '500K', isPremium: true, thumbnail: 'linear-gradient(45deg, #833ab4, #fd1d1d)' },
    { title: 'Drift King', genre: 'Racing', rating: 4.4, plays: '900K', isPremium: false, thumbnail: 'linear-gradient(45deg, #DD2476, #FF512F)' },
    { title: 'Moto Extreme', genre: 'Racing', rating: 4.7, plays: '1.8M', isPremium: false, thumbnail: 'linear-gradient(45deg, #1fa2ff, #12d8fa, #a6ffcb)' },
    { title: 'Temple Dash', genre: 'Action', rating: 4.5, plays: '5M', isPremium: true, thumbnail: 'linear-gradient(45deg, #16222A, #3A6073)' },
    { title: 'Candy Match', genre: 'Puzzle', rating: 4.3, plays: '1.5M', isPremium: false, thumbnail: 'linear-gradient(45deg, #ff9a9e, #fecfef)' },
    { title: 'Bubble Shooter', genre: 'Puzzle', rating: 4.1, plays: '900K', isPremium: false, thumbnail: 'linear-gradient(45deg, #a18cd1, #fbc2eb)' },
    { title: 'Stack Tower', genre: 'Skill', rating: 4.0, plays: '600K', isPremium: false, thumbnail: 'linear-gradient(45deg, #84fab0, #8fd3f4)' },
    { title: 'Helix Jump', genre: 'Skill', rating: 4.6, plays: '3M', isPremium: false, thumbnail: 'linear-gradient(45deg, #fccb90, #d57eeb)' },
    { title: 'Zombie Defense', genre: 'Strategy', rating: 4.7, plays: '800K', isPremium: true, thumbnail: 'linear-gradient(45deg, #e96443, #904e95)' },
    { title: 'Chess Master', genre: 'Strategy', rating: 4.5, plays: '200K', isPremium: false, thumbnail: 'linear-gradient(45deg, #2C3E50, #4CA1AF)' },
    { title: 'Solitaire Pro', genre: 'Card', rating: 4.2, plays: '500K', isPremium: false, thumbnail: 'linear-gradient(45deg, #141E30, #243B55)' },
    { title: 'Poker Night', genre: 'Card', rating: 4.4, plays: '300K', isPremium: true, thumbnail: 'linear-gradient(45deg, #DA22FF, #9733EE)' },
    { title: 'Sniper Elite', genre: 'Shooting', rating: 4.8, plays: '1M', isPremium: true, thumbnail: 'linear-gradient(45deg, #0cebeb, #20e3b2, #29ffc6)' },
    { title: 'Tank Wars', genre: 'Action', rating: 4.3, plays: '700K', isPremium: false, thumbnail: 'linear-gradient(45deg, #CB356B, #BD3F32)' },
    { title: 'Farm Simulator', genre: 'Simulation', rating: 4.5, plays: '600K', isPremium: false, thumbnail: 'linear-gradient(45deg, #56ab2f, #a8e063)' },
    { title: 'City Builder', genre: 'Simulation', rating: 4.4, plays: '400K', isPremium: true, thumbnail: 'linear-gradient(45deg, #3a7bd5, #3a6073)' }
];

const storeItems = [
    { itemId: 'elite-pass', type: 'membership', name: 'Elite Operator Pass', price: 14.99, icon: '🎖️', description: 'Double XP, Monthly 1000 Coins, Elite Badge, Exclusive "Ghost" Skin.' },
    { itemId: '1000-coins', type: 'currency', name: '1000 Coins', price: 9.99, icon: '💰', description: '1000 Coins' },
    { itemId: '5000-coins', type: 'currency', name: '5000 Coins', price: 39.99, icon: '💰', description: '5000 Coins' },
    { itemId: 'skin-neon', type: 'skin', name: 'Neon Ops Skin', price: 2000, icon: '🧥', description: 'Neon Ops Skin' },
    { itemId: 'skin-stealth', type: 'skin', name: 'Stealth Camo', price: 1500, icon: '🧥', description: 'Stealth Camo' },
    { itemId: 'avatar-ghost', type: 'avatar', name: 'Ghost Avatar', price: 800, icon: '💀', description: 'Ghost Avatar' },
    { itemId: 'avatar-skull', type: 'avatar', name: 'Golden Skull', price: 5000, icon: '💀', description: 'Golden Skull' }
];

export const seed = mutation({
    args: {},
    handler: async (ctx) => {
        // Clear existing
        const existingGames = await ctx.db.query("games").collect();
        for (const g of existingGames) await ctx.db.delete(g._id);

        const existingStore = await ctx.db.query("store_items").collect();
        for (const s of existingStore) await ctx.db.delete(s._id);

        // Seed Games
        for (const game of games) {
            await ctx.db.insert("games", {
                ...game,
                description: game.genre + " game",
                playUrl: "local",
            });
        }

        // Seed Store
        for (const item of storeItems) {
            await ctx.db.insert("store_items", {
                ...item,
                assetUrl: item.icon
            });
        }
    },
});
