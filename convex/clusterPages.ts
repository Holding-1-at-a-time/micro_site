// convex/clusterPages.ts
import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getByPillarAndSlug = query({
    args: { pillarSlug: v.string(), slug: v.string() },
    /**
     * Fetches a single cluster page by its pillar slug and slug.
     * If no document is found, returns null.
     * @returns The fetched cluster page, or null if no document was found.
     */
    handler: async (ctx, args) =>
        ctx.db.query("clusterPages")
            .withIndex("by_pillar_and_slug", q => q.eq("pillarSlug", args.pillarSlug).eq("slug", args.slug))
            .unique(),
});

export const insert = mutation({
    args: {
        slug: v.string(),
        pillarPageId: v.id("pillarPages"),
        pillarSlug: v.string(),
        title: v.string(),
        metaDescription: v.string(),
        content: v.string(),
        keywords: v.array(v.string()),
        relatedClusterIds: v.array(v.id("clusterPages")),
    },
    /**
     * Creates a new cluster page document or updates an existing one.
     *
     * If a document with the same pillar slug and slug already exists, it will be updated with the given values.
     * Otherwise, a new document will be created.
     *
     * @returns The ID of the updated or created document.
     */
    handler: async (ctx, args) => {
        const existing = await ctx.db.query("clusterPages")
            .withIndex("by_pillar_and_slug", q => q.eq("pillarSlug", args.pillarSlug).eq("slug", args.slug))
            .unique();
        if (existing) {
            await ctx.db.patch(existing._id, {
                title: args.title,
                metaDescription: args.metaDescription,
                content: args.content,
                keywords: args.keywords,
                relatedClusterIds: args.relatedClusterIds,
            });
            return existing._id;
        }
        return ctx.db.insert("clusterPages", {
            ...args,
            serviceName: args.pillarSlug, // Assuming pillarSlug can serve as serviceName for now
        });
    },
});

// convex/clusterPages.ts
export const getAll = query({
    args: {},
    handler: async (ctx) => ctx.db.query("clusterPages").collect(),
});
