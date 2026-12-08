"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
import { Button } from "@/components/ui/button";
import { WaveDivider } from "@/components/WaveDivider";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/academics", label: "Academics" },
  { href: "/admissions", label: "Admissions" },
  { href: "/gallery", label: "Gallery" },
  { href: "/news", label: "News & Events" },
  { href: "/contact", label: "Contact" },
];

const campuses = [
  {
    name: "Main Campus",
    loc: "Bypass Road, Kohat",
    map: "https://maps.app.goo.gl/FpYd3grCkTfMsvi88",
    phone: "03XX-XXXXXXX",
  },
  {
    name: "Scholars Campus",
    loc: "Behram Abad, Pindi Road",
    map: "https://maps.app.goo.gl/TJ3Du8BpAQ3LzY6n6",
    phone: "03XX-XXXXXXX",
  },
  {
    name: "Boys College",
    loc: "Garhi Sarfaraz, Kohat",
    map: "https://maps.app.goo.gl/akGH12pExzrFMEvdA",
    phone: "03XX-XXXXXXX",
  },
  {
    name: "Hawks Campus",
    loc: "Kohat",
    map: "#",
    phone: null,
  },
];

export function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative">
      <WaveDivider variant="bottom" fillClass="fill-secondary" />
      <div className="bg-secondary text-secondary-foreground">
        <div className="container py-14 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div>
              <div className="flex items-center gap-2.5 mb-5">
                <img
                  src="/images/logo.jpg"
                  alt="Iqra Logo"
                  className="w-10 h-10 rounded-2xl object-cover shadow-sm border border-primary-foreground/10"
                  loading="lazy"
                />
                <div className="leading-tight">
                  <span className="text-display font-bold text-base block">
                    Iqra Public School
                  </span>
                  <span className="text-[11px] text-secondary-foreground/60">
                    &amp; Colleges Kohat
                  </span>
                </div>
              </div>
              <p className="text-secondary-foreground/60 text-sm leading-relaxed">
                Educating Minds, Building Character Since 1995. Providing quality
                education across four campuses in Kohat.
              </p>
              <div className="flex items-center gap-2 mt-4">
                <a
                  href="https://www.facebook.com/ipsck"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow us on Facebook"
                  className="w-8 h-8 rounded flex items-center justify-center bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.youtube.com/@ipsck"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow us on YouTube"
                  className="w-8 h-8 rounded flex items-center justify-center bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
                >
                  <YoutubeIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.instagram.com/ipsck"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow us on Instagram"
                  className="w-8 h-8 rounded flex items-center justify-center bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-display font-semibold text-base mb-5">
                Quick Links
              </h4>
              <ul className="space-y-2.5 text-sm">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-secondary-foreground/60 hover:text-secondary-foreground transition-colors duration-200 inline-flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-display font-semibold text-base mb-5">
                Our Campuses
              </h4>
              <ul className="space-y-4 text-sm">
                {campuses.map((campus) => (
                  <li key={campus.name}>
                    {campus.map !== "#" ? (
                      <div className="flex items-start gap-2.5 text-secondary-foreground/60 hover:text-secondary-foreground transition-colors group">
                        <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-accent" />
                        <div>
                          <a
                            href={campus.map}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block font-semibold text-secondary-foreground/80 group-hover:text-secondary-foreground transition-colors"
                          >
                            {campus.name}
                          </a>
                          <span className="text-xs block">{campus.loc}</span>
                          {campus.phone && (
                            <a
                              href={`tel:${campus.phone}`}
                              className="block text-xs text-accent hover:text-accent/80 transition-colors mt-0.5"
                            >
                              {campus.phone}
                            </a>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start gap-2.5 text-secondary-foreground/60">
                        <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-accent" />
                        <div>
                          <span className="block font-semibold text-secondary-foreground/80">
                            {campus.name}
                          </span>
                          <span className="text-xs">{campus.loc}</span>
                        </div>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-display font-semibold text-base mb-5">
                Get In Touch
              </h4>
              <div className="space-y-4">
                <Button variant="hero" size="default" asChild className="w-full">
                  <Link href="/contact">Admission Inquiry</Link>
                </Button>
                <Link
                  href="/contact"
                  className="block text-sm text-secondary-foreground/60 hover:text-secondary-foreground transition-colors"
                >
                  Apply for Teaching Position →
                </Link>
                <a
                  href="mailto:info@ipsck.edu.pk"
                  className="inline-flex items-center gap-1.5 text-sm text-secondary-foreground/60 hover:text-secondary-foreground transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  info@ipsck.edu.pk
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/10">
          <div className="container py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-secondary-foreground/40">
            <span>
              © {year} Iqra Public School &amp; Colleges Kohat.
              All rights reserved.
            </span>
            <span>Established 1995</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
