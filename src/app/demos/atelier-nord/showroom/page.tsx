"use client";

import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function AtelierNordShowroomPage() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [visitType, setVisitType] = useState("Private Showroom Viewing");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="bg-[#F5F1E8] py-16 text-[#1D1B18] sm:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8E755B] uppercase">
              Flagship Gallery
            </p>
            <h1 className="mt-3 tracking-[-0.02em] text-4xl font-medium text-[#1D1B18] sm:text-5xl">
              Copenhagen Showroom
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-[#5C574F] sm:text-base">
              Experience full-scale architectural room settings, inspect solid
              European timber finishes, and review textile swatches with our
              in-house specialists.
            </p>

            <div className="mt-10 divide-y divide-[#D8D1C5] border-y border-[#D8D1C5] text-sm">
              <div className="flex justify-between py-4">
                <span className="text-xs font-semibold tracking-wider text-[#1D1B18] uppercase">
                  Location
                </span>
                <span className="text-[#5C574F]">
                  Bredgade 45, Copenhagen (Concept)
                </span>
              </div>
              <div className="flex justify-between py-4">
                <span className="text-xs font-semibold tracking-wider text-[#1D1B18] uppercase">
                  Opening Hours
                </span>
                <span className="text-[#5C574F]">Tue–Sat · 10:00 – 18:00</span>
              </div>
              <div className="flex justify-between py-4">
                <span className="text-xs font-semibold tracking-wider text-[#1D1B18] uppercase">
                  Appointments
                </span>
                <span className="text-[#5C574F]">
                  Private &amp; Trade Consultations
                </span>
              </div>
            </div>

            <div className="relative mt-10 aspect-[16/9] overflow-hidden bg-[#EFECE4]">
              <Image
                src="/images/demos/atelier-nord/hero-living.jpg"
                alt="Atelier Nord Copenhagen Showroom interior"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-[#D8D1C5] bg-[#FFFFFF] p-8 sm:p-12">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8E755B] uppercase">
                Concept Booking
              </p>
              <h2 className="mt-2 tracking-[-0.02em] text-2xl font-medium text-[#1D1B18]">
                Request a Private Viewing
              </h2>
              <p className="mt-2 text-xs text-[#77786F]">
                Portfolio Demo Form — simulates a luxury showroom appointment
                request.
              </p>

              {submitted ? (
                <div className="mt-8 border border-[#D8D1C5] bg-[#F7F4EE] p-8 text-center">
                  <CheckCircle2 className="mx-auto h-9 w-9 text-[#3A4637]" />
                  <h3 className="mt-4 tracking-[-0.02em] text-xl text-[#1D1B18]">
                    Request Noted, {name}
                  </h3>
                  <p className="mt-2 text-xs text-[#5C574F]">
                    Your concept appointment ({visitType}) has been simulated
                    for {email}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                    }}
                    className="mt-6 border border-[#1D1B18] px-5 py-2.5 text-xs font-semibold tracking-wider uppercase"
                  >
                    Submit Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div>
                    <label className="block text-[11px] font-semibold tracking-wider text-[#1D1B18] uppercase">
                      Full Name
                    </label>
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 w-full border border-[#D8D1C5] bg-[#F7F4EE] px-4 py-3 text-sm focus:border-[#1D1B18] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold tracking-wider text-[#1D1B18] uppercase">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full border border-[#D8D1C5] bg-[#F7F4EE] px-4 py-3 text-sm focus:border-[#1D1B18] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold tracking-wider text-[#1D1B18] uppercase">
                      Consultation Type
                    </label>
                    <select
                      value={visitType}
                      onChange={(e) => setVisitType(e.target.value)}
                      className="mt-1.5 w-full border border-[#D8D1C5] bg-[#F7F4EE] px-4 py-3 text-sm focus:border-[#1D1B18] focus:bg-white focus:outline-none"
                    >
                      <option>Private Showroom Viewing</option>
                      <option>Architect &amp; Trade Material Review</option>
                      <option>Virtual Consultation</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#1D1B18] py-4 text-xs font-semibold tracking-[0.18em] text-[#F7F4EE] uppercase transition-colors hover:bg-[#3A4637]"
                  >
                    Request Appointment
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
