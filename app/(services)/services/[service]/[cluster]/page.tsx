// app/(services)/services/[service]/[cluster]/page.tsx
import { fetchQuery } from "convex/nextjs";
import { api } from "@/convex/_generated/api";
import Link from "next/link";
import { notFound } from "next/navigation";

/**
 * Generates metadata for a cluster page.
 *
 * @param {Object} params - Object containing service and cluster slugs.
 * @returns {Object} Metadata object containing title, description, canonical URL, and open graph data.
 */
export async function generateMetadata({ params }: { params: { service: string; cluster: string } }): Promise<object> {
    const cluster = await fetchQuery(api.clusterPages.getByPillarAndSlug, { pillarSlug: params.service, slug: params.cluster });
    if (!cluster) return {};
    return {
        title: cluster.title,
        description: cluster.metaDescription,
        alternates: { canonical: `https://odaat1.com/services/${params.service}/${params.cluster}` },
        openGraph: { title: cluster.title, description: cluster.metaDescription, url: `https://odaat1.com/services/${params.service}/${params.cluster}` },
    };
}

export default async function ClusterPage({ params }: { params: { service: string; cluster: string } }) {
    const cluster = await fetchQuery(api.clusterPages.getByPillarAndSlug, { pillarSlug: params.service, slug: params.cluster });
    if (!cluster) return notFound();

    return (
        <article className="max-w-4xl mx-auto px-4 py-12">
            <nav className="flex gap-2 text-sm text-slate-500 mb-8">
                <Link href="/services" className="hover:text-[#00ae98]">Services</Link>
                <span>/</span>
                <Link href={`/services/${params.service}`} className="hover:text-[#00ae98] capitalize">{params.service.replace(/-/g, " ")}</Link>
                <span>/</span>
                <span className="text-white">{cluster.title}</span>
            </nav>

            <h1 className="text-3xl md:text-4xl font-bold text-white mb-8">{cluster.title}</h1>
            <div className="prose prose-invert prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: cluster.content }} />

            <div className="mt-16 bg-[#00ae98]/10 border border-[#00ae98] rounded-xl p-8 text-center">
                <h3 className="text-xl font-bold text-white mb-2">Need Professional Help?</h3>
                <p className="text-slate-300 mb-6">We’re San Antonio’s experts in {cluster.title.toLowerCase()}.</p>
                <Link href="/booking" className="inline-block bg-[#00ae98] text-white font-bold py-3 px-8 rounded-lg hover:bg-[#009683]">Book Appointment</Link>
            </div>

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Service",
                        "serviceType": cluster.title,
                        "provider": { "@type": "AutoRepair", "name": "One Detail At A Time LLC" },
                        "areaServed": "San Antonio",
                    }),
                }}
            />
        </article>
    );
}