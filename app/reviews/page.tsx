// app/reviews/page.tsx
import { fetchQuery } from "convex/nextjs";
import { api } from "@/convex/_generated/api";

/**
 * A Next.js page that displays customer reviews.
 * It fetches the reviews from the Convex API and renders a list of review cards.
 * Each review card contains the customer name, rating, and comment.
 * Only reviews with isPublished set to true are displayed.
 */
export default async function ReviewsPage() {
    const reviews = await fetchQuery(api.reviews.getByService, { serviceSlug: undefined });

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold text-white mb-6">Customer Reviews</h1>
            <ul className="space-y-4">
                {reviews.filter(r => r.isPublished).map(r => (
                    <li key={r._id} className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
                        <p className="text-white font-semibold">{r.customerName}</p>
                        <p className="text-[#00ae98]">Rating: {r.rating}/5</p>
                        <p className="text-slate-300 mt-2">{r.comment}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}