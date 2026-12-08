import type { Metadata } from "next";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact Us — Iqra Public School & Colleges Kohat",
  description:
    "Contact Iqra Public School & Colleges Kohat for admission inquiries, teaching positions, or general queries. Email: info@ipsck.edu.pk.",
};

export default function ContactPage() {
  return (
    <Layout>
      <PageHeader
        title="Contact Us"
        subtitle="Choose the type of inquiry below and fill out the form. We'll get back to you promptly."
      />
      <ContactClient />
    </Layout>
  );
}
