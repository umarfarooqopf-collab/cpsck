import type { Metadata } from "next";
import { BookOpen, Camera, ExternalLink, Laptop, MapPin } from "lucide-react";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Our Campuses — Iqra Public School & Colleges Kohat",
  description:
    "Explore all 4 campuses of Iqra Public School & Colleges across Kohat — Main Campus, Scholars Campus, Boys College, and Hawks Campus.",
};

const campuses = [
  {
    id: "main",
    name: "Main Campus",
    location: "Bypass Road, Kohat",
    mapUrl: "https://maps.app.goo.gl/FpYd3grCkTfMsvi88",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3288.5!2d71.44!3d33.58!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDM0JzQ4LjAiTiA3McKwMjYnMjQuMCJF!5e0!3m2!1sen!2s!4v1",
    img: "/images/campus-main.jpg",
    overview:
      "The Main Campus serves as the flagship campus of Iqra Public School & Colleges Kohat. Located on Bypass Road, it offers a comprehensive educational experience from primary to secondary levels.",
    facilities: [
      "Spacious Classrooms",
      "Science Laboratories",
      "Computer Lab",
      "Library",
      "Sports Ground",
      "Assembly Hall",
    ],
    programs: [
      "Primary Education (Class 1-5)",
      "Middle School (Class 6-8)",
      "Secondary Education (Class 9-10)",
    ],
    galleryImages: [
      "/images/campus-main.jpg",
      "/images/campus-scholars.jpg",
      "/images/campus-college.jpg",
    ],
  },
  {
    id: "scholars",
    name: "Scholars Campus",
    location: "Behram Abad, Pindi Road, Kohat",
    mapUrl: "https://maps.app.goo.gl/TJ3Du8BpAQ3LzY6n6",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3288.5!2d71.44!3d33.58!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDM0JzQ4LjAiTiA3McKwMjYnMjQuMCJF!5e0!3m2!1sen!2s!4v1",
    img: "/images/campus-scholars.jpg",
    overview:
      "Scholars Campus, located in Behram Abad on Pindi Road, focuses on academic excellence and provides a nurturing environment for young learners.",
    facilities: [
      "Modern Classrooms",
      "Computer Lab",
      "Play Area",
      "Library",
      "Art Room",
    ],
    programs: [
      "Pre-Primary (Nursery-KG)",
      "Primary Education (Class 1-5)",
      "Middle School (Class 6-8)",
    ],
    galleryImages: [
      "/images/campus-scholars.jpg",
      "/images/campus-main.jpg",
    ],
  },
  {
    id: "college",
    name: "Boys College",
    location: "Garhi Sarfaraz, Near Janana Mill, Kohat",
    mapUrl: "https://maps.app.goo.gl/akGH12pExzrFMEvdA",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3288.5!2d71.44!3d33.58!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDM0JzQ4LjAiTiA3McKwMjYnMjQuMCJF!5e0!3m2!1sen!2s!4v1",
    img: "/images/campus-college.jpg",
    overview:
      "Boys College campus provides higher secondary education (FSc/FA) for male students. Located in Garhi Sarfaraz, it prepares students for university and professional careers.",
    facilities: [
      "Lecture Halls",
      "Science Laboratories",
      "Computer Lab",
      "Library",
      "Sports Facilities",
      "Common Room",
    ],
    programs: [
      "FSc Pre-Medical",
      "FSc Pre-Engineering",
      "FA (Arts)",
      "ICS (Computer Science)",
    ],
    galleryImages: [
      "/images/campus-college.jpg",
      "/images/campus-main.jpg",
    ],
  },
  {
    id: "hawks",
    name: "Hawks Campus",
    location: "Kohat",
    mapUrl: "#",
    mapEmbed: "",
    img: null,
    overview:
      "Hawks Campus is our newest addition, expanding Iqra's commitment to accessible quality education across Kohat.",
    facilities: [
      "Modern Classrooms",
      "Science Lab",
      "Computer Lab",
      "Library",
      "Sports Facilities",
    ],
    programs: ["Programs to be announced"],
    galleryImages: [],
  },
];

export default function CampusesPage() {
  return (
    <Layout>
      <PageHeader
        title="Our Campuses"
        subtitle="Four campuses across Kohat, each designed to provide the best learning environment for our students."
      />
      <section className="section-padding section-tint">
        <div className="container">
          <div className="space-y-24">
            {campuses.map((campus, idx) => (
              <ScrollReveal key={campus.id}>
                <div id={campus.id} className="scroll-mt-24">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
                    <div className={idx % 2 === 1 ? "lg:order-2" : ""}>
                      {campus.img ? (
                        <img
                          src={campus.img}
                          alt={campus.name}
                          className="w-full rounded-3xl shadow-elevated object-cover aspect-[4/3]"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full rounded-3xl bg-muted shadow-card aspect-[4/3] flex items-center justify-center">
                          <div className="text-center text-muted-foreground">
                            <Camera className="w-16 h-16 mx-auto mb-3 text-primary/20" />
                            <p className="font-medium">
                              Campus Image Coming Soon
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className={idx % 2 === 1 ? "lg:order-1" : ""}>
                      <h2 className="text-2xl md:text-3xl font-bold text-display text-foreground mb-3">
                        {campus.name}
                      </h2>

                      {campus.mapUrl !== "#" ? (
                        <a
                          href={campus.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-5 group"
                        >
                          <MapPin className="w-4 h-4 text-primary" />
                          <span className="text-sm font-medium">
                            {campus.location}
                          </span>
                          <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </a>
                      ) : (
                        <div className="flex items-center gap-2 text-muted-foreground mb-5">
                          <MapPin className="w-4 h-4 text-primary" />
                          <span className="text-sm font-medium">
                            {campus.location}
                          </span>
                        </div>
                      )}

                      <p className="text-muted-foreground leading-relaxed mb-7">
                        {campus.overview}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                        <div className="bg-card rounded-2xl p-5 shadow-card">
                          <div className="flex items-center gap-2 mb-3">
                            <div className="w-8 h-8 rounded-xl gradient-primary flex items-center justify-center">
                              <Laptop className="w-4 h-4 text-primary-foreground" />
                            </div>
                            <h3 className="text-display font-semibold text-sm text-foreground">
                              Facilities
                            </h3>
                          </div>
                          <ul className="text-xs text-muted-foreground space-y-1.5">
                            {campus.facilities.map((facility) => (
                              <li
                                key={facility}
                                className="flex items-center gap-1.5"
                              >
                                <span className="w-1 h-1 rounded-full bg-primary shrink-0" />{" "}
                                {facility}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="bg-card rounded-2xl p-5 shadow-card">
                          <div className="flex items-center gap-2 mb-3">
                            <div className="w-8 h-8 rounded-xl gradient-primary flex items-center justify-center">
                              <BookOpen className="w-4 h-4 text-primary-foreground" />
                            </div>
                            <h3 className="text-display font-semibold text-sm text-foreground">
                              Programs
                            </h3>
                          </div>
                          <ul className="text-xs text-muted-foreground space-y-1.5">
                            {campus.programs.map((program) => (
                              <li
                                key={program}
                                className="flex items-center gap-1.5"
                              >
                                <span className="w-1 h-1 rounded-full bg-primary shrink-0" />{" "}
                                {program}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {campus.mapUrl !== "#" && (
                        <a
                          href={campus.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button variant="outline" size="sm">
                            <MapPin className="w-4 h-4" /> View on Google Maps
                          </Button>
                        </a>
                      )}
                    </div>
                  </div>

                  {campus.galleryImages.length > 0 && (
                    <div className="mt-8 grid grid-cols-3 gap-3">
                      {campus.galleryImages.map((imgSrc, imgIdx) => (
                        <div
                          key={imgIdx}
                          className="aspect-video rounded-2xl overflow-hidden shadow-card"
                        >
                          <img
                            src={imgSrc}
                            alt={`${campus.name} gallery ${imgIdx + 1}`}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {campus.mapEmbed && (
                    <div className="mt-6 rounded-3xl overflow-hidden shadow-card">
                      <iframe
                        src={campus.mapEmbed}
                        width="100%"
                        height="280"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title={`${campus.name} location map`}
                      />
                    </div>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
