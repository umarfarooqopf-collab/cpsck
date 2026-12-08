"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";

const categories = [
  "All",
  "Campus Life",
  "Classrooms",
  "Events",
  "Sports",
  "Academic Activities",
];

const images = [
  {
    src: "/images/hero-bg.jpg",
    alt: "Campus aerial view",
    category: "Campus Life",
  },
  {
    src: "/images/campus-main.jpg",
    alt: "Main Campus building",
    category: "Campus Life",
  },
  {
    src: "/images/campus-scholars.jpg",
    alt: "Scholars Campus with students",
    category: "Campus Life",
  },
  {
    src: "/images/campus-college.jpg",
    alt: "Boys College exterior",
    category: "Campus Life",
  },
  {
    src: "/images/campus-main.jpg",
    alt: "Modern classrooms",
    category: "Classrooms",
  },
  {
    src: "/images/campus-scholars.jpg",
    alt: "Science laboratory",
    category: "Classrooms",
  },
  {
    src: "/images/hero-bg.jpg",
    alt: "Annual sports day",
    category: "Sports",
  },
  {
    src: "/images/campus-college.jpg",
    alt: "Students in sports ground",
    category: "Sports",
  },
  {
    src: "/images/campus-main.jpg",
    alt: "Annual prize distribution",
    category: "Events",
  },
  {
    src: "/images/campus-scholars.jpg",
    alt: "Science fair exhibition",
    category: "Events",
  },
  {
    src: "/images/hero-bg.jpg",
    alt: "Science experiments in lab",
    category: "Academic Activities",
  },
  {
    src: "/images/campus-college.jpg",
    alt: "Students in library",
    category: "Academic Activities",
  },
];

export function GalleryClient() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    selectedCategory === "All"
      ? images
      : images.filter((img) => img.category === selectedCategory);

  const navigate = (delta: number) => {
    if (lightboxIndex === null) return;
    const next = lightboxIndex + delta;
    if (next >= 0 && next < filtered.length) {
      setLightboxIndex(next);
    }
  };

  return (
    <>
      <section className="section-padding section-tint">
        <div className="container">
          <ScrollReveal>
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                    selectedCategory === cat
                      ? "gradient-primary text-primary-foreground shadow-lg"
                      : "bg-card text-muted-foreground hover:text-foreground shadow-card hover:shadow-elevated"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((img, idx) => (
              <ScrollReveal key={`${img.alt}-${idx}`} delay={idx * 50}>
                <button
                  onClick={() => setLightboxIndex(idx)}
                  className="aspect-square overflow-hidden rounded-3xl group cursor-pointer shadow-card card-hover w-full"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-foreground/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            className="absolute top-6 right-6 w-10 h-10 rounded-2xl bg-primary-foreground/10 flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/20 transition-colors"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
          >
            <X className="w-5 h-5" />
          </button>

          {lightboxIndex > 0 && (
            <button
              className="absolute left-4 md:left-8 w-10 h-10 rounded-2xl bg-primary-foreground/10 flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/20 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                navigate(-1);
              }}
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          {lightboxIndex < filtered.length - 1 && (
            <button
              className="absolute right-4 md:right-8 w-10 h-10 rounded-2xl bg-primary-foreground/10 flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/20 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                navigate(1);
              }}
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          <img
            src={filtered[lightboxIndex].src}
            alt={filtered[lightboxIndex].alt}
            className="max-w-full max-h-[85vh] rounded-3xl object-contain"
            loading="lazy"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
