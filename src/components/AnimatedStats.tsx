"use client";

import React, { useEffect, useRef, useState } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";

const stats = [
  { value: 30, suffix: "+", label: "Years of Excellence" },
  { value: 5000, suffix: "+", label: "Students Enrolled" },
  { value: 100, suffix: "+", label: "Qualified Faculty" },
  { value: 4, suffix: "", label: "Campuses in Kohat" },
];

function useCountUp(target: number, duration = 1500) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!started) return;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    };

    frameRef.current = requestAnimationFrame(animate);
    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [started, target, duration]);

  return { count, start: () => setStarted(true) };
}

function StatItem({
  value,
  suffix,
  label,
  triggered,
}: {
  value: number;
  suffix: string;
  label: string;
  triggered: boolean;
}) {
  const { count, start } = useCountUp(value);
  const hasTriggered = useRef(false);

  useEffect(() => {
    if (triggered && !hasTriggered.current) {
      hasTriggered.current = true;
      start();
    }
  }, [triggered, start]);

  return (
    <div className="text-center">
      <p className="text-4xl md:text-5xl font-bold text-display text-primary-foreground">
        {count}
        {suffix}
      </p>
      <p className="text-sm text-primary-foreground/70 font-medium mt-1">
        {label}
      </p>
      <div className="w-8 h-0.5 bg-primary-foreground/30 mx-auto mt-3" />
    </div>
  );
}

export function AnimatedStats() {
  const sectionRef = useRef<HTMLElement>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered) {
          setTriggered(true);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [triggered]);

  return (
    <ScrollReveal>
      <section ref={sectionRef} className="section-padding bg-primary">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <StatItem
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                triggered={triggered}
              />
            ))}
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
