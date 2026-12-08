import type { Metadata } from "next";
import { Award, BookOpen, Eye, Target } from "lucide-react";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "About Us — Iqra Public School & Colleges Kohat",
  description:
    "Learn about Iqra Public School & Colleges Kohat — our history, mission, values, and the team behind 30 years of quality education in Kohat.",
};

export default function AboutPage() {
  return (
    <Layout>
      <PageHeader
        title="About Us"
        subtitle="Established in 1995, Iqra Public School & Colleges Kohat has been a pillar of quality education for over three decades."
      />
      <section className="section-padding section-tint">
        <div className="container max-w-5xl">
          <div className="space-y-16">
            <ScrollReveal>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-11 h-11 rounded-2xl gradient-primary flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <h2 className="text-2xl font-bold text-display text-foreground">
                      Institution Overview
                    </h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Iqra Public School &amp; Colleges Kohat is one of the leading
                    educational institutions in Kohat, established in 1995 by
                    visionary educationist Haroon Ur Rashid. With four campuses
                    across the city, the institution serves students from
                    primary through college level, providing comprehensive
                    education that combines academic rigor with strong moral
                    values.
                  </p>
                </div>
                <div className="rounded-3xl overflow-hidden shadow-elevated">
                  <img
                    src="/images/campus-main.jpg"
                    alt="Iqra campus overview"
                    className="w-full aspect-[4/3] object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                <div className="lg:order-2">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-11 h-11 rounded-2xl gradient-primary flex items-center justify-center">
                      <Award className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <h2 className="text-2xl font-bold text-display text-foreground">
                      Our History
                    </h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Founded in 1995, the institution began with a single campus
                    and a vision to provide quality education in Kohat. Over
                    the decades, it has grown to four campuses — Main Campus,
                    Scholars Campus, Boys College, and Hawks Campus — educating
                    thousands of students who have gone on to excel in various
                    fields.
                  </p>
                </div>
                <div className="lg:order-1 rounded-3xl overflow-hidden shadow-elevated">
                  <img
                    src="/images/campus-scholars.jpg"
                    alt="School history"
                    className="w-full aspect-[4/3] object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ScrollReveal delay={200}>
                <div className="bg-card rounded-3xl p-8 shadow-card h-full relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl" />
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-11 h-11 rounded-2xl gradient-primary flex items-center justify-center">
                      <Eye className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <h2 className="text-2xl font-bold text-display text-foreground">
                      Our Vision
                    </h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    To be a leading educational institution that develops
                    confident, knowledgeable, and responsible individuals.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={300}>
                <div className="bg-card rounded-3xl p-8 shadow-card h-full relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-accent/10 rounded-full blur-2xl" />
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-11 h-11 rounded-2xl gradient-primary flex items-center justify-center">
                      <Target className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <h2 className="text-2xl font-bold text-display text-foreground">
                      Our Mission
                    </h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    To provide quality education, foster moral values, and
                    prepare students to meet the challenges of the modern world.
                  </p>
                </div>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={200}>
              <div className="bg-card rounded-3xl overflow-hidden shadow-card">
                <div className="aspect-[3/1] bg-muted flex items-center justify-center overflow-hidden">
                  <img
                    src="/images/campus-main.jpg"
                    alt="Educational philosophy"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-8 md:p-10">
                  <h2 className="text-2xl font-bold text-display text-foreground mb-5">
                    Educational Philosophy
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    At Iqra, we believe education goes beyond textbooks. Our
                    philosophy centers on holistic development — intellectual
                    growth, moral integrity, social responsibility, and creative
                    thinking. We foster an environment where curiosity is
                    encouraged, discipline is valued, and every student is
                    guided to reach their full potential.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </Layout>
  );
}
