import type { Metadata } from "next";
import { metadata as home } from "@/content/home";
import { Faq } from "@/components/landing/faq";
import { Footer } from "@/components/landing/footer";
import { Founding } from "@/components/landing/founding";
import { Hero } from "@/components/landing/hero";
import { Nav } from "@/components/landing/nav";
import { Pillars } from "@/components/landing/pillars";
import { Switching } from "@/components/landing/switching";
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
        <Pillars />
        <Switching />
        <Founding />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
