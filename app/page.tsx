import type { Metadata } from "next";
import { metadata as home } from "@/content/home";
import { Crm } from "@/components/landing/crm";
import { CtaSection } from "@/components/landing/cta-section";
import { Different } from "@/components/landing/different";
import { DemoVideo } from "@/components/landing/demo-video";
import { Faq } from "@/components/landing/faq";
import { Footer } from "@/components/landing/footer";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Nav } from "@/components/landing/nav";
import { Privacy } from "@/components/landing/privacy";
import { Problem } from "@/components/landing/problem";
import { Security } from "@/components/landing/security";
import { WhatItDoes } from "@/components/landing/what-it-does";
import { WhoItsFor } from "@/components/landing/who-its-for";
import { FaqJsonLd, SoftwareApplicationJsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: home.title,
  description: home.description,
  path: "/",
});

export default function HomePage() {
  return (
    <div
      data-page="home"
      className="flex min-h-screen flex-col bg-home-page text-brand-ink"
    >
      <FaqJsonLd />
      <SoftwareApplicationJsonLd />
      <Nav />
      <main id="main" className="flex-1">
        <Hero />
        <DemoVideo className="mx-auto max-w-6xl px-6 pb-16 md:pb-24" />
        <Problem />
        <WhoItsFor />
        <WhatItDoes />
        <Crm />
        <HowItWorks />
        <Privacy />
        <Security />
        <Different />
        <Faq />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
