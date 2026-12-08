import type { Metadata } from "next";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { GalleryClient } from "@/components/GalleryClient";

export const metadata: Metadata = {
  title: "Gallery — Iqra Public School & Colleges Kohat",
  description:
    "Browse photos of campus life, events, sports, and student activities at Iqra Public School & Colleges Kohat.",
};

export default function GalleryPage() {
  return (
    <Layout>
      <PageHeader
        title="Gallery"
        subtitle="A glimpse into life at Iqra Public School & Colleges Kohat."
      />
      <GalleryClient />
    </Layout>
  );
}
