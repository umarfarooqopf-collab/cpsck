import type { Metadata } from "next";
import { Calendar, GraduationCap, Megaphone, Trophy } from "lucide-react";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "News & Events 2026 — Iqra Public School & Colleges Kohat",
  description:
    "Latest news, events, achievements, and announcements from Iqra Public School & Colleges Kohat — admissions, sports day, board results, and more.",
};

const newsList = [
  {
    date: "Feb 15, 2026",
    isoDate: "2026-02-15",
    title: "Admissions Open for 2026-27",
    desc: "We are now accepting applications for all classes across all campuses. Early registration is encouraged.",
    icon: GraduationCap,
    type: "Admission",
    img: "/images/campus-main.jpg",
  },
  {
    date: "Jan 28, 2026",
    isoDate: "2026-01-28",
    title: "Annual Sports Day Celebrated",
    desc: "Students from all campuses competed in track & field, cricket, and football events showcasing sportsmanship.",
    icon: Trophy,
    type: "Event",
    img: "/images/campus-scholars.jpg",
  },
  {
    date: "Jan 10, 2026",
    isoDate: "2026-01-10",
    title: "Board Exam Results Announced",
    desc: "Iqra students achieved 95% pass rate with multiple students securing positions in board examinations.",
    icon: Trophy,
    type: "Achievement",
    img: "/images/campus-college.jpg",
  },
  {
    date: "Dec 20, 2025",
    isoDate: "2025-12-20",
    title: "Annual Prize Distribution",
    desc: "Top-performing students were awarded prizes and certificates in a ceremony attended by parents and dignitaries.",
    icon: Calendar,
    type: "Event",
    img: "/images/hero-bg.jpg",
  },
  {
    date: "Nov 15, 2025",
    isoDate: "2025-11-15",
    title: "Science Fair 2025",
    desc: "Students presented innovative science projects. The fair encouraged creative thinking and practical application.",
    icon: Megaphone,
    type: "Event",
    img: "/images/campus-main.jpg",
  },
  {
    date: "Oct 2025",
    isoDate: "2025-10-01",
    title: "Inter-Campus Quiz Competition",
    desc: "Students from all campuses competed in an academic quiz competition testing knowledge across subjects.",
    icon: Trophy,
    type: "Competition",
    img: "/images/campus-scholars.jpg",
  },
];

export default function NewsPage() {
  return (
    <Layout>
      <PageHeader
        title="News & Events"
        subtitle="Stay updated with the latest happenings at Iqra Public School & Colleges Kohat."
      />
      <section className="section-padding section-tint">
        <div className="container max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {newsList.map((item, idx) => (
              <ScrollReveal key={idx} delay={idx * 80}>
                <div className="bg-card rounded-3xl overflow-hidden shadow-card card-hover h-full">
                  <div className="aspect-video overflow-hidden bg-muted">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2.5 mb-3">
                      <div className="w-8 h-8 rounded-xl gradient-primary flex items-center justify-center">
                        <item.icon className="w-4 h-4 text-primary-foreground" />
                      </div>
                      <span className="text-xs text-muted-foreground font-medium">
                        {item.date}
                      </span>
                      <span className="bg-primary/10 text-primary text-xs px-2.5 py-0.5 rounded-full font-bold">
                        {item.type}
                      </span>
                    </div>
                    <h3 className="text-display font-semibold text-foreground mb-2 text-lg">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
