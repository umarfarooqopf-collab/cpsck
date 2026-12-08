import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, CheckCircle2, FileText } from "lucide-react";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Admissions 2026-27 — Iqra Public School & Colleges Kohat",
  description:
    "Apply for admissions at Iqra Public School & Colleges Kohat for 2026-27. Open for Nursery through FSc across all campuses in Kohat.",
};

const steps = [
  "Submit an inquiry through our contact form or visit any campus.",
  "Collect and fill the admission form from the campus office.",
  "Submit required documents along with the completed form.",
  "Student appears for an admission test/interview.",
  "Receive confirmation and complete fee payment.",
];

const documents = [
  "Completed admission form",
  "Copy of student's B-Form / CNIC",
  "Copy of parent's / guardian's CNIC",
  "Previous school leaving certificate",
  "Latest result card / report card",
  "4 recent passport-sized photographs",
  "Character certificate from previous school",
];

const eligibility = [
  { level: "Nursery / KG", age: "3-5 years" },
  { level: "Class 1-5", age: "5-10 years" },
  { level: "Class 6-8", age: "11-13 years" },
  { level: "Class 9-10", age: "14-16 years" },
  { level: "FSc / FA / ICS", age: "After Matric" },
];

export default function AdmissionsPage() {
  return (
    <Layout>
      <PageHeader
        title="Admissions"
        subtitle="Join the Iqra family. We welcome students who are eager to learn, grow, and excel."
      />
      <section className="section-padding section-tint">
        <div className="container max-w-5xl">
          <div className="space-y-12">
            <ScrollReveal>
              <div className="rounded-3xl overflow-hidden shadow-elevated aspect-[3/1]">
                <img
                  src="/images/campus-main.jpg"
                  alt="Admissions at Iqra"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <ScrollReveal>
                <div className="bg-card rounded-3xl p-8 shadow-card h-full">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-11 h-11 rounded-2xl gradient-primary flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <h2 className="text-2xl font-bold text-display text-foreground">
                      Admission Process
                    </h2>
                  </div>
                  <ol className="space-y-4 text-muted-foreground">
                    {steps.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="w-7 h-7 rounded-lg gradient-primary text-primary-foreground flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="text-sm pt-0.5">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={100}>
                <div className="bg-card rounded-3xl p-8 shadow-card h-full">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-11 h-11 rounded-2xl gradient-primary flex items-center justify-center">
                      <FileText className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <h2 className="text-2xl font-bold text-display text-foreground">
                      Required Documents
                    </h2>
                  </div>
                  <ul className="space-y-3 text-muted-foreground text-sm">
                    {documents.map((doc) => (
                      <li key={doc} className="flex items-center gap-3">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={200}>
              <div className="bg-card rounded-3xl p-8 shadow-card">
                <h2 className="text-2xl font-bold text-display text-foreground mb-6">
                  Eligibility
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {eligibility.map((item) => (
                    <div
                      key={item.level}
                      className="bg-muted rounded-2xl p-4 flex justify-between items-center"
                    >
                      <span className="font-semibold text-foreground text-sm">
                        {item.level}
                      </span>
                      <span className="text-xs text-primary font-bold bg-primary/10 px-3 py-1 rounded-full">
                        {item.age}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="text-center pt-4">
                <Button variant="hero" size="lg" asChild>
                  <Link href="/contact">Submit Admission Inquiry</Link>
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </Layout>
  );
}
