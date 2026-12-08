"use client";

import React, { useState } from "react";
import { AlertCircle, Briefcase, GraduationCap, Send } from "lucide-react";
import { toast } from "sonner";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";

const WEB3FORMS_KEY = "101bd09d-59e8-4c0e-8b73-08d850aee553";
const campuses = [
  "Main Campus",
  "Scholars Campus",
  "Boys College",
  "Hawks Campus",
];

const inputClass =
  "w-full bg-background border-2 border-input rounded-2xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200";

export function ContactClient() {
  const [tab, setTab] = useState<"admission" | "teacher">("admission");
  const [submitting, setSubmitting] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot) return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", WEB3FORMS_KEY);
    const subject =
      tab === "admission"
        ? "Admission Inquiry — Iqra Public School"
        : "Teacher Application — Iqra Public School";
    formData.append("subject", subject);
    formData.append("from_name", "Iqra Public School Website");

    setSubmitting(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        toast.success(
          "Your inquiry has been submitted successfully! We will get back to you soon."
        );
        form.reset();
      } else {
        const data = await response.json().catch(() => ({}));
        throw new Error(
          data.message || `Web3Forms responded with status ${response.status}`
        );
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong";
      console.error("Form submission error:", err);
      toast.error(`Error: ${message}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section-padding section-tint">
      <div className="container max-w-2xl">
        <ScrollReveal>
          <div className="bg-card rounded-3xl p-1.5 shadow-card flex gap-1.5 mb-10">
            <button
              onClick={() => setTab("admission")}
              className={`flex-1 flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-bold transition-all duration-300 ${
                tab === "admission"
                  ? "gradient-primary text-primary-foreground shadow-lg"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              Admission Inquiry
            </button>
            <button
              onClick={() => setTab("teacher")}
              className={`flex-1 flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-bold transition-all duration-300 ${
                tab === "teacher"
                  ? "gradient-primary text-primary-foreground shadow-lg"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Briefcase className="w-4 h-4" />
              Teacher Application
            </button>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <form
            onSubmit={handleSubmit}
            className="bg-card rounded-3xl p-7 md:p-10 shadow-card space-y-6"
          >
            <div className="hidden" aria-hidden="true">
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            {tab === "admission" ? (
              <>
                <div>
                  <label
                    htmlFor="studentName"
                    className="block text-sm font-bold text-foreground mb-2"
                  >
                    Student Name <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="studentName"
                    name="studentName"
                    required
                    maxLength={100}
                    placeholder="Enter student's full name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="parentName"
                    className="block text-sm font-bold text-foreground mb-2"
                  >
                    Parent / Guardian Name{" "}
                    <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="parentName"
                    name="parentName"
                    required
                    maxLength={100}
                    placeholder="Enter parent/guardian name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="classApplying"
                    className="block text-sm font-bold text-foreground mb-2"
                  >
                    Class Applying For{" "}
                    <span className="text-destructive">*</span>
                  </label>
                  <select
                    id="classApplying"
                    name="classApplying"
                    required
                    className={inputClass}
                  >
                    <option value="">Select class</option>
                    {[
                      "Nursery",
                      "KG",
                      "Class 1",
                      "Class 2",
                      "Class 3",
                      "Class 4",
                      "Class 5",
                      "Class 6",
                      "Class 7",
                      "Class 8",
                      "Class 9",
                      "Class 10",
                      "FSc Pre-Medical",
                      "FSc Pre-Engineering",
                      "ICS",
                      "FA",
                    ].map((cls) => (
                      <option key={cls} value={cls}>
                        {cls}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-bold text-foreground mb-2"
                  >
                    Phone Number <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    maxLength={20}
                    placeholder="e.g., 03XX-XXXXXXX"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="campus"
                    className="block text-sm font-bold text-foreground mb-2"
                  >
                    Campus <span className="text-destructive">*</span>
                  </label>
                  <select
                    id="campus"
                    name="campus"
                    required
                    className={inputClass}
                  >
                    <option value="">Select campus</option>
                    {campuses.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-bold text-foreground mb-2"
                  >
                    Message{" "}
                    <span className="text-muted-foreground font-normal">
                      (Optional)
                    </span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    maxLength={1000}
                    placeholder="Any additional information..."
                    className={`${inputClass} resize-none`}
                  />
                </div>
              </>
            ) : (
              <>
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-bold text-foreground mb-2"
                  >
                    Full Name <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    required
                    maxLength={100}
                    placeholder="Enter your full name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="teacherPhone"
                    className="block text-sm font-bold text-foreground mb-2"
                  >
                    Phone Number <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="teacherPhone"
                    name="teacherPhone"
                    type="tel"
                    required
                    maxLength={20}
                    placeholder="e.g., 03XX-XXXXXXX"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-bold text-foreground mb-2"
                  >
                    Subject Specialization{" "}
                    <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    required
                    maxLength={100}
                    placeholder="e.g., Mathematics, English"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="qualification"
                    className="block text-sm font-bold text-foreground mb-2"
                  >
                    Qualification <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="qualification"
                    name="qualification"
                    required
                    maxLength={100}
                    placeholder="e.g., M.Sc, B.Ed"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="teacherCampus"
                    className="block text-sm font-bold text-foreground mb-2"
                  >
                    Campus Applying For{" "}
                    <span className="text-destructive">*</span>
                  </label>
                  <select
                    id="teacherCampus"
                    name="teacherCampus"
                    required
                    className={inputClass}
                  >
                    <option value="">Select campus</option>
                    {campuses.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="teacherMessage"
                    className="block text-sm font-bold text-foreground mb-2"
                  >
                    Message{" "}
                    <span className="text-muted-foreground font-normal">
                      (Optional)
                    </span>
                  </label>
                  <textarea
                    id="teacherMessage"
                    name="teacherMessage"
                    rows={4}
                    maxLength={1000}
                    placeholder="Tell us about your experience..."
                    className={`${inputClass} resize-none`}
                  />
                </div>
              </>
            )}

            <div className="flex items-start gap-2 text-xs text-muted-foreground bg-muted rounded-2xl p-3">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                Your information is safe with us and will only be used for the
                purpose of this inquiry.
              </span>
            </div>

            <Button
              type="submit"
              variant="hero"
              size="lg"
              className="w-full"
              disabled={submitting}
            >
              {submitting ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Submitting...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Send className="w-4 h-4" />
                  {tab === "admission"
                    ? "Submit Admission Inquiry"
                    : "Submit Application"}
                </span>
              )}
            </Button>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
