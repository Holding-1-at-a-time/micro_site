// convex/bookings.ts
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const create = mutation({
    args: {
        serviceSlug: v.string(),
        customerName: v.string(),
        customerEmail: v.string(),
        customerPhone: v.string(),
        scheduledDate: v.string(),
    },
        /**
         * Inserts a new booking document into the database with the given arguments.
         * Sets the "status" field to "pending" and the "createdAt" field to the current timestamp.
         * Returns the ID of the newly created document.
         */
    handler: async (ctx, args) => {
        const id = await ctx.db.insert("bookings", {
            ...args,
            status: "pending",
            createdAt: Date.now(),
            serviceTitle: "",
            serviceMetaDescription: "",
            serviceKeywords: []
        });
        return id;
    },
});

export const byStatus = query({
    args: { status: v.string() },
        /**
         * Returns a list of bookings with the given status.
         *
         * This query uses the "by_status" index to efficiently filter bookings by status.
         * To learn more about indexes, see https://docs.convex.dev/using/convex-indexes.
         */
    handler: async (ctx, args) =>
        ctx.db.query("bookings").withIndex("by_status", q => q.eq("status", args.status)).collect(),
});