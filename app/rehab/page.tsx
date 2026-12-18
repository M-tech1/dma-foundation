import type { Metadata } from "next";
import { formatDate, getPosts } from "@/lib/blog";
import { activities, rehab, type Activity } from "@/lib/rehab.content";
import ScrollProgress from "@/components/ScrollProgress";
import RehabHeader from "@/components/rehab/RehabHeader";
import RehabHero from "@/components/rehab/RehabHero";
import TrustStrip from "@/components/rehab/TrustStrip";
import ProgramExplorer from "@/components/rehab/ProgramExplorer";
import SelfCheck from "@/components/rehab/SelfCheck";
import AdmissionStepper from "@/components/rehab/AdmissionStepper";
import FacilityGallery from "@/components/rehab/FacilityGallery";
import StoriesCarousel from "@/components/rehab/StoriesCarousel";
import FaqSection from "@/components/rehab/FaqSection";
import ActivitiesGrid from "@/components/rehab/ActivitiesGrid";
import CtaBand from "@/components/rehab/CtaBand";
import RehabFooter from "@/components/rehab/RehabFooter";
import HelpWidget from "@/components/rehab/HelpWidget";
import { AudienceProvider } from "@/components/rehab/audience";

export const metadata: Metadata = {
  title: rehab.metaTitle,
  description: rehab.metaDescription,
  openGraph: {
    title: rehab.metaTitle,
    description: rehab.metaDescription,
    type: "website",
    locale: "en_NG",
  },
};

/** Latest 5 posts from the blog CMS; falls back to the placeholder cards if the CMS has none or is unreachable. */
async function getActivities(): Promise<{
  items: Activity[];
  fromCms: boolean;
}> {
  const posts = await getPosts();
  if (!posts.length) return { items: activities.placeholders, fromCms: false };
  return {
    fromCms: true,
    items: posts.slice(0, 5).map((p) => ({
      title: p.title,
      tag: p.category ?? "Centre news",
      date: formatDate(p.date),
      image: p.cover?.src,
      href: `/blog/${p.slug}`,
    })),
  };
}

export default async function RehabPage() {
  const { items, fromCms } = await getActivities();
  return (
    <AudienceProvider>
      <ScrollProgress />
      <RehabHeader />
      <main id="top">
        <RehabHero />
        <TrustStrip />
        <ProgramExplorer />
        <SelfCheck />
        <AdmissionStepper />
        <FacilityGallery />
        <StoriesCarousel />
        <FaqSection />
        <ActivitiesGrid items={items} fromCms={fromCms} />
        <CtaBand />
      </main>
      <RehabFooter />
      <HelpWidget />
    </AudienceProvider>
  );
}
