// convex/pillarPages.ts
import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// Upsert logic for pillar pages
export const ensure = mutation({
    args: {
        slug: v.string(),
        serviceName: v.string(),
        title: v.string(),
        metaDescription: v.string(),
        content: v.string(),
        keywords: v.array(v.string()),
        updatedAt: v.number(),
    },
    /**
     * Ensures that a pillar page exists with the given metadata.
     *
     * If a pillar page with the same slug already exists, it will be updated with the given values.
     * Otherwise, a new document will be created.
     *
     * @returns The ID of the updated or created document.
     */
    handler: async (ctx, args) => {
        // Check if pillar exists
        const existing = await ctx.db
            .query("pillarPages")
            .withIndex("by_slug", (q) => q.eq("slug", args.slug))
            .unique();

        if (existing) {
            // Update metadata if needed
            await ctx.db.patch(existing._id, {
                serviceName: args.serviceName,
                title: args.title,
                metaDescription: args.metaDescription,
                content: args.content,
                keywords: args.keywords,
                updatedAt: args.updatedAt,
            });
            return existing._id;
        }

        // Insert new pillar
        const id = await ctx.db.insert("pillarPages", {
            slug: args.slug,
            serviceName: args.serviceName,
            title: args.title,
            metaDescription: args.metaDescription,
            content: args.content,
            keywords: args.keywords,
            updatedAt: args.updatedAt,
        });
        return id;
    },
});

// Retrieve pillar pages
export const getBySlug = query({
    args: { slug: v.string() },
    /**
     * Retrieves a pillar page with the given slug.
     * If no pillar page with the given slug exists, returns null.
     * @returns The pillar page with the given slug.
     */
    handler: async (ctx, args) =>
        ctx.db.query("pillarPages").withIndex("by_slug", q => q.eq("slug", args.slug)).unique(),
});

export const getWithClusters = query({
    args: { slug: v.string() },
    /**
     * Retrieves a pillar page with the given slug and its associated cluster pages.
     * If no pillar page with the given slug exists, returns null.
     * @returns An object containing the pillar page and its associated cluster pages.
     */
    handler: async (ctx, args) => {
        const pillar = await ctx.db.query("pillarPages").withIndex("by_slug", q => q.eq("slug", args.slug)).unique();
        if (!pillar) return null;
        const clusters = await ctx.db.query("clusterPages").withIndex("by_pillar", q => q.eq("pillarPageId", pillar._id)).collect();
        return { pillar, clusters };
    },
});
export const getAllWithClusters = query({
    args: {
        serviceName: v.string(),
    },
    handler: async (ctx, args) => {
        const pillars = await ctx.db.query("pillarPages")
            .withIndex("by_serviceName", q => q.eq("serviceName", args.serviceName))
            .collect();

        if (!pillars) return null;

        const clusters = await ctx.db.query("clusterPages").collect();
        return { pillars, clusters };
    },
});

// convex/pillarPages.ts
export const getAll = query({
    args: {},
    handler: async (ctx) => ctx.db.query("pillarPages").collect(),
});
