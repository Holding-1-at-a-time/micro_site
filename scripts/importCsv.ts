// scripts/importCsv.ts
import fs from "fs";
import csvParse from "csv-parse/sync";
import { api } from "@/convex/_generated/api";
import { fetchMutation } from "convex/nextjs";

async function importCsv(filePath: string) {
    const raw = fs.readFileSync(filePath);
    const records = csvParse(raw, { columns: false, skip_empty_lines: true });

    // Map categories to pillar slugs
    const pillarMap: Record<string, string> = {
        "Articles related to correction": "correction",
        "Wash related content": "washing",
        "Decontaminating related content": "decontaminating",
        "Guides to detailing": "Guides",
        "Maintenance related content": "maintenance",
        "Anything relating to protecting the paint": "protection",
        "Manufacturers of Detailing related products": "detailing-miscellaneous",
        "Miscellaneous detailing related content": "detailing-miscellaneous",
    };

    for (const [url, category, content] of records) {
        const slug = url.split("/tag/")[1]?.replace("/", "") ?? "unknown";
        const pillarSlug = pillarMap[category] ?? "detailing-miscellaneous";

        const pillarId = await fetchMutation(api.pillarPages.ensure, {
            slug: pillarSlug,
            serviceName: category,
            title: category,
            metaDescription: `${category} resources and local services in San Antonio.`,
            content: `<p>${category} overview for One Detail At A Time in San Antonio.</p>`,
            keywords: [category, "San Antonio", "auto detailing"],
            updatedAt: Date.now(),
        });

        await fetchMutation(api.clusterPages.insert, {
            slug,
            pillarPageId: pillarId,
            pillarSlug,
            title: slug.replace(/-/g, " ").replace(/\b\w/g, (c: string) => c.toUpperCase()),
            metaDescription: String(content).slice(0, 150),
            content: `<p>${content}</p><p>Serving San Antonio, TX — book at (726) 207-1007.</p>`,
            keywords: [slug, category, "San Antonio"],
            relatedClusterIds: [],
        });
    }
}
importCsv("detailing information - DETAILING_WIKI.csv").catch(console.error);