import type { Metadata } from "next";
import { Beaker, BookOpen, Palette, Trophy } from "lucide-react";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Academics — Iqra Public School & Colleges Kohat",
  description:
    "Discover the academic programmes at Iqra Public School & Colleges Kohat — from primary school through FSc, ICS, and FA at the college level.",
};

const primarySubjects = [
  "English",
  "Urdu",
  "Mathematics",
  "Science",
  "Islamiyat",
  "Social Studies",
  "Art & Craft",
];

const secondarySubjects = [
  "Physics",
  "Chemistry",
  "Biology",
  "Mathematics",
  "Computer Science",
  "English",
  "Urdu",
];

const collegePrograms = [
  { name: "FSc Pre-Medical", desc: "Biology, Chemistry, Physics" },
  { name: "FSc Pre-Engineering", desc: "Math, Chemistry, Physics" },
  { name: "ICS", desc: "Computer Science, Math" },
  { name: "FA Arts", desc: "Humanities & Social Sciences" },
];

const coCurricular = [
  "Debates & Public Speaking",
  "Science Fairs & Exhibitions",
  "Art & Calligraphy",
  "Naat & Qiraat Competitions",
  "Quiz Competitions",
];

const studentDev = [
  "Leadership Programs",
  "Sports & Physical Education",
  "Community Service",
  "Career Counseling",
  "Character Building Workshops",
];

export default function AcademicsPage() {
  return (
    <Layout>
      <PageHeader
        title="Academics"
        subtitle="A comprehensive curriculum designed to develop well-rounded individuals ready for the challenges of tomorrow."
      />
      <section className="section-padding section-tint">
        <div className="container max-w-5xl">
          <div className="space-y-12">
            <ScrollReveal>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-11 h-11 rounded-2xl gradient-primary flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <h2 className="text-2xl font-bold text-display text-foreground">
                      Primary Education
                    </h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-5">
                    Our primary program (Nursery to Class 5) builds strong
                    foundations in literacy, numeracy, and social skills through
                    interactive teaching methods and a nurturing environment.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {primarySubjects.map((subject) => (
                      <span
                        key={subject}
                        className="bg-primary/10 text-primary text-xs px-3 py-1.5 rounded-full font-semibold"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="rounded-3xl overflow-hidden shadow-card">
                  <img
                    src="/images/campus-scholars.jpg"
                    alt="Primary education"
                    className="w-full aspect-[4/3] object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="lg:order-2">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-11 h-11 rounded-2xl gradient-primary flex items-center justify-center">
                      <Beaker className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <h2 className="text-2xl font-bold text-display text-foreground">
                      Secondary Education
                    </h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-5">
                    Middle and secondary education (Class 6-10) prepares students
                    for board examinations with a rigorous academic program,
                    science laboratories, and computer labs.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {secondarySubjects.map((subject) => (
                      <span
                        key={subject}
                        className="bg-primary/10 text-primary text-xs px-3 py-1.5 rounded-full font-semibold"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="lg:order-1 rounded-3xl overflow-hidden shadow-card">
                  <img
                    src="/images/campus-main.jpg"
                    alt="Secondary education"
                    className="w-full aspect-[4/3] object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-11 h-11 rounded-2xl gradient-primary flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <h2 className="text-2xl font-bold text-display text-foreground">
                      College Programs
                    </h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-5">
                    Our Boys College offers intermediate-level programs
                    preparing students for higher education and professional
                    careers.
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {collegePrograms.map((program) => (
                      <div
                        key={program.name}
                        className="bg-muted rounded-2xl p-3"
                      >
                        <span className="text-sm font-bold text-foreground">
                          {program.name}
                        </span>
                        <span className="text-xs text-muted-foreground block mt-0.5">
                          {program.desc}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-3xl overflow-hidden shadow-card">
                  <img
                    src="/images/campus-college.jpg"
                    alt="College programs"
                    className="w-full aspect-[4/3] object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ScrollReveal delay={100}>
                <div className="bg-card rounded-3xl p-7 shadow-card h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                      <Palette className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-bold text-display text-foreground">
                      Co-Curricular
                    </h3>
                  </div>
                  <ul className="text-sm text-muted-foreground space-y-2.5">
                    {coCurricular.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />{" "}
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={200}>
                <div className="bg-card rounded-3xl p-7 shadow-card h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                      <Trophy className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-bold text-display text-foreground">
                      Student Development
                    </h3>
                  </div>
                  <ul className="text-sm text-muted-foreground space-y-2.5">
                    {studentDev.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />{" "}
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
