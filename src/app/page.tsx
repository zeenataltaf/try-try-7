"use client";

import Hero from "@/components/Hero";
import Featured from "@/components/Featured";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <Featured />
      <Testimonials />
      <CTA />
    </main>
  );
}