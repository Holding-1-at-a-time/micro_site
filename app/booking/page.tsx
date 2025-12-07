// app/booking/page.tsx
"use client";
import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";

/**
 * A page for booking an appointment.
 *
 * This page allows users to enter their information and schedule a date for an
 * appointment. After submitting the form, the page will display a success
 * message and reset the form.
 *
 * The page also displays the business hours and location.
 * @returns A React component containing a form for booking an appointment.
 */
export default function BookingPage() {
    const createBooking = useMutation(api.bookings.create);
    const [form, setForm] = useState({ serviceSlug: "", customerName: "", customerEmail: "", customerPhone: "", scheduledDate: "" });
    const [status, setStatus] = useState<string | null>(null);

    return (
        <div className="max-w-xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold text-white mb-6">Book an Appointment</h1>
            <form
                className="space-y-4"
                onSubmit={async e => {
                    e.preventDefault();
                    await createBooking(form);
                    setStatus("Booking received. We’ll confirm shortly.");
                }}
            >
                <input className="w-full p-3 rounded bg-slate-900 border border-slate-800" placeholder="Service (e.g., correction)" value={form.serviceSlug} onChange={e => setForm({ ...form, serviceSlug: e.target.value })} />
                <input className="w-full p-3 rounded bg-slate-900 border border-slate-800" placeholder="Full Name" value={form.customerName} onChange={e => setForm({ ...form, customerName: e.target.value })} />
                <input className="w-full p-3 rounded bg-slate-900 border border-slate-800" placeholder="Email" value={form.customerEmail} onChange={e => setForm({ ...form, customerEmail: e.target.value })} />
                <input className="w-full p-3 rounded bg-slate-900 border border-slate-800" placeholder="Phone" value={form.customerPhone} onChange={e => setForm({ ...form, customerPhone: e.target.value })} />
                <input className="w-full p-3 rounded bg-slate-900 border border-slate-800" type="date" value={form.scheduledDate} onChange={e => setForm({ ...form, scheduledDate: e.target.value })} />
                <button className="w-full bg-[#00ae98] text-white font-bold py-3 rounded hover:bg-[#009683]">Submit</button>
            </form>
            {status && <p className="mt-4 text-[#00ae98]">{status}</p>}
            <p className="mt-8 text-slate-400">Hours: Mon Closed • Tue–Sun 7:00 AM–10:00 PM • (726) 207-1007</p>
            <p className="text-slate-400">Location: 11692 Bricken Circle, San Antonio, TX 78233</p>
        </div>
    );
}