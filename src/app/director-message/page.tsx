import type { Metadata } from "next";
import { Quote } from "lucide-react";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Director's Message — Iqra Public School & Colleges Kohat",
  description:
    "Read the full message from Haroon Ur Rashid, Director of Iqra Public School & Colleges Kohat, on education, values, and vision.",
};

export default function DirectorMessagePage() {
  return (
    <Layout>
      <PageHeader title="Director's Message" />
      <section className="section-padding section-tint">
        <div className="container max-w-4xl">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8 items-start">
              <div className="flex flex-col items-center md:sticky md:top-24">
                <img
                  src="/images/director.jpg"
                  alt="Haroon Ur Rashid - Director"
                  className="w-44 h-44 rounded-3xl object-cover shadow-elevated mb-5"
                  loading="lazy"
                />
                <h2 className="text-display font-semibold text-xl text-foreground text-center">
                  Haroon Ur Rashid
                </h2>
                <p className="text-muted-foreground text-sm font-medium text-center">
                  Director, Iqra Public School &amp; Colleges Kohat
                </p>
              </div>

              <div className="bg-card rounded-3xl p-8 md:p-10 shadow-card relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1.5 h-full gradient-primary rounded-l-3xl" />
                <div className="pl-4">
                  <Quote className="w-10 h-10 text-primary/15 mb-5" />
                  <div className="space-y-5 text-foreground leading-relaxed text-lg italic">
                    <p>
                      Education is the foundation upon which a successful and
                      responsible society is built. At Iqra Public School &amp;
                      Colleges Kohat, our mission is not only to provide academic
                      knowledge but also to nurture character, discipline, and
                      leadership in our students.
                    </p>
                    <p>
                      Since our establishment in 1995, we have been committed to
                      creating an environment where students can grow
                      intellectually, morally, and socially. Our dedicated
                      faculty members strive to inspire curiosity, critical
                      thinking, and a passion for lifelong learning.
                    </p>
                    <p>
                      We believe that every child possesses unique potential. Our
                      goal is to guide students in discovering their abilities
                      and developing the confidence to achieve their dreams while
                      remaining responsible members of society.
                    </p>
                    <p>
                      I warmly welcome students and parents to become part of the
                      Iqra family and join us in shaping a brighter future.
                    </p>
                  </div>

                  <div className="mt-10 pt-6 border-t border-border flex items-center gap-3">
                    <div className="w-10 h-0.5 gradient-primary rounded-full" />
                    <div>
                      <p className="text-display font-bold text-foreground">
                        — Haroon Ur Rashid
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Director, Iqra Public School &amp; Colleges Kohat
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
}
