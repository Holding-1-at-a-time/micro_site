// app/sitemap.ts
import { fetchQuery } from "convex/nextjs";
import { api } from "@/convex/_generated/api";

export default async function sitemap() {
    const baseUrl = "https://odaat1.com";

    const pillars = await fetchQuery(api.pillarPages.getAll, {});
    const clusters = await fetchQuery(api.clusterPages.getAll, {});

    const routes = [
        { url: `${baseUrl}/`, lastModified: new Date() },
        { url: `${baseUrl}/services`, lastModified: new Date() },
        { url: `${baseUrl}/booking`, lastModified: new Date() },
        { url: `${baseUrl}/reviews`, lastModified: new Date() },
        { url: `${baseUrl}/contact`, lastModified: new Date() },
        ...pillars.map((p: any) => ({
            url: `${baseUrl}/services/${p.slug}`,
            lastModified: new Date(p.updatedAt),
        })),
        ...clusters.map((c: any) => ({
            url: `${baseUrl}/services/${c.pillarSlug}/${c.slug}`,
            lastModified: new Date(),
        })),
    ];

    return routes;
}
