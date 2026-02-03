"use strict";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  UserPlus,
  Target,
  BarChart4,
  MessageSquare,
} from "lucide-react";
import { AppColors } from "@/lib/colors";

export default function HowItWorks() {
  const colors = AppColors.dark;

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: colors.background }}
    >
      {/* Header */}
      <header
        className="px-6 py-20 border-b"
        style={{
          backgroundColor: colors.surface,
          borderColor: colors.border,
        }}
      >
        <div className="max-w-4xl mx-auto">
          <Link
            href="/"
            className="mb-10 w-12 h-12 flex items-center justify-center rounded-2xl transition-all hover:scale-110 shadow-lg"
            style={{ backgroundColor: colors.surfaceSecondary }}
          >
            <ArrowLeft className="w-6 h-6" style={{ color: colors.text }} />
          </Link>
          <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter text-white">
            How it <span style={{ color: colors.primary }}>Works</span>
          </h1>
          <p className="text-lg mt-6 font-medium text-white/50 max-w-2xl">
            FitApp is engineered to bridge the gap between elite coaching and
            high-performance results. Here is how we redefine your fitness
            journey.
          </p>
        </div>
      </header>

      <main className="flex-1 py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-24">
            <ProcessStep
              number="01"
              title="Onboarding & Profile Creation"
              description="Start by creating your athlete profile or trainer portfolio. We collect granular data on your goals, experience, and certifications to create a foundational baseline for your journey."
              icon={<UserPlus className="w-8 h-8" />}
              colors={colors}
            />

            <ProcessStep
              number="02"
              title="Intelligent Workflow Setup"
              description="Our system synchronizes your existing Google Calendar and creates zero-latency workflows. Trainers can manage their entire roster, while clients get a clear, consolidated view of their upcoming sessions."
              icon={<Target className="w-8 h-8" />}
              colors={colors}
            />

            <ProcessStep
              number="03"
              title="Precision Tracking"
              description="Log every set, rep, and nutritional macro with enterprise-grade reliability. Visualize your progress through interactive real-time charting that helps identify peak performance windows."
              icon={<BarChart4 className="w-8 h-8" />}
              colors={colors}
            />

            <ProcessStep
              number="04"
              title="Seamless Communication"
              description="Stay connected through our encrypted direct messaging channel. Get instant feedback on your form, receive updated workout plans, and maintain the elite coaching connection that drives results."
              icon={<MessageSquare className="w-8 h-8" />}
              colors={colors}
            />
          </div>

          <div
            className="mt-32 p-12 rounded-[40px] text-center border overflow-hidden relative"
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.border,
            }}
          >
            <div className="relative z-10">
              <h2 className="text-4xl font-black mb-6 text-white italic">
                Ready to Begin?
              </h2>
              <p className="text-xl text-white/60 mb-10 max-w-xl mx-auto">
                Join the ecosystem designed for those who demand more from their
                coaching.
              </p>
              <Link
                href="/download"
                className="inline-flex px-10 py-4 rounded-2xl font-black text-white transition-all hover:scale-105 shadow-xl"
                style={{ backgroundColor: colors.primary }}
              >
                DOWNLOAD APP
              </Link>
            </div>
            <div
              className="absolute -bottom-20 -right-20 w-64 h-64 opacity-10 rounded-full"
              style={{ backgroundColor: colors.primary }}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

function ProcessStep({ number, title, description, icon, colors }: any) {
  return (
    <div className="flex flex-col md:flex-row gap-12 items-start">
      <div className="shrink-0">
        <div
          className="w-20 h-20 rounded-[28px] flex items-center justify-center shadow-2xl relative"
          style={{ backgroundColor: colors.surfaceSecondary }}
        >
          <div style={{ color: colors.primary }}>{icon}</div>
          <span
            className="absolute -top-4 -left-4 text-4xl font-black italic opacity-20"
            style={{ color: colors.primary }}
          >
            {number}
          </span>
        </div>
      </div>
      <div>
        <h3 className="text-3xl font-black mb-6 text-white tracking-tight italic">
          {title}
        </h3>
        <p className="text-xl leading-relaxed font-medium text-white/50">
          {description}
        </p>
      </div>
    </div>
  );
}
