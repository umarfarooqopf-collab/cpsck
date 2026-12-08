import Link from "next/link";
import {
  ArrowRight,
  Award,
  Camera,
  ChevronRight,
  Clock,
  GraduationCap,
  Heart,
  MapPin,
  Quote,
  Star,
  Users,
} from "lucide-react";
import { Layout } from "@/components/Layout";
import { ScrollReveal } from "@/components/ScrollReveal";
import { WaveDivider } from "@/components/WaveDivider";
import { AnimatedStats } from "@/components/AnimatedStats";
import { Button } from "@/components/ui/button";

const whyIqraItems = [
  {
    icon: GraduationCap,
    title: "Academic Excellence",
    desc: "Proven track record of outstanding results across all levels.",
  },
  {
    icon: Users,
    title: "Experienced Faculty",
    desc: "Qualified and dedicated teachers committed to success.",
  },
  {
    icon: Heart,
    title: "Character Building",
    desc: "Nurturing moral values, discipline, and leadership.",
  },
  {
    icon: Star,
    title: "Student Development",
    desc: "Holistic growth through academics and activities.",
  },
];

const campuses = [
  {
    name: "Main Campus",
    location: "Bypass Road, Kohat",
    img: "/images/campus-main.jpg",
    href: "/campuses#main",
    map: "https://maps.app.goo.gl/FpYd3grCkTfMsvi88",
    desc: "Our flagship campus offering primary to secondary education.",
  },
  {
    name: "Scholars Campus",
    location: "Behram Abad, Pindi Road",
    img: "/images/campus-scholars.jpg",
    href: "/campuses#scholars",
    map: "https://maps.app.goo.gl/TJ3Du8BpAQ3LzY6n6",
    desc: "Focused on nurturing young learners in a caring environment.",
  },
  {
    name: "Boys College",
    location: "Garhi Sarfaraz, Kohat",
    img: "/images/campus-college.jpg",
    href: "/campuses#college",
    map: "https://maps.app.goo.gl/akGH12pExzrFMEvdA",
    desc: "Higher secondary programs preparing students for university.",
  },
  {
    name: "Hawks Campus",
    location: "Kohat",
    img: null,
    href: "/campuses#hawks",
    map: "#",
    desc: "Our newest campus expanding educational opportunities.",
  },
];

const newsItems = [
  {
    date: "Feb 2026",
    title: "Admissions Open for 2026-27",
    desc: "Applications now being accepted for all classes across campuses.",
    type: "admission",
    img: "/images/campus-main.jpg",
  },
  {
    date: "Jan 2026",
    title: "Annual Sports Day",
    desc: "Students showcased athleticism and sportsmanship at the annual meet.",
    type: "event",
    img: "/images/campus-scholars.jpg",
  },
  {
    date: "Dec 2025",
    title: "Board Exam Results",
    desc: "Outstanding results with 95% pass rate across all campuses.",
    type: "achievement",
    img: "/images/campus-college.jpg",
  },
];

const galleryItems = [
  { src: "/images/hero-bg.jpg", alt: "Campus life" },
  { src: "/images/campus-main.jpg", alt: "Main Campus" },
  { src: "/images/campus-scholars.jpg", alt: "Scholars Campus" },
  { src: "/images/campus-college.jpg", alt: "Boys College" },
  { src: "/images/hero-bg.jpg", alt: "Student activities" },
  { src: "/images/campus-main.jpg", alt: "Events" },
];

const heroBadges = [
  { icon: Clock, label: "Established 1995" },
  { icon: Award, label: "Quality Education" },
  { icon: Heart, label: "Character Building" },
];

export default function HomePage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <img
          src="/images/hero-bg.jpg"
          alt="Iqra Public School Campus"
          className="absolute inset-0 w-full h-full object-cover scale-105"
          loading="eager"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />

        <div className="relative z-10 container text-center text-primary-foreground py-24">
          <div className="animate-fade-up max-w-3xl mx-auto">
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {heroBadges.map((badge) => (
                <div
                  key={badge.label}
                  className="flex items-center gap-1.5 bg-primary-foreground/10 backdrop-blur-sm rounded-full px-4 py-1.5 text-xs font-semibold text-primary-foreground/90 border border-primary-foreground/10"
                >
                  <badge.icon className="w-3.5 h-3.5" />
                  {badge.label}
                </div>
              ))}
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-display mb-5 leading-[1.15]">
              Iqra Public School
              <br />
              <span className="text-accent">&amp; Colleges Kohat</span>
            </h1>

            <p className="text-lg md:text-xl text-primary-foreground/85 mb-10 font-light max-w-xl mx-auto">
              Educating Minds, Building Character Since 1995
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg" asChild>
                <Link href="/campuses">Explore Campuses</Link>
              </Button>
              <Button variant="heroOutline" size="lg" asChild>
                <Link href="/contact">Admission Inquiry</Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            className="w-full h-[40px] md:h-[60px] block"
          >
            <path
              d="M0,60 C360,10 720,70 1080,30 C1260,10 1380,20 1440,40 L1440,80 L0,80 Z"
              className="fill-background"
            />
          </svg>
        </div>
      </section>

      {/* Why Iqra Section */}
      <section className="section-padding section-tint">
        <div className="container">
          <ScrollReveal>
            <div className="text-center mb-14">
              <span className="text-primary text-sm font-bold tracking-wider uppercase mb-2 block">
                Why Iqra?
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-display text-foreground mb-4">
                Excellence in Every Dimension
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto text-lg">
                Three decades of dedication to quality education.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyIqraItems.map((item, idx) => (
              <ScrollReveal key={item.title} delay={idx * 100} className="h-full">
                <div className="bg-card rounded-3xl p-7 shadow-card card-hover text-center group h-full flex flex-col">
                  <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300 shrink-0">
                    <item.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="text-display font-semibold text-lg text-foreground mb-2 shrink-0">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                    {item.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Animated Stats */}
      <AnimatedStats />

      <WaveDivider variant="bottom" fillClass="fill-muted" />

      {/* Director's Message Preview */}
      <section className="section-padding section-alt -mt-1">
        <div className="container">
          <ScrollReveal>
            <div className="max-w-5xl mx-auto bg-card rounded-3xl shadow-elevated overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] items-stretch">
                <div className="bg-muted flex items-center justify-center p-8">
                  <img
                    src="/images/director.jpg"
                    alt="Haroon Ur Rashid - Director"
                    className="w-44 h-44 md:w-52 md:h-52 rounded-3xl object-cover shadow-elevated"
                    loading="lazy"
                  />
                </div>
                <div className="p-8 md:p-10">
                  <Quote className="w-8 h-8 text-primary/25 mb-3" />
                  <p className="text-foreground text-lg leading-relaxed italic mb-5">
                    &ldquo;Education is the foundation upon which a successful and
                    responsible society is built. At Iqra Public School &amp;
                    Colleges, our mission is not only to provide academic
                    knowledge but also to nurture character, discipline, and
                    leadership...&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-0.5 gradient-primary rounded-full" />
                    <div>
                      <p className="text-display font-semibold text-foreground">
                        Haroon Ur Rashid
                      </p>
                      <p className="text-xs text-muted-foreground font-medium">
                        Director, Iqra Public School &amp; Colleges Kohat
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/director-message"
                    className="inline-flex items-center gap-1.5 text-primary text-sm font-bold mt-4 hover:gap-3 transition-all group"
                  >
                    Read Full Message{" "}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <WaveDivider variant="top" fillClass="fill-muted" className="rotate-180" />

      {/* Our Campuses */}
      <section className="section-padding section-tint -mt-1">
        <div className="container">
          <ScrollReveal>
            <div className="text-center mb-14">
              <span className="text-primary text-sm font-bold tracking-wider uppercase mb-2 block">
                Campuses
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-display text-foreground mb-4">
                Our Campuses
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto text-lg">
                Four campuses across Kohat providing quality education at every
                level.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {campuses.map((campus, idx) => (
              <ScrollReveal key={campus.name} delay={idx * 100}>
                <div className="bg-card rounded-3xl overflow-hidden shadow-card card-hover group h-full flex flex-col">
                  <div className="aspect-[4/3] overflow-hidden bg-muted flex items-center justify-center">
                    {campus.img ? (
                      <img
                        src={campus.img}
                        alt={campus.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                    ) : (
                      <div className="text-center text-muted-foreground p-4">
                        <Camera className="w-10 h-10 mx-auto mb-2 text-primary/30" />
                        <span className="text-xs font-medium">
                          Image Coming Soon
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-display font-semibold text-lg text-foreground mb-1">
                      {campus.name}
                    </h3>
                    <div className="flex items-center gap-1.5 text-muted-foreground mb-2">
                      <MapPin className="w-3.5 h-3.5 text-primary" />
                      <span className="text-xs">{campus.location}</span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-1">
                      {campus.desc}
                    </p>
                    <div className="flex items-center gap-2">
                      <Button variant="default" size="sm" asChild className="flex-1">
                        <Link href={campus.href}>View Campus</Link>
                      </Button>
                      {campus.map !== "#" && (
                        <a
                          href={campus.map}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-9 h-9 rounded-xl border-2 border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                          aria-label="View on map"
                        >
                          <MapPin className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider variant="bottom" fillClass="fill-muted" />

      {/* Latest News & Events */}
      <section className="section-padding section-alt -mt-1">
        <div className="container">
          <ScrollReveal>
            <div className="text-center mb-14">
              <span className="text-primary text-sm font-bold tracking-wider uppercase mb-2 block">
                Updates
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-display text-foreground mb-4">
                Latest News &amp; Events
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {newsItems.map((item, idx) => (
              <ScrollReveal key={item.title} delay={idx * 100}>
                <div className="bg-card rounded-3xl overflow-hidden shadow-card card-hover">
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
                      <span className="text-xs text-muted-foreground font-medium">
                        {item.date}
                      </span>
                      <span className="bg-primary/10 text-primary text-xs px-2.5 py-0.5 rounded-full font-bold capitalize">
                        {item.type}
                      </span>
                    </div>
                    <h3 className="text-display font-semibold text-foreground mb-2">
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

          <ScrollReveal>
            <div className="text-center mt-10">
              <Button variant="outline" size="lg" asChild>
                <Link href="/news">
                  View All News &amp; Events <ChevronRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <WaveDivider variant="top" fillClass="fill-muted" className="rotate-180" />

      {/* Gallery Preview */}
      <section className="section-padding section-tint -mt-1">
        <div className="container">
          <ScrollReveal>
            <div className="text-center mb-14">
              <span className="text-primary text-sm font-bold tracking-wider uppercase mb-2 block">
                Gallery
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-display text-foreground mb-4">
                Life at Iqra
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto text-lg">
                A glimpse into campus life, events, and student activities.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {galleryItems.map((img, idx) => (
              <ScrollReveal key={idx} delay={idx * 60}>
                <div className="aspect-square rounded-3xl overflow-hidden shadow-card group">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="text-center mt-10">
              <Button variant="outline" size="lg" asChild>
                <Link href="/gallery">
                  View Full Gallery <ChevronRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative overflow-hidden">
        <div className="gradient-primary py-20 md:py-24 text-primary-foreground relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary-foreground/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="container text-center relative z-10">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl font-bold text-display mb-5">
                Join the Iqra Family
              </h2>
              <p className="text-primary-foreground/75 max-w-lg mx-auto mb-10 text-lg">
                Begin your journey with us. Whether you&apos;re looking for
                admission or a teaching career, we welcome you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="accent" size="lg" asChild>
                  <Link href="/contact">Admission Inquiry</Link>
                </Button>
                <Button variant="heroOutline" size="lg" asChild>
                  <Link href="/contact">Apply for Teaching</Link>
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </Layout>
  );
}
