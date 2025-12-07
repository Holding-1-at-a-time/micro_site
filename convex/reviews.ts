// convex/reviews.ts
import { query } from "./_generated/server";
import { v } from "convex/values";

export const getByService = query({
    args: { serviceSlug: v.optional(v.string()) },
    /**
     * Fetches all reviews for a given service. If no service is specified, fetches all reviews.
     *
     * @param ctx - The Convex context.
     * @param args - The arguments passed to this query.
     * @returns A list of all reviews for the given service.
     */
    handler: async (ctx, args) =>
        ctx.db.query("reviews")
            .withIndex("by_service", q => q.eq("serviceSlug", args.serviceSlug))
            .order("desc")
            .collect(),
});