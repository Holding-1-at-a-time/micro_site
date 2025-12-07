// app/page.tsx
import Link from "next/link";

/**
 * The homepage of One Detail At A Time, a premier auto detailing service in San Antonio.
 * It displays a hero section with a call-to-action to book an appointment and view services.
 * It also displays a section with a list of clusters (services) that can be explored.
 * Finally, it displays a section with the location, phone number, and hours of operation.
 */
export default function Home() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white">One Detail At A Time</h1>
        <p className="mt-4 text-slate-300">Premier auto detailing, ceramic coatings, paint correction, and protection in San Antonio.</p>
        <div className="mt-8 flex justify-center gap-4">
          <Link href="/booking" className="bg-[#00ae98] text-white font-bold py-3 px-8 rounded-lg hover:bg-[#009683]">Book Now</Link>
          <Link href="/services" className="border border-slate-700 text-white font-bold py-3 px-8 rounded-lg hover:border-[#00ae98]">View Services</Link>
        </div>
      </section>

      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { slug: "correction", title: "Paint Correction" },
          { slug: "protection", title: "Protection & Ceramic Coatings" },
          { slug: "washing", title: "Washing Techniques" },
          { slug: "decontaminating", title: "Decontamination" },
          { slug: "maintenance", title: "Maintenance" },
          { slug: "Guides", title: "Guides" },
          { slug: "detailing-miscellaneous", title: "Miscellaneous" },
        ].map(item => (
          <Link key={item.slug} href={`/services/${item.slug}`} className="block bg-slate-900 border border-slate-800 p-6 rounded-xl hover:border-[#00ae98]">
            <h3 className="text-xl font-bold text-white">{item.title}</h3>
            <p className="text-slate-400 mt-2">Explore topics and local services.</p>
          </Link>
        ))}
      </section>

      <section className="mt-16 text-center text-slate-300">
        <p>Location: 11692 Bricken Circle, San Antonio, TX 78233 • Phone: (726) 207-1007</p>
        <p className="mt-2">Hours: Mon Closed • Tue–Sun 7:00 AM–10:00 PM</p>
      </section>
    </main>
  );
}